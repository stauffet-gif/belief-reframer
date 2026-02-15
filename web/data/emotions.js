export const EMOTION_LADDER = [
  'Joy / Appreciation / Empowerment / Freedom / Love',
  'Passion',
  'Enthusiasm / Eagerness / Happiness',
  'Positive Expectation / Belief',
  'Optimism',
  'Hopefulness',
  'Contentment',
  'Boredom',
  'Pessimism',
  'Frustration / Irritation / Impatience',
  'Overwhelm',
  'Disappointment',
  'Doubt',
  'Worry',
  'Blame',
  'Discouragement',
  'Anger',
  'Revenge',
  'Hatred / Rage',
  'Jealousy',
  'Insecurity / Guilt / Unworthiness',
  'Fear / Grief / Depression / Despair / Powerlessness',
];

export function getEmotionRange(index) {
  if (index >= 14) return 'very-low'; // 15-22
  if (index >= 7) return 'mid-low'; // 8-14
  if (index >= 2) return 'mid-high'; // 3-7
  return 'very-high'; // 1-2
}

export function emotionLabel(index) {
  return EMOTION_LADDER[index] ?? 'Unknown';
}
