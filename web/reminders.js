function parseTime(t) {
  const [h, m] = t.split(':').map(Number);
  return { h, m };
}

function nextOccurrence(time) {
  const now = new Date();
  const { h, m } = parseTime(time);
  const target = new Date(now);
  target.setHours(h, m, 0, 0);
  if (target <= now) target.setDate(target.getDate() + 1);
  return target;
}

function msBetween(start, end) {
  return end.getTime() - start.getTime();
}

function randomTimesInWindow(startTime, endTime, count) {
  const now = new Date();
  const start = new Date(now);
  const end = new Date(now);
  const s = parseTime(startTime);
  const e = parseTime(endTime);
  start.setHours(s.h, s.m, 0, 0);
  end.setHours(e.h, e.m, 0, 0);
  if (end <= start) end.setDate(end.getDate() + 1);

  const windowMs = end.getTime() - start.getTime();
  const picks = Array.from({ length: Math.max(0, count) }, () => {
    const offset = Math.floor(Math.random() * windowMs);
    return new Date(start.getTime() + offset);
  });

  return picks.sort((a, b) => a - b);
}

export function createReminderScheduler(onTrigger) {
  const timers = [];

  function clear() {
    while (timers.length) clearTimeout(timers.pop());
  }

  function fireNotification() {
    onTrigger?.();
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('How are you feeling right now?', {
        body: 'Tap to check in and climb the emotional scale.',
      });
    }
  }

  function schedule(settings) {
    clear();
    const now = new Date();

    if (settings.scheduleEnabled) {
      settings.scheduleTimes.forEach((time) => {
        const triggerAt = nextOccurrence(time);
        const id = setTimeout(() => {
          fireNotification();
          schedule(settings);
        }, msBetween(now, triggerAt));
        timers.push(id);
      });
    }

    if (settings.randomEnabled) {
      const randomTimes = randomTimesInWindow(settings.randomStart, settings.randomEnd, Number(settings.randomCount) || 0);
      randomTimes.forEach((triggerAt) => {
        if (triggerAt <= now) return;
        const id = setTimeout(() => {
          fireNotification();
        }, msBetween(now, triggerAt));
        timers.push(id);
      });

      const midnight = new Date(now);
      midnight.setHours(24, 0, 0, 0);
      timers.push(
        setTimeout(() => {
          schedule(settings);
        }, msBetween(now, midnight))
      );
    }
  }

  return { schedule, clear };
}
