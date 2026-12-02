(function (global) {
  'use strict';

  const LOCAL_DB_KEY = 'studee_db_v3';
  const LOCAL_SESSION_KEY = 'studee_session_v3';
  const USERS_COL = 'studee_users';

  function formatLocalYMD(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function getTodayStr() {
    return formatLocalYMD(new Date());
  }

  function getOffsetDateStr(offsetDays) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    return formatLocalYMD(d);
  }

  const DEFAULT_AVATAR_CONFIG = {
    species: 'fairy',
    gender: 'female',
    skin: '#F5CBA7',
    hair: '#D97B93',
    bg: '#DCE5D2'
  };

  const DEFAULT_DEMO_ACCOUNT = {
    uid: 'demo-sweetie-pink',
    name: 'sweetie. pink',
    nim: '2602148910',
    university: 'BINUS University Medan',
    major: 'Sistem Informasi',
    semester: 'Semester 5',
    email: 'sweetie.pink@binus.ac.id',
    avatar: { ...DEFAULT_AVATAR_CONFIG },
    bio: 'Fokus menyelesaikan tugas tepat waktu sambil menikmati secangkir matcha hangat.',
    preferences: {
      autoUrgent: true,
      weeklyTarget: 5
    }
  };
  const DEMO_PASSWORD = 'studee2026';

  const DEFAULT_COURSES = [
    {
      id: 'isad',
      name: 'Information Systems Analysis & Design',
      short: 'ISAD',
      code: 'ISYS6169',
      sks: 4,
      icon: 'ISAD',
      bg: '#E3EEF8',
      color: '#2B5B84',
      coverGradient: 'linear-gradient(155deg, #3E6B94 0%, #264869 100%)',
      ribbonColor: '#F0B35B',
      lecturer: 'Dr. Clara Wijaya, M.Kom.',
      schedule: 'Senin, 09:20 - 11:00 WIB',
      description: 'Analisis kebutuhan sistem, pemodelan Use Case & Activity Diagram, serta perancangan arsitektur aplikasi.',
      sortOrder: 1
    },
    {
      id: 'swtest',
      name: 'Software Testing & QA',
      short: 'Software Testing',
      code: 'COMP6542',
      sks: 4,
      icon: 'QA',
      bg: '#FCE8DC',
      color: '#B55828',
      coverGradient: 'linear-gradient(155deg, #D97A4A 0%, #A34B22 100%)',
      ribbonColor: '#F7D070',
      lecturer: 'Budi Santoso, S.Kom., M.T.I.',
      schedule: 'Selasa, 13:20 - 15:00 WIB',
      description: 'Teknik pengujian perangkat lunak black-box, white-box, penyusunan test case, dan otomatisasi QA.',
      sortOrder: 2
    },
    {
      id: 'math',
      name: 'Fundamental of Mathematics & Statistics',
      short: 'Math & Stats',
      code: 'MATH6031',
      sks: 4,
      icon: 'STAT',
      bg: '#ECE4F8',
      color: '#5E3B96',
      coverGradient: 'linear-gradient(155deg, #7A58B5 0%, #4E347D 100%)',
      ribbonColor: '#F2A663',
      lecturer: 'Prof. Hendra Kusuma, M.Si.',
      schedule: 'Rabu, 11:20 - 13:00 WIB',
      description: 'Probabilitas, distribusi statistik, pengujian hipotesis, dan pemodelan regresi linear untuk analisis data.',
      sortOrder: 3
    },
    {
      id: 'indo',
      name: 'Bahasa Indonesia Akademik',
      short: 'B. Indonesia',
      code: 'LANG6027',
      sks: 2,
      icon: 'IND',
      bg: '#FCE4EC',
      color: '#A8325A',
      coverGradient: 'linear-gradient(155deg, #C9527B 0%, #912B4E 100%)',
      ribbonColor: '#F5C469',
      lecturer: 'Ratna Sari Dewi, M.Hum.',
      schedule: 'Kamis, 15:20 - 17:00 WIB',
      description: 'Penulisan karya ilmiah, tata bahasa PUEBI, sitasi akademik APA Style, dan teknik presentasi ilmiah.',
      sortOrder: 4
    },
    {
      id: 'cb',
      name: 'Character Building & Ethics',
      short: 'Character Bldg',
      code: 'CHAR6015',
      sks: 2,
      icon: 'CB',
      bg: '#E2F2E6',
      color: '#2C6E42',
      coverGradient: 'linear-gradient(155deg, #4B8A61 0%, #2B593B 100%)',
      ribbonColor: '#E8A856',
      lecturer: 'Drs. Samuel Tambunan, M.Pd.',
      schedule: 'Jumat, 09:20 - 11:00 WIB',
      description: 'Pengembangan integritas pribadi, etika profesi teknologi informasi, serta tanggung jawab sosial mahasiswa.',
      sortOrder: 5
    }
  ];

  function buildDefaultTasks() {
    const nowIso = new Date().toISOString();
    return [
      {
        id: 't-101',
        title: 'Membuat Use Case Diagram & Use Case Specification',
        courseId: 'isad',
        priority: 'Tinggi',
        dueDate: getOffsetDateStr(1),
        dueTime: '23:59',
        description: 'Susun minimal 5 use case utama aplikasi Studee beserta aktor utama, precondition, main flow, dan postcondition dalam format PDF.',
        completed: false,
        createdAt: nowIso
      },
      {
        id: 't-102',
        title: 'Penyusunan Black-Box Test Case & Equivalence Partitioning',
        courseId: 'swtest',
        priority: 'Tinggi',
        dueDate: getOffsetDateStr(3),
        dueTime: '17:00',
        description: 'Buat tabel skenario pengujian positif dan negatif untuk modul Login serta CRUD Tugas.',
        completed: false,
        createdAt: nowIso
      },
      {
        id: 't-103',
        title: 'Latihan Soal Distribusi Normal & Uji Hipotesis',
        courseId: 'math',
        priority: 'Sedang',
        dueDate: getOffsetDateStr(6),
        dueTime: '23:59',
        description: 'Kerjakan nomor 1 sampai 10 pada modul pertemuan ke-8 dengan langkah penyelesaian lengkap.',
        completed: false,
        createdAt: nowIso
      },
      {
        id: 't-104',
        title: 'Review Esai Ilmiah & Perbaikan Sitasi APA Style',
        courseId: 'indo',
        priority: 'Rendah',
        dueDate: getOffsetDateStr(9),
        dueTime: '21:00',
        description: 'Periksa kesesuaian ejaan PUEBI dan daftar pustaka minimal 5 jurnal nasional terakreditasi.',
        completed: false,
        createdAt: nowIso
      },
      {
        id: 't-105',
        title: 'Refleksi Studi Kasus Etika Profesi & Privasi Data',
        courseId: 'cb',
        priority: 'Sedang',
        dueDate: getOffsetDateStr(-1),
        dueTime: '23:59',
        description: 'Tuliskan esai refleksi 600 kata mengenai tanggung jawab pengembang aplikasi terhadap keamanan data pengguna.',
        completed: true,
        createdAt: nowIso
      }
    ];
  }

  function buildDefaultNotes() {
    return [
      { id: 'n1', text: 'Tanya asisten lab soal format penamaan file ZIP untuk tugas ISAD.', time: '08:15', createdAt: Date.now() - 3600000 },
      { id: 'n2', text: 'Kelompok Software Testing kumpul di perpustakaan lantai 2 jam 14.00.', time: 'Kemarin', createdAt: Date.now() - 86400000 }
    ];
  }

  let mode = 'local';
  let fbAuth = null;
  let fbDb = null;
  let unsubProfile = null;
  let unsubCourses = null;
  let unsubTasks = null;
  let unsubNotes = null;
  let pendingRegisterProfile = null;

  let listeners = {
    onModeChange: null,
    onAuth: null,
    onCourses: null,
    onTasks: null,
    onNotes: null
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function hashSecret(str) {
    let h = 2166136261;
    const s = String(str || '');
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return 'h_' + (h >>> 0).toString(16);
  }

  function formatFirebaseError(err) {
    const code = err && err.code ? String(err.code) : '';
    if (code === 'auth/invalid-email') return 'Format email kampus tidak valid.';
    if (code === 'auth/user-not-found' || code === 'auth/wrong-password' || code === 'auth/invalid-credential') {
      return 'Email atau kata sandi tidak cocok. Periksa kembali atau gunakan Masuk Akun Demo.';
    }
    if (code === 'auth/email-already-in-use') return 'Email tersebut sudah terdaftar. Silakan masuk atau gunakan email lain.';
    if (code === 'auth/weak-password') return 'Kata sandi minimal terdiri dari 6 karakter.';
    if (code === 'auth/requires-recent-login') {
      return 'Demi keamanan, silakan Keluar Akun (Logout) lalu masuk kembali sebelum menghapus akun.';
    }
    if (code === 'auth/too-many-requests') return 'Terlalu banyak percobaan. Coba lagi beberapa saat.';
    if (code === 'auth/network-request-failed') return 'Koneksi ke Firebase gagal. Periksa jaringan internetmu.';
    if (code === 'permission-denied') return 'Akses ditolak oleh Firestore Rules.';
    return err && err.message ? err.message : 'Terjadi kesalahan saat memproses permintaan.';
  }

  function buildSeedUserData() {
    return {
      courses: clone(DEFAULT_COURSES),
      tasks: buildDefaultTasks(),
      notes: buildDefaultNotes()
    };
  }

  function readLocalDB() {
    try {
      const raw = localStorage.getItem(LOCAL_DB_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.accounts) && parsed.userData && typeof parsed.userData === 'object') {
          if (parsed.accounts.length === 0) {
            parsed.accounts = [{ ...clone(DEFAULT_DEMO_ACCOUNT), passwordHash: hashSecret(DEMO_PASSWORD) }];
            parsed.userData[DEFAULT_DEMO_ACCOUNT.uid] = buildSeedUserData();
          }
          return parsed;
        }
      }
    } catch (err) {
      console.warn('Gagal membaca localStorage Studee:', err);
    }

    const demoUid = DEFAULT_DEMO_ACCOUNT.uid;
    const initial = {
      accounts: [{ ...clone(DEFAULT_DEMO_ACCOUNT), passwordHash: hashSecret(DEMO_PASSWORD) }],
      userData: {
        [demoUid]: buildSeedUserData()
      }
    };
    writeLocalDB(initial);
    return initial;
  }

  function writeLocalDB(db) {
    try {
      localStorage.setItem(LOCAL_DB_KEY, JSON.stringify(db));
    } catch (err) {
      console.warn('Gagal menyimpan localStorage Studee:', err);
    }
  }

  function setLocalSession(uid, remember = true) {
    localStorage.removeItem(LOCAL_SESSION_KEY);
    sessionStorage.removeItem(LOCAL_SESSION_KEY);
    if (!uid) return;
    if (remember) localStorage.setItem(LOCAL_SESSION_KEY, uid);
    else sessionStorage.setItem(LOCAL_SESSION_KEY, uid);
  }

  function getLocalSessionUid() {
    return localStorage.getItem(LOCAL_SESSION_KEY) || sessionStorage.getItem(LOCAL_SESSION_KEY);
  }

  function sanitizeUser(acc) {
    if (!acc) return null;
    const safe = clone(acc);
    delete safe.passwordHash;
    delete safe.password;
    return safe;
  }

  function ensureLocalWorkspace(db, uid) {
    if (!db.userData[uid]) {
      db.userData[uid] = buildSeedUserData();
      writeLocalDB(db);
    }
    return db.userData[uid];
  }

  function emitLocalUserWorkspace(uid) {
    const db = readLocalDB();
    const acc = db.accounts.find((a) => a.uid === uid);
    if (!acc) {
      if (listeners.onAuth) listeners.onAuth(null);
      if (listeners.onCourses) listeners.onCourses([]);
      if (listeners.onTasks) listeners.onTasks([]);
      if (listeners.onNotes) listeners.onNotes([]);
      return;
    }
    const data = ensureLocalWorkspace(db, uid);
    if (listeners.onAuth) listeners.onAuth(sanitizeUser(acc));
    if (listeners.onCourses) listeners.onCourses(clone(data.courses));
    if (listeners.onTasks) listeners.onTasks(clone(data.tasks));
    if (listeners.onNotes) listeners.onNotes(clone(data.notes));
  }

  function detachFirebaseUserListeners() {
    if (unsubProfile) { unsubProfile(); unsubProfile = null; }
    if (unsubCourses) { unsubCourses(); unsubCourses = null; }
    if (unsubTasks) { unsubTasks(); unsubTasks = null; }
    if (unsubNotes) { unsubNotes(); unsubNotes = null; }
  }

  async function seedFirebaseWorkspaceIfNeeded(uid, profileOverride) {
    const userRef = fbDb.collection(USERS_COL).doc(uid);
    const userSnap = await userRef.get();
    if (!userSnap.exists) {
      const email = (fbAuth.currentUser && fbAuth.currentUser.email) || '';
      const isDemo = email.toLowerCase() === DEFAULT_DEMO_ACCOUNT.email.toLowerCase();
      const profile = profileOverride
        ? { ...profileOverride, uid }
        : isDemo
          ? { ...clone(DEFAULT_DEMO_ACCOUNT), uid, createdAt: Date.now() }
          : {
            ...clone(DEFAULT_DEMO_ACCOUNT),
            uid,
            name: (fbAuth.currentUser && fbAuth.currentUser.displayName) || (email ? email.split('@')[0] : 'Mahasiswa Studee'),
            email,
            createdAt: Date.now()
          };
      await userRef.set(profile, { merge: true });
    } else if (profileOverride && profileOverride.name) {
      await userRef.set({ ...profileOverride, uid }, { merge: true });
    }

    const coursesCol = userRef.collection('courses');
    const coursesSnap = await coursesCol.limit(1).get();
    if (coursesSnap.empty) {
      const batch = fbDb.batch();
      const seed = buildSeedUserData();
      seed.courses.forEach((c) => batch.set(coursesCol.doc(c.id), c));
      seed.tasks.forEach((t) => batch.set(userRef.collection('tasks').doc(t.id), t));
      seed.notes.forEach((n) => batch.set(userRef.collection('notes').doc(n.id), n));
      await batch.commit();
    }
  }

  function attachFirebaseUserListeners(uid) {
    detachFirebaseUserListeners();
    const userRef = fbDb.collection(USERS_COL).doc(uid);

    unsubProfile = userRef.onSnapshot(
      (doc) => {
        if (!doc.exists) return;
        if (listeners.onAuth) listeners.onAuth({ uid, ...doc.data() });
      },
      (err) => console.warn('Profile listener error:', err)
    );

    unsubCourses = userRef.collection('courses').onSnapshot(
      (snap) => {
        const list = [];
        snap.forEach((d) => list.push({ id: d.id, ...d.data() }));
        list.sort((a, b) => (a.sortOrder || 999) - (b.sortOrder || 999));
        if (listeners.onCourses) listeners.onCourses(list);
      },
      (err) => console.warn('Courses listener error:', err)
    );

    unsubTasks = userRef.collection('tasks').onSnapshot(
      (snap) => {
        const list = [];
        snap.forEach((d) => list.push({ id: d.id, ...d.data() }));
        if (listeners.onTasks) listeners.onTasks(list);
      },
      (err) => console.warn('Tasks listener error:', err)
    );

    unsubNotes = userRef.collection('notes').onSnapshot(
      (snap) => {
        const list = [];
        snap.forEach((d) => list.push({ id: d.id, ...d.data() }));
        list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        if (listeners.onNotes) listeners.onNotes(list);
      },
      (err) => console.warn('Notes listener error:', err)
    );
  }

  const service = {
    getMode() {
      return mode;
    },

    getTodayStr,
    getOffsetDateStr,
    DEFAULT_AVATAR_CONFIG: clone(DEFAULT_AVATAR_CONFIG),
    DEFAULT_COURSES: clone(DEFAULT_COURSES),

    init(callbacks) {
      listeners = { ...listeners, ...callbacks };

      const hasFirebaseSDK = typeof global.firebase !== 'undefined';
      const hasConfig = typeof global.isStudeeFirebaseConfigured === 'function' && global.isStudeeFirebaseConfigured();

      if (hasFirebaseSDK && hasConfig) {
        try {
          if (!global.firebase.apps.length) {
            global.firebase.initializeApp(global.STUDEE_FIREBASE_CONFIG);
          }
          fbAuth = global.firebase.auth();
          fbDb = global.firebase.firestore();
          mode = 'firebase';
          if (listeners.onModeChange) listeners.onModeChange(mode);

          fbAuth.onAuthStateChanged(async (fbUser) => {
            if (!fbUser) {
              detachFirebaseUserListeners();
              if (listeners.onCourses) listeners.onCourses([]);
              if (listeners.onTasks) listeners.onTasks([]);
              if (listeners.onNotes) listeners.onNotes([]);
              if (listeners.onAuth) listeners.onAuth(null);
              return;
            }
            try {
              const overrideProfile = (pendingRegisterProfile && pendingRegisterProfile.email === fbUser.email)
                ? { ...pendingRegisterProfile, uid: fbUser.uid }
                : null;
              await seedFirebaseWorkspaceIfNeeded(fbUser.uid, overrideProfile);
              attachFirebaseUserListeners(fbUser.uid);
            } catch (err) {
              console.warn('Gagal menyambungkan workspace Firebase:', err);
            }
          });
          return mode;
        } catch (err) {
          console.warn('Inisialisasi Firebase Studee gagal, beralih ke Mode Lokal:', err);
        }
      }

      mode = 'local';
      if (listeners.onModeChange) listeners.onModeChange(mode);
      const savedUid = getLocalSessionUid();
      if (savedUid) {
        emitLocalUserWorkspace(savedUid);
      } else {
        if (listeners.onAuth) listeners.onAuth(null);
      }
      return mode;
    },

    async signIn(email, password, remember = true) {
      const cleanEmail = String(email || '').trim().toLowerCase();
      if (!cleanEmail || !password) {
        throw new Error('Email dan kata sandi wajib diisi.');
      }

      if (mode === 'firebase') {
        try {
          if (global.firebase && global.firebase.auth && global.firebase.auth.Auth && global.firebase.auth.Auth.Persistence) {
            const p = remember
              ? global.firebase.auth.Auth.Persistence.LOCAL
              : global.firebase.auth.Auth.Persistence.SESSION;
            await fbAuth.setPersistence(p);
          }
          const cred = await fbAuth.signInWithEmailAndPassword(cleanEmail, password);
          await seedFirebaseWorkspaceIfNeeded(cred.user.uid);
          const snap = await fbDb.collection(USERS_COL).doc(cred.user.uid).get();
          return snap.exists ? { uid: cred.user.uid, ...snap.data() } : null;
        } catch (err) {
          throw new Error(formatFirebaseError(err));
        }
      }

      const db = readLocalDB();
      const found = db.accounts.find((a) => a.email.toLowerCase() === cleanEmail);
      if (!found || found.passwordHash !== hashSecret(password)) {
        throw new Error('Email atau kata sandi tidak cocok. Coba periksa kembali atau gunakan tombol Masuk Akun Demo.');
      }
      setLocalSession(found.uid, remember);
      emitLocalUserWorkspace(found.uid);
      return sanitizeUser(found);
    },

    async register({ name, nim, university, major, email, password, avatar, remember = true }) {
      const cleanEmail = String(email || '').trim().toLowerCase();
      if (!name || !nim) {
        throw new Error('Mohon lengkapi Nama Lengkap dan NIM mahasiswa terlebih dahulu.');
      }
      if (!password || password.length < 6) {
        throw new Error('Kata sandi minimal terdiri dari 6 karakter.');
      }

      const profileBase = {
        name: name.trim(),
        nim: nim.trim(),
        university: (university || '').trim() || 'BINUS University Medan',
        major: (major || '').trim() || 'Sistem Informasi',
        semester: 'Semester 5',
        email: cleanEmail,
        avatar: avatar || clone(DEFAULT_AVATAR_CONFIG),
        bio: 'Semangat menyelesaikan seluruh tugas kuliah tepat waktu bersama Studee!',
        preferences: { autoUrgent: true, weeklyTarget: 5 },
        createdAt: Date.now()
      };

      if (mode === 'firebase') {
        pendingRegisterProfile = profileBase;
        try {
          if (global.firebase && global.firebase.auth && global.firebase.auth.Auth && global.firebase.auth.Auth.Persistence) {
            const p = remember
              ? global.firebase.auth.Auth.Persistence.LOCAL
              : global.firebase.auth.Auth.Persistence.SESSION;
            await fbAuth.setPersistence(p);
          }
          const cred = await fbAuth.createUserWithEmailAndPassword(cleanEmail, password);
          const profile = { uid: cred.user.uid, ...profileBase };
          await seedFirebaseWorkspaceIfNeeded(cred.user.uid, profile);
          return profile;
        } catch (err) {
          throw new Error(formatFirebaseError(err));
        } finally {
          pendingRegisterProfile = null;
        }
      }

      const db = readLocalDB();
      if (db.accounts.some((acc) => acc.email.toLowerCase() === cleanEmail)) {
        throw new Error('Email tersebut sudah terdaftar. Silakan masuk atau gunakan email lain.');
      }
      const uid = 'u-' + Date.now();
      const account = {
        uid,
        ...profileBase,
        passwordHash: hashSecret(password)
      };
      db.accounts.push(account);
      db.userData[uid] = buildSeedUserData();
      writeLocalDB(db);
      setLocalSession(uid, true);
      emitLocalUserWorkspace(uid);
      return sanitizeUser(account);
    },

    async quickDemoLogin() {
      if (mode === 'firebase') {
        try {
          return await service.signIn(DEFAULT_DEMO_ACCOUNT.email, DEMO_PASSWORD, true);
        } catch (err) {
          pendingRegisterProfile = clone(DEFAULT_DEMO_ACCOUNT);
          try {
            const cred = await fbAuth.createUserWithEmailAndPassword(DEFAULT_DEMO_ACCOUNT.email, DEMO_PASSWORD);
            const profile = { ...clone(DEFAULT_DEMO_ACCOUNT), uid: cred.user.uid, createdAt: Date.now() };
            await seedFirebaseWorkspaceIfNeeded(cred.user.uid, profile);
            return profile;
          } catch (createErr) {
            throw new Error(formatFirebaseError(createErr));
          } finally {
            pendingRegisterProfile = null;
          }
        }
      }

      const db = readLocalDB();
      let demo = db.accounts.find((a) => a.email === DEFAULT_DEMO_ACCOUNT.email);
      if (!demo) {
        demo = { ...clone(DEFAULT_DEMO_ACCOUNT), passwordHash: hashSecret(DEMO_PASSWORD) };
        db.accounts.push(demo);
        db.userData[demo.uid] = buildSeedUserData();
        writeLocalDB(db);
      }
      setLocalSession(demo.uid, true);
      emitLocalUserWorkspace(demo.uid);
      return sanitizeUser(demo);
    },

    async resetPassword(email, newPassword) {
      const cleanEmail = String(email || '').trim().toLowerCase();
      if (!cleanEmail) throw new Error('Masukkan email kampus terdaftar.');

      if (mode === 'firebase') {
        try {
          await fbAuth.sendPasswordResetEmail(cleanEmail);
          return { mode: 'email_sent', email: cleanEmail };
        } catch (err) {
          throw new Error(formatFirebaseError(err));
        }
      }

      const db = readLocalDB();
      const idx = db.accounts.findIndex((a) => a.email.toLowerCase() === cleanEmail);
      if (idx === -1) throw new Error('Email tidak ditemukan dalam daftar akun terdaftar.');
      if (!newPassword || newPassword.length < 6) throw new Error('Kata sandi baru minimal 6 karakter.');
      db.accounts[idx].passwordHash = hashSecret(newPassword);
      writeLocalDB(db);
      return { mode: 'updated', email: cleanEmail };
    },

    async signOut() {
      if (mode === 'firebase') {
        await fbAuth.signOut();
        return;
      }
      setLocalSession(null);
      if (listeners.onCourses) listeners.onCourses([]);
      if (listeners.onTasks) listeners.onTasks([]);
      if (listeners.onNotes) listeners.onNotes([]);
      if (listeners.onAuth) listeners.onAuth(null);
    },

    async updateProfile(uid, updates) {
      if (mode === 'firebase') {
        try {
          const safeUpdates = { ...updates };
          delete safeUpdates.email;
          await fbDb.collection(USERS_COL).doc(uid).update(safeUpdates);
          return;
        } catch (err) {
          throw new Error(formatFirebaseError(err));
        }
      }

      const db = readLocalDB();
      const idx = db.accounts.findIndex((a) => a.uid === uid);
      if (idx === -1) throw new Error('Akun tidak ditemukan.');
      if (updates.email) {
        const cleanEmail = updates.email.trim().toLowerCase();
        const duplicate = db.accounts.some((a) => a.uid !== uid && a.email.toLowerCase() === cleanEmail);
        if (duplicate) throw new Error('Email ini sudah digunakan akun mahasiswa lain.');
        updates.email = cleanEmail;
      }
      db.accounts[idx] = { ...db.accounts[idx], ...updates };
      writeLocalDB(db);
      emitLocalUserWorkspace(uid);
    },

    async updatePreferences(uid, preferences) {
      if (mode === 'firebase') {
        try {
          await fbDb.collection(USERS_COL).doc(uid).update({ preferences });
          return;
        } catch (err) {
          throw new Error(formatFirebaseError(err));
        }
      }

      const db = readLocalDB();
      const idx = db.accounts.findIndex((a) => a.uid === uid);
      if (idx === -1) return;
      db.accounts[idx].preferences = preferences;
      writeLocalDB(db);
      emitLocalUserWorkspace(uid);
    },

    async changePassword(uid, currentPwd, newPwd) {
      if (!newPwd || newPwd.length < 6) {
        throw new Error('Kata sandi baru minimal 6 karakter.');
      }

      if (mode === 'firebase') {
        try {
          const fbUser = fbAuth.currentUser;
          if (!fbUser || !fbUser.email) throw new Error('Sesi tidak ditemukan.');
          const cred = global.firebase.auth.EmailAuthProvider.credential(fbUser.email, currentPwd);
          await fbUser.reauthenticateWithCredential(cred);
          await fbUser.updatePassword(newPwd);
          return;
        } catch (err) {
          throw new Error(formatFirebaseError(err));
        }
      }

      const db = readLocalDB();
      const idx = db.accounts.findIndex((a) => a.uid === uid);
      if (idx === -1) throw new Error('Akun tidak ditemukan.');
      if (db.accounts[idx].passwordHash !== hashSecret(currentPwd)) {
        throw new Error('Kata sandi saat ini tidak sesuai.');
      }
      db.accounts[idx].passwordHash = hashSecret(newPwd);
      writeLocalDB(db);
    },

    async deleteAccount(uid, currentPwd = '') {
      if (mode === 'firebase') {
        try {
          const fbUser = fbAuth.currentUser;
          if (!fbUser || fbUser.uid !== uid) throw new Error('Sesi akun tidak cocok.');

          if (currentPwd && fbUser.email) {
            const cred = global.firebase.auth.EmailAuthProvider.credential(fbUser.email, currentPwd);
            await fbUser.reauthenticateWithCredential(cred);
          }

          const userRef = fbDb.collection(USERS_COL).doc(uid);
          const batch = fbDb.batch();
          const [cSnap, tSnap, nSnap] = await Promise.all([
            userRef.collection('courses').get(),
            userRef.collection('tasks').get(),
            userRef.collection('notes').get()
          ]);
          cSnap.forEach((d) => batch.delete(d.ref));
          tSnap.forEach((d) => batch.delete(d.ref));
          nSnap.forEach((d) => batch.delete(d.ref));
          batch.delete(userRef);
          await batch.commit();
          await fbUser.delete();
          return;
        } catch (err) {
          throw new Error(formatFirebaseError(err));
        }
      }

      const db = readLocalDB();
      db.accounts = db.accounts.filter((a) => a.uid !== uid);
      delete db.userData[uid];
      if (db.accounts.length === 0) {
        db.accounts = [{ ...clone(DEFAULT_DEMO_ACCOUNT), passwordHash: hashSecret(DEMO_PASSWORD) }];
        db.userData[DEFAULT_DEMO_ACCOUNT.uid] = buildSeedUserData();
      }
      writeLocalDB(db);
      setLocalSession(null);
      if (listeners.onCourses) listeners.onCourses([]);
      if (listeners.onTasks) listeners.onTasks([]);
      if (listeners.onNotes) listeners.onNotes([]);
      if (listeners.onAuth) listeners.onAuth(null);
    },

    async saveCourse(uid, courseData) {
      const id = courseData.id || ('c-' + Date.now());
      const payload = { ...courseData, id };

      if (mode === 'firebase') {
        try {
          await fbDb.collection(USERS_COL).doc(uid).collection('courses').doc(id).set(payload, { merge: true });
          return payload;
        } catch (err) {
          throw new Error(formatFirebaseError(err));
        }
      }

      const db = readLocalDB();
      const ws = ensureLocalWorkspace(db, uid);
      const idx = ws.courses.findIndex((c) => c.id === id);
      if (idx !== -1) {
        ws.courses[idx] = { ...ws.courses[idx], ...payload };
      } else {
        ws.courses.push({ ...payload, sortOrder: ws.courses.length + 1 });
      }
      writeLocalDB(db);
      emitLocalUserWorkspace(uid);
      return payload;
    },

    async deleteCourse(uid, courseId) {
      if (mode === 'firebase') {
        try {
          const userRef = fbDb.collection(USERS_COL).doc(uid);
          const batch = fbDb.batch();
          batch.delete(userRef.collection('courses').doc(courseId));
          const tasksSnap = await userRef.collection('tasks').where('courseId', '==', courseId).get();
          tasksSnap.forEach((doc) => batch.delete(doc.ref));
          await batch.commit();
          return;
        } catch (err) {
          throw new Error(formatFirebaseError(err));
        }
      }

      const db = readLocalDB();
      const ws = ensureLocalWorkspace(db, uid);
      ws.courses = ws.courses.filter((c) => c.id !== courseId);
      ws.tasks = ws.tasks.filter((t) => t.courseId !== courseId);
      writeLocalDB(db);
      emitLocalUserWorkspace(uid);
    },

    async saveTask(uid, taskData) {
      const isEdit = Boolean(taskData.id);
      const id = taskData.id || ('t-' + Date.now());
      const payload = {
        ...taskData,
        id,
        completed: Boolean(taskData.completed),
        createdAt: taskData.createdAt || new Date().toISOString()
      };

      if (mode === 'firebase') {
        try {
          await fbDb.collection(USERS_COL).doc(uid).collection('tasks').doc(id).set(payload, { merge: true });
          return payload;
        } catch (err) {
          throw new Error(formatFirebaseError(err));
        }
      }

      const db = readLocalDB();
      const ws = ensureLocalWorkspace(db, uid);
      if (isEdit) {
        const idx = ws.tasks.findIndex((t) => t.id === id);
        if (idx !== -1) ws.tasks[idx] = { ...ws.tasks[idx], ...payload };
      } else {
        ws.tasks.unshift(payload);
      }
      writeLocalDB(db);
      emitLocalUserWorkspace(uid);
      return payload;
    },

    async toggleTaskComplete(uid, taskId, completed) {
      if (mode === 'firebase') {
        try {
          await fbDb.collection(USERS_COL).doc(uid).collection('tasks').doc(taskId).update({ completed });
          return;
        } catch (err) {
          throw new Error(formatFirebaseError(err));
        }
      }

      const db = readLocalDB();
      const ws = ensureLocalWorkspace(db, uid);
      const idx = ws.tasks.findIndex((t) => t.id === taskId);
      if (idx !== -1) {
        ws.tasks[idx].completed = completed;
        writeLocalDB(db);
        emitLocalUserWorkspace(uid);
      }
    },

    async deleteTask(uid, taskId) {
      if (mode === 'firebase') {
        try {
          await fbDb.collection(USERS_COL).doc(uid).collection('tasks').doc(taskId).delete();
          return;
        } catch (err) {
          throw new Error(formatFirebaseError(err));
        }
      }

      const db = readLocalDB();
      const ws = ensureLocalWorkspace(db, uid);
      ws.tasks = ws.tasks.filter((t) => t.id !== taskId);
      writeLocalDB(db);
      emitLocalUserWorkspace(uid);
    },

    async addNote(uid, text, time) {
      const id = 'n-' + Date.now();
      const note = { id, text: text.trim(), time, createdAt: Date.now() };

      if (mode === 'firebase') {
        try {
          await fbDb.collection(USERS_COL).doc(uid).collection('notes').doc(id).set(note);
          return note;
        } catch (err) {
          throw new Error(formatFirebaseError(err));
        }
      }

      const db = readLocalDB();
      const ws = ensureLocalWorkspace(db, uid);
      ws.notes.unshift(note);
      writeLocalDB(db);
      emitLocalUserWorkspace(uid);
      return note;
    },

    async deleteNote(uid, noteId) {
      if (mode === 'firebase') {
        try {
          await fbDb.collection(USERS_COL).doc(uid).collection('notes').doc(noteId).delete();
          return;
        } catch (err) {
          throw new Error(formatFirebaseError(err));
        }
      }

      const db = readLocalDB();
      const ws = ensureLocalWorkspace(db, uid);
      ws.notes = ws.notes.filter((n) => n.id !== noteId);
      writeLocalDB(db);
      emitLocalUserWorkspace(uid);
    }
  };

  global.StudeeService = service;
})(window);
