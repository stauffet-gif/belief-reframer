import { EMOTION_LADDER, emotionLabel } from './data/emotions.js';
import { getExerciseForEmotion } from './exercises.js';
import { storage } from './storage.js';
import { createReminderScheduler } from './reminders.js';
import { createSessionManager } from './session.js';

const el = {
  notifyPermission: document.getElementById('notify-permission'),
  scheduleEnabled: document.getElementById('schedule-enabled'),
  scheduleTimes: document.getElementById('schedule-times'),
  randomEnabled: document.getElementById('random-enabled'),
  randomStart: document.getElementById('random-start'),
  randomEnd: document.getElementById('random-end'),
  randomCount: document.getElementById('random-count'),
  saveReminders: document.getElementById('save-reminders'),
  ladder: document.getElementById('ladder'),
  exerciseCard: document.getElementById('exercise-card'),
  exerciseTitle: document.getElementById('exercise-title'),
  exerciseMeta: document.getElementById('exercise-meta'),
  exerciseSteps: document.getElementById('exercise-steps'),
  doneExercise: document.getElementById('done-exercise'),
  anotherExercise: document.getElementById('another-exercise'),
  postCard: document.getElementById('post-card'),
  postMessage: document.getElementById('post-message'),
  postLadder: document.getElementById('post-ladder'),
  progressBar: document.getElementById('progress-bar'),
  endSession: document.getElementById('end-session'),
  closeCard: document.getElementById('close-card'),
  closeText: document.getElementById('close-text'),
  newSession: document.getElementById('new-session'),
};

const scheduler = createReminderScheduler(() => {
  window.focus();
});
const sessions = createSessionManager();
let currentExercise = null;

function toggleHidden(node, hidden) {
  node.classList.toggle('hidden', hidden);
}

function renderLadder(target, onSelect) {
  target.innerHTML = '';
  EMOTION_LADDER.forEach((emotion, index) => {
    const button = document.createElement('button');
    button.className = 'emotion-btn';
    button.textContent = `${index + 1}. ${emotion}`;
    button.onclick = () => onSelect(index);
    target.appendChild(button);
  });
}

function showExercise(exercise) {
  currentExercise = exercise;
  el.exerciseTitle.textContent = exercise.title;
  el.exerciseMeta.textContent = `${exercise.minutes} min • ${exercise.range.replace('-', ' ')}`;
  el.exerciseSteps.innerHTML = '';
  exercise.steps.forEach((step) => {
    const li = document.createElement('li');
    li.textContent = step;
    el.exerciseSteps.appendChild(li);
  });
  toggleHidden(el.exerciseCard, false);
  toggleHidden(el.postCard, true);
}

function closeSession(reason) {
  const summary = sessions.finish(reason);
  if (!summary) return;

  storage.addSession(summary);
  toggleHidden(el.exerciseCard, true);
  toggleHidden(el.postCard, true);
  toggleHidden(el.closeCard, false);

  const climbed = summary.stepsClimbed;
  const climbedMessage = climbed > 0
    ? `You climbed ${climbed} step(s) up the scale. Beautiful work.`
    : 'You showed up for yourself today, and that matters.';

  el.closeText.textContent = `${climbedMessage} Session duration: ${summary.durationSeconds}s.`;
}

function beginCheckin(index) {
  storage.addCheckin({ at: Date.now(), emotionIndex: index, emotion: emotionLabel(index) });
  sessions.start(index);
  const exercise = getExerciseForEmotion(index);
  showExercise(exercise);
}

function afterExerciseSelect(index) {
  const current = sessions.getCurrent();
  if (!current) return;

  sessions.recordExerciseCompletion(index);
  storage.addCheckin({ at: Date.now(), emotionIndex: index, emotion: emotionLabel(index), postExercise: true });

  const improved = index < current.initialEmotionIndex;
  const percent = Math.max(10, ((current.initialEmotionIndex - index + 1) / (current.initialEmotionIndex + 1)) * 100);
  el.progressBar.style.width = `${Math.min(100, percent)}%`;

  toggleHidden(el.postCard, false);
  toggleHidden(el.exerciseCard, true);

  if (improved) {
    el.postMessage.innerHTML = '<span class="success-text">You moved up the scale!</span> Would you like to climb even higher?';
  } else {
    el.postMessage.textContent = 'No pressure. You can try another exercise or end gently for now.';
  }

  renderLadder(el.postLadder, (newIndex) => {
    const nextExercise = getExerciseForEmotion(newIndex, currentExercise?.title);
    showExercise(nextExercise);
  });
}

function loadReminderSettings() {
  const settings = storage.getSettings();
  el.scheduleEnabled.checked = settings.scheduleEnabled;
  el.scheduleTimes.value = settings.scheduleTimes.join(',');
  el.randomEnabled.checked = settings.randomEnabled;
  el.randomStart.value = settings.randomStart;
  el.randomEnd.value = settings.randomEnd;
  el.randomCount.value = settings.randomCount;

  scheduler.schedule(settings);
}

function saveReminderSettings() {
  const settings = {
    scheduleEnabled: el.scheduleEnabled.checked,
    scheduleTimes: el.scheduleTimes.value.split(',').map((x) => x.trim()).filter(Boolean),
    randomEnabled: el.randomEnabled.checked,
    randomStart: el.randomStart.value || '09:00',
    randomEnd: el.randomEnd.value || '21:00',
    randomCount: Number(el.randomCount.value || 3),
  };
  storage.setSettings(settings);
  scheduler.schedule(settings);
  alert('Reminder settings saved.');
}

function bootstrap() {
  renderLadder(el.ladder, beginCheckin);
  loadReminderSettings();

  el.saveReminders.onclick = saveReminderSettings;
  el.notifyPermission.onclick = async () => {
    if (!('Notification' in window)) {
      alert('Notifications are not supported in this browser.');
      return;
    }
    const result = await Notification.requestPermission();
    alert(`Notification permission: ${result}`);
  };

  el.doneExercise.onclick = () => {
    toggleHidden(el.postCard, false);
    toggleHidden(el.exerciseCard, true);
    el.postMessage.textContent = 'How do you feel now? Choose your current emotion level.';
    renderLadder(el.postLadder, afterExerciseSelect);
  };

  el.anotherExercise.onclick = () => {
    const current = sessions.getCurrent();
    if (!current) return;
    showExercise(getExerciseForEmotion(current.lastEmotionIndex, currentExercise?.title));
  };

  el.endSession.onclick = () => closeSession('user-ended');
  el.newSession.onclick = () => {
    toggleHidden(el.closeCard, true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
}

bootstrap();
