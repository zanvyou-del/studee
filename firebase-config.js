window.STUDEE_FIREBASE_CONFIG = {
  apiKey: "AIzaSyB60Jq-XK1G5KV2Ffl_0GDHAnquABQlHoo",
  authDomain: "araa-b1e61.firebaseapp.com",
  projectId: "araa-b1e61",
  storageBucket: "araa-b1e61.firebasestorage.app",
  messagingSenderId: "576388704255",
  appId: "1:576388704255:web:ef5ac4aeac914572db69ca"
};

window.isStudeeFirebaseConfigured = function () {
  const cfg = window.STUDEE_FIREBASE_CONFIG;
  if (!cfg || typeof cfg !== 'object') return false;
  const required = ['apiKey', 'authDomain', 'projectId', 'appId'];
  return required.every((key) => {
    const val = String(cfg[key] || '').trim();
    return val.length > 0 && !val.startsWith('YOUR_') && !val.includes('YOUR_PROJECT_ID');
  });
};
