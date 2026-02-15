import { getEmotionRange } from './data/emotions.js';

const EXERCISES = {
  'very-low': [
    {
      title: 'Find a slightly better thought',
      minutes: 1,
      steps: [
        'Take 3 slow breaths (in for 4, out for 6).',
        'Name one hard thing you are feeling.',
        'Write one thought that feels 1% softer (for example: “This is hard, and I can handle one small step.”).',
      ],
    },
    {
      title: '3 neutral anchors',
      minutes: 2,
      steps: [
        'Look around and identify 3 things that are okay right now.',
        'Say each one out loud or in your head.',
        'End with: “I can reach for a little relief now.”',
      ],
    },
    {
      title: 'Soothing breath + affirmation',
      minutes: 2,
      steps: [
        'Set a gentle 1-minute timer and breathe naturally.',
        'On each exhale, repeat: “I can soften this moment.”',
        'When done, ask: “What thought feels slightly kinder?”',
      ],
    },
  ],
  'mid-low': [
    {
      title: 'Pivot to what feels better',
      minutes: 2,
      steps: [
        'Name the current issue in one sentence.',
        'Answer: “What would feel slightly better than this?”',
        'Pick one tiny action that supports that better feeling.',
      ],
    },
    {
      title: 'What is working?',
      minutes: 2,
      steps: [
        'List 3 things that are working, even a little.',
        'For each, complete: “This helps because…”',
        'Choose one thing to appreciate more today.',
      ],
    },
    {
      title: '3-item appreciation list',
      minutes: 3,
      steps: [
        'Write 3 things you appreciate right now.',
        'Describe why each one matters to you.',
        'Sit for 20 seconds and feel the shift.',
      ],
    },
  ],
  'mid-high': [
    {
      title: 'Why is this good?',
      minutes: 2,
      steps: [
        'Pick one current situation.',
        'Write 2 reasons this could be useful for your growth.',
        'Say: “This is already turning in my favor.”',
      ],
    },
    {
      title: 'What is improving already?',
      minutes: 2,
      steps: [
        'List signs of progress from the last 24 hours.',
        'Circle the strongest one.',
        'Ask: “How can I amplify this today?”',
      ],
    },
    {
      title: 'Mini appreciation rampage',
      minutes: 3,
      steps: [
        'For 2 minutes, rapidly list everything going well.',
        'Keep momentum—no editing or judging.',
        'Close with: “More of this is unfolding now.”',
      ],
    },
  ],
  'very-high': [
    {
      title: 'Expansion question',
      minutes: 2,
      steps: [
        'Breathe and place attention on your heart area.',
        'Ask: “What else is possible from this beautiful state?”',
        'Write one inspired next action.',
      ],
    },
    {
      title: 'Future-state visualization',
      minutes: 3,
      steps: [
        'Close your eyes and picture your desired outcome as done.',
        'Feel the emotion of already being there.',
        'Capture 3 details from that future memory.',
      ],
    },
  ],
};

export function getExerciseForEmotion(emotionIndex, previousTitle = null) {
  const range = getEmotionRange(emotionIndex);
  const options = EXERCISES[range];
  if (!options?.length) return null;

  const filtered = options.filter((item) => item.title !== previousTitle);
  const source = filtered.length > 0 ? filtered : options;
  const exercise = source[Math.floor(Math.random() * source.length)];

  return {
    ...exercise,
    range,
  };
}
