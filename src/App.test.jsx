import {
  buildWords,
  candidates,
  gradeWord,
  stableWordId,
  validateVocabArray,
  wordStatus,
} from './App.jsx';

describe('vocabulary migration guards', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-06-01T10:00:00.000Z'));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('keeps generated word ids stable when editorial text changes', () => {
    const first = stableWordId({
      word: 'Abnégation',
      nature: 'nom',
      definition: 'Ancienne définition.',
    });
    const second = stableWordId({
      word: 'Abnégation',
      nature: 'nom',
      definition: 'Nouvelle définition plus précise.',
    });

    expect(first).toBe(second);
  });

  it('normalizes vocabulary entries without requiring optional fields', () => {
    const words = buildWords([
      {
        word: 'Aporie',
        nature: 'nom',
        definition: 'Contradiction logique qui bloque le raisonnement.',
      },
    ]);

    expect(words).toHaveLength(1);
    expect(words[0]).toMatchObject({
      word: 'Aporie',
      nature: 'Nom',
      theme: 'Argumentation',
      kind: 'vocab',
    });
  });

  it('rejects malformed vocabulary arrays', () => {
    expect(validateVocabArray([{ definition: 'sans mot' }])).toContain('Entrée 1');
    expect(validateVocabArray([{ word: 'Valide' }])).toBe(null);
  });

  it('updates mastery, xp and review date when a word is graded', () => {
    const state = { progress: {}, meta: { xp: 0, streak: 0, lastDay: null } };
    const next = gradeWord(state, 'aporie-1', 'good', 'prod');

    expect(next.progress['aporie-1']).toMatchObject({
      seen: 1,
      correct: 1,
      wrong: 0,
      mastery: 1,
      prod: 1,
      streak: 1,
    });
    expect(next.meta.xp).toBe(10);
    expect(new Date(next.progress['aporie-1'].next).getTime()).toBeGreaterThan(Date.now());
  });

  it('prioritizes unseen candidates before already mastered words', () => {
    const words = buildWords([
      { word: 'Aporie', nature: 'nom', definition: 'Contradiction logique.' },
      { word: 'Catharsis', nature: 'nom', definition: 'Purification des passions.' },
    ]);
    const knownId = words[0].id;
    const state = {
      progress: {
        [knownId]: { seen: 4, correct: 4, wrong: 0, mastery: 5, recog: 3, prod: 2, streak: 4, next: null },
      },
      meta: { xp: 40, streak: 1, lastDay: new Date().toDateString() },
    };

    expect(wordStatus(state, words[0])).toBe('Maîtrisé');
    expect(candidates(state, words, 'smart', 1)[0].id).toBe(words[1].id);
  });
});
