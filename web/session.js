import { emotionLabel } from './data/emotions.js';

export function createSessionManager() {
  let current = null;

  function start(initialEmotionIndex) {
    current = {
      startedAt: Date.now(),
      initialEmotionIndex,
      lastEmotionIndex: initialEmotionIndex,
      steps: [{ at: Date.now(), emotionIndex: initialEmotionIndex }],
      exerciseCount: 0,
    };
    return current;
  }

  function recordExerciseCompletion(newEmotionIndex) {
    if (!current) return null;
    current.exerciseCount += 1;
    current.lastEmotionIndex = newEmotionIndex;
    current.steps.push({ at: Date.now(), emotionIndex: newEmotionIndex });
    return current;
  }

  function finish(reason = 'user-ended') {
    if (!current) return null;
    const finishedAt = Date.now();
    const summary = {
      startedAt: current.startedAt,
      finishedAt,
      durationSeconds: Math.round((finishedAt - current.startedAt) / 1000),
      initialEmotion: emotionLabel(current.initialEmotionIndex),
      finalEmotion: emotionLabel(current.lastEmotionIndex),
      initialEmotionIndex: current.initialEmotionIndex,
      finalEmotionIndex: current.lastEmotionIndex,
      stepsClimbed: current.initialEmotionIndex - current.lastEmotionIndex,
      exerciseCount: current.exerciseCount,
      reason,
      timeline: current.steps,
    };
    current = null;
    return summary;
  }

  function getCurrent() {
    return current;
  }

  return {
    start,
    recordExerciseCompletion,
    finish,
    getCurrent,
  };
}
