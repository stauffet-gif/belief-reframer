const KEY = {
  settings: 'reframer.settings',
  checkins: 'reframer.checkins',
  sessions: 'reframer.sessions',
};

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export const storage = {
  getSettings() {
    return load(KEY.settings, {
      scheduleEnabled: false,
      scheduleTimes: ['09:00', '14:00', '20:00'],
      randomEnabled: false,
      randomStart: '09:00',
      randomEnd: '21:00',
      randomCount: 3,
    });
  },
  setSettings(settings) {
    save(KEY.settings, settings);
  },
  addCheckin(entry) {
    const data = load(KEY.checkins, []);
    data.push(entry);
    save(KEY.checkins, data);
  },
  addSession(session) {
    const data = load(KEY.sessions, []);
    data.push(session);
    save(KEY.sessions, data);
  },
  getSummary() {
    const checkins = load(KEY.checkins, []);
    const sessions = load(KEY.sessions, []);
    return {
      checkins,
      sessions,
    };
  },
};
