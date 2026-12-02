'use strict';

const AVATAR_SPECIES = [
  { id: 'human', label: 'Manusia' },
  { id: 'fairy', label: 'Peri' },
  { id: 'mermaid', label: 'Mermaid' },
  { id: 'elf', label: 'Elf' },
  { id: 'cat', label: 'Kucing' },
  { id: 'bunny', label: 'Kelinci' },
  { id: 'dog', label: 'Anjing' }
];

const SKIN_TONES = [
  { id: 'porcelain', label: 'Ivory', hex: '#FDE7D9', shadow: '#E8C5B0' },
  { id: 'warm', label: 'Peach', hex: '#F5CBA7', shadow: '#D9A77E' },
  { id: 'honey', label: 'Honey', hex: '#E0AC69', shadow: '#BF8847' },
  { id: 'tan', label: 'Caramel', hex: '#C68642', shadow: '#9E642A' },
  { id: 'deep', label: 'Espresso', hex: '#8D5524', shadow: '#663B16' },
  { id: 'pastel', label: 'Mystic', hex: '#E6E0F5', shadow: '#C8BFE0' }
];

const HAIR_COLORS = [
  { id: 'espresso', label: 'Cokelat Tua', hex: '#3B2820', highlight: '#5A3E32' },
  { id: 'midnight', label: 'Hitam', hex: '#23272E', highlight: '#3C424D' },
  { id: 'chestnut', label: 'Kastanye', hex: '#7A442A', highlight: '#9E5B3A' },
  { id: 'honeygold', label: 'Pirang', hex: '#D9A34A', highlight: '#F0C273' },
  { id: 'rosepink', label: 'Sakura', hex: '#D97B93', highlight: '#F09EB3' },
  { id: 'sagegreen', label: 'Forest Sage', hex: '#4B7356', highlight: '#6B9977' },
  { id: 'silver', label: 'Perak', hex: '#C9D1D9', highlight: '#E6EDF3' },
  { id: 'lavender', label: 'Lavender', hex: '#8A74B8', highlight: '#AB95D6' }
];

const AVATAR_BG_COLORS = [
  { id: 'sage', label: 'Sage', hex: '#DCE5D2' },
  { id: 'cream', label: 'Parchment', hex: '#EFE6D2' },
  { id: 'sky', label: 'Langit', hex: '#D8E8F5' },
  { id: 'blush', label: 'Blush', hex: '#F5DCE3' },
  { id: 'lilac', label: 'Lilac', hex: '#E4DCF5' }
];

const COURSE_THEMES = [
  {
    id: 'ocean',
    label: 'Ocean Blue',
    bg: '#E3EEF8',
    color: '#2B5B84',
    coverGradient: 'linear-gradient(155deg, #3E6B94 0%, #264869 100%)',
    ribbonColor: '#F0B35B'
  },
  {
    id: 'terracotta',
    label: 'Terracotta',
    bg: '#FCE8DC',
    color: '#B55828',
    coverGradient: 'linear-gradient(155deg, #D97A4A 0%, #A34B22 100%)',
    ribbonColor: '#F7D070'
  },
  {
    id: 'plum',
    label: 'Plum Purple',
    bg: '#ECE4F8',
    color: '#5E3B96',
    coverGradient: 'linear-gradient(155deg, #7A58B5 0%, #4E347D 100%)',
    ribbonColor: '#F2A663'
  },
  {
    id: 'berry',
    label: 'Berry Rose',
    bg: '#FCE4EC',
    color: '#A8325A',
    coverGradient: 'linear-gradient(155deg, #C9527B 0%, #912B4E 100%)',
    ribbonColor: '#F5C469'
  },
  {
    id: 'sage',
    label: 'Forest Sage',
    bg: '#E2F2E6',
    color: '#2C6E42',
    coverGradient: 'linear-gradient(155deg, #4B8A61 0%, #2B593B 100%)',
    ribbonColor: '#E8A856'
  },
  {
    id: 'amber',
    label: 'Warm Walnut',
    bg: '#F7EEDB',
    color: '#8B5E34',
    coverGradient: 'linear-gradient(155deg, #A9794B 0%, #754C24 100%)',
    ribbonColor: '#D5E3C8'
  }
];

const DEFAULT_AVATAR_CONFIG = {
  species: 'fairy',
  gender: 'female',
  skin: '#F5CBA7',
  hair: '#D97B93',
  bg: '#DCE5D2'
};

const nowDate = new Date();
const appState = {
  mode: 'local',
  user: null,
  courses: [],
  tasks: [],
  notes: [],
  activeNav: 'dashboard',
  selectedCourse: 'all',
  statusFilter: 'all',
  selectedDateFilter: null,
  searchQuery: '',
  sortOrder: 'deadline-asc',
  calendarYear: nowDate.getFullYear(),
  calendarMonth: nowDate.getMonth(),
  taskToDeleteId: null,
  courseToDeleteId: null,
  openedBookCourseId: null,
  openedBookTaskId: null,
  authMode: 'login',
  registerAvatar: { ...DEFAULT_AVATAR_CONFIG },
  editAvatar: { ...DEFAULT_AVATAR_CONFIG },
  selectedCourseThemeId: 'sage'
};

function escapeHtml(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function normalizeAvatarConfig(avatar) {
  if (avatar && typeof avatar === 'object' && avatar.species) {
    return {
      species: avatar.species || 'human',
      gender: avatar.gender || 'female',
      skin: avatar.skin || '#F5CBA7',
      hair: avatar.hair || '#3B2820',
      bg: avatar.bg || '#DCE5D2'
    };
  }
  return { ...DEFAULT_AVATAR_CONFIG };
}

function renderAvatarSVG(rawConfig, sizeClass = 'w-full h-full') {
  const cfg = normalizeAvatarConfig(rawConfig);
  const skinObj = SKIN_TONES.find((s) => s.hex === cfg.skin) || SKIN_TONES[1];
  const hairObj = HAIR_COLORS.find((h) => h.hex === cfg.hair) || HAIR_COLORS[0];

  const isFemale = cfg.gender === 'female';
  const isFairy = cfg.species === 'fairy';
  const isMermaid = cfg.species === 'mermaid';
  const isElf = cfg.species === 'elf';
  const isCat = cfg.species === 'cat';
  const isBunny = cfg.species === 'bunny';
  const isDog = cfg.species === 'dog';

  const outfitFill = isMermaid ? '#2E7D7B' : isFairy ? '#567D60' : '#3E5E47';
  const outfitAccent = isMermaid ? '#84D2C5' : '#E9DFC8';

  const fairyWingsSVG = isFairy ? `
    <g opacity="0.88">
      <path d="M50 56 C20 34, 8 52, 26 68 C14 76, 22 92, 46 76 Z" fill="#E6F5EC" stroke="#8EB89E" stroke-width="1.6"/>
      <path d="M50 56 C80 34, 92 52, 74 68 C86 76, 78 92, 54 76 Z" fill="#E6F5EC" stroke="#8EB89E" stroke-width="1.6"/>
      <circle cx="24" cy="54" r="2.2" fill="#FFFDF8"/>
      <circle cx="76" cy="54" r="2.2" fill="#FFFDF8"/>
    </g>
  ` : '';

  const backHairSVG = isFemale ? `
    <path d="M25 46 C22 72, 24 90, 32 96 L68 96 C76 90, 78 72, 75 46 Z" fill="${hairObj.hex}"/>
  ` : `
    <path d="M28 45 C27 60, 30 68, 34 70 L66 70 C70 68, 73 60, 72 45 Z" fill="${hairObj.hex}"/>
  `;

  let earsSVG = '';
  if (isElf) {
    earsSVG = `
      <path d="M29 48 L15 41 L28 57 Z" fill="${cfg.skin}" stroke="${skinObj.shadow}" stroke-width="1.2"/>
      <path d="M71 48 L85 41 L72 57 Z" fill="${cfg.skin}" stroke="${skinObj.shadow}" stroke-width="1.2"/>
    `;
  } else if (isCat) {
    earsSVG = `
      <path d="M30 35 L23 14 L43 27 Z" fill="${hairObj.hex}" stroke="${hairObj.highlight}" stroke-width="1.2"/>
      <path d="M31 32 L26 19 L39 27 Z" fill="#F2B5C4"/>
      <path d="M70 35 L77 14 L57 27 Z" fill="${hairObj.hex}" stroke="${hairObj.highlight}" stroke-width="1.2"/>
      <path d="M69 32 L74 19 L61 27 Z" fill="#F2B5C4"/>
    `;
  } else if (isBunny) {
    earsSVG = `
      <ellipse cx="37" cy="18" rx="5.5" ry="15" transform="rotate(-10 37 18)" fill="${hairObj.hex}"/>
      <ellipse cx="37" cy="18" rx="2.6" ry="11" transform="rotate(-10 37 18)" fill="#F4C2CE"/>
      <ellipse cx="63" cy="18" rx="5.5" ry="15" transform="rotate(10 63 18)" fill="${hairObj.hex}"/>
      <ellipse cx="63" cy="18" rx="2.6" ry="11" transform="rotate(10 63 18)" fill="#F4C2CE"/>
    `;
  } else if (isDog) {
    earsSVG = `
      <path d="M29 36 C18 38, 16 58, 24 63 C30 65, 32 52, 31 44 Z" fill="${hairObj.hex}"/>
      <path d="M71 36 C82 38, 84 58, 76 63 C70 65, 68 52, 69 44 Z" fill="${hairObj.hex}"/>
    `;
  } else {
    earsSVG = `
      <circle cx="28" cy="51" r="4.5" fill="${cfg.skin}"/>
      <circle cx="72" cy="51" r="4.5" fill="${cfg.skin}"/>
    `;
  }

  const torsoSVG = isMermaid ? `
    <path d="M24 98 C26 78, 38 73, 50 73 C62 73, 74 78, 76 98 Z" fill="${outfitFill}"/>
    <path d="M36 82 Q43 87 50 82 Q57 87 64 82" fill="none" stroke="${outfitAccent}" stroke-width="2" stroke-linecap="round"/>
    <path d="M33 90 Q41 95 50 90 Q59 95 67 90" fill="none" stroke="${outfitAccent}" stroke-width="2" stroke-linecap="round"/>
  ` : `
    <path d="M23 98 C25 78, 37 73, 50 73 C63 73, 75 78, 77 98 Z" fill="${outfitFill}"/>
    <path d="M40 74 L50 84 L60 74" fill="none" stroke="${outfitAccent}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  `;

  const frontHairSVG = isFemale ? `
    <path d="M27 46 C27 26, 73 26, 73 46 C71 37, 62 35, 55 41 C49 35, 40 36, 34 42 C31 39, 28 42, 27 46 Z" fill="${hairObj.hex}"/>
    <path d="M37 31 Q50 26 63 31" fill="none" stroke="${hairObj.highlight}" stroke-width="2" stroke-linecap="round"/>
  ` : `
    <path d="M27 45 C27 25, 73 25, 73 45 C70 36, 63 33, 58 37 L52 32 L45 38 L38 33 C32 36, 29 40, 27 45 Z" fill="${hairObj.hex}"/>
    <path d="M36 29 Q50 24 64 29" fill="none" stroke="${hairObj.highlight}" stroke-width="2" stroke-linecap="round"/>
  `;

  const crownSVG = isMermaid ? `
    <path d="M38 28 L44 21 L50 26 L56 21 L62 28 Z" fill="#F4C96B" stroke="#C99638" stroke-width="1"/>
  ` : isFairy ? `
    <path d="M34 31 Q50 25 66 31" fill="none" stroke="#6FA37B" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="42" cy="28" r="2.2" fill="#F5E3C6"/>
    <circle cx="58" cy="28" r="2.2" fill="#F5E3C6"/>
  ` : '';

  const eyesSVG = isFemale ? `
    <circle cx="41" cy="50" r="3.1" fill="#2A362B"/>
    <circle cx="59" cy="50" r="3.1" fill="#2A362B"/>
    <circle cx="42" cy="49" r="1" fill="#FFFFFF"/>
    <circle cx="60" cy="49" r="1" fill="#FFFFFF"/>
    <path d="M37 48 L39 49" stroke="#2A362B" stroke-width="1.3" stroke-linecap="round"/>
    <path d="M63 48 L61 49" stroke="#2A362B" stroke-width="1.3" stroke-linecap="round"/>
    <path d="M37 44 Q41 42 44 44" fill="none" stroke="${hairObj.hex}" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M56 44 Q59 42 63 44" fill="none" stroke="${hairObj.hex}" stroke-width="1.4" stroke-linecap="round"/>
  ` : `
    <circle cx="41" cy="50" r="2.9" fill="#2A362B"/>
    <circle cx="59" cy="50" r="2.9" fill="#2A362B"/>
    <circle cx="41.8" cy="49.2" r="0.9" fill="#FFFFFF"/>
    <circle cx="59.8" cy="49.2" r="0.9" fill="#FFFFFF"/>
    <path d="M36 44 L44 44.5" stroke="${hairObj.hex}" stroke-width="2" stroke-linecap="round"/>
    <path d="M56 44.5 L64 44" stroke="${hairObj.hex}" stroke-width="2" stroke-linecap="round"/>
  `;

  const animalMuzzleSVG = (isCat || isBunny || isDog) ? `
    <ellipse cx="50" cy="55.5" rx="2.2" ry="1.5" fill="${isDog ? '#3B2820' : '#E08A9B'}"/>
    ${isCat ? `
      <line x1="31" y1="55" x2="36" y2="56" stroke="#6E5A52" stroke-width="1" stroke-linecap="round"/>
      <line x1="69" y1="55" x2="64" y2="56" stroke="#6E5A52" stroke-width="1" stroke-linecap="round"/>
    ` : ''}
  ` : '';

  return `
    <svg viewBox="0 0 100 100" class="${sizeClass} block select-none" xmlns="http://www.w3.org/2000/svg">
      <rect width="100" height="100" fill="${cfg.bg}"/>
      <circle cx="50" cy="52" r="42" fill="#FFFFFF" opacity="0.22"/>
      ${fairyWingsSVG}
      ${backHairSVG}
      ${earsSVG}
      ${torsoSVG}
      <rect x="44" y="64" width="12" height="12" rx="5" fill="${skinObj.shadow}"/>
      <rect x="29" y="29" width="42" height="40" rx="20" fill="${cfg.skin}"/>
      <ellipse cx="36" cy="56" rx="4" ry="2.2" fill="#E88D8D" opacity="0.38"/>
      <ellipse cx="64" cy="56" rx="4" ry="2.2" fill="#E88D8D" opacity="0.38"/>
      ${eyesSVG}
      ${animalMuzzleSVG}
      <path d="M45 60 Q50 64 55 60" fill="none" stroke="#7A493E" stroke-width="1.8" stroke-linecap="round"/>
      ${frontHairSVG}
      ${crownSVG}
    </svg>
  `;
}

function buildAvatarCustomizerHTML(target, cfg) {
  const c = normalizeAvatarConfig(cfg);
  return `
    <div class="flex flex-col sm:flex-row gap-4 items-center sm:items-start">
      <div class="flex flex-col items-center shrink-0">
        <div class="w-24 h-24 rounded-[26px] overflow-hidden border-2 border-[#2F4836] shadow-md bg-white">
          ${renderAvatarSVG(c)}
        </div>
        <span class="mt-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#4C6650]">
          ${AVATAR_SPECIES.find((s) => s.id === c.species)?.label || 'Karakter'} • ${c.gender === 'female' ? 'Cewek' : 'Cowok'}
        </span>
      </div>

      <div class="flex-1 w-full space-y-3">
        <div>
          <span class="block text-[10px] font-extrabold uppercase tracking-wider text-[#687569] mb-1">Gender Karakter</span>
          <div class="inline-flex bg-[#EFE9DA] p-1 rounded-xl gap-1">
            <button type="button" onclick="updateAvatarOption('${target}', 'gender', 'female')"
              class="px-3.5 py-1 rounded-lg text-xs font-extrabold transition cursor-pointer ${
                c.gender === 'female' ? 'bg-[#2F4836] text-white shadow-2xs' : 'text-[#5C695D] hover:text-[#2F4836]'
              }">
              Cewek
            </button>
            <button type="button" onclick="updateAvatarOption('${target}', 'gender', 'male')"
              class="px-3.5 py-1 rounded-lg text-xs font-extrabold transition cursor-pointer ${
                c.gender === 'male' ? 'bg-[#2F4836] text-white shadow-2xs' : 'text-[#5C695D] hover:text-[#2F4836]'
              }">
              Cowok
            </button>
          </div>
        </div>

        <div>
          <span class="block text-[10px] font-extrabold uppercase tracking-wider text-[#687569] mb-1">Ras / Karakter</span>
          <div class="flex flex-wrap gap-1.5">
            ${AVATAR_SPECIES.map((sp) => `
              <button type="button" onclick="updateAvatarOption('${target}', 'species', '${sp.id}')"
                class="px-2.5 py-1 rounded-xl text-[11px] font-bold border transition cursor-pointer ${
                  c.species === sp.id
                    ? 'bg-[#2F4836] text-[#FAF7F0] border-[#2F4836]'
                    : 'bg-white text-[#3E4D3F] border-[#DCD4C0] hover:border-[#7B9681]'
                }">
                ${sp.label}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-0.5">
          <div>
            <span class="block text-[10px] font-extrabold uppercase tracking-wider text-[#687569] mb-1">Warna Kulit</span>
            <div class="flex items-center gap-1.5 flex-wrap">
              ${SKIN_TONES.map((sk) => `
                <button type="button" onclick="updateAvatarOption('${target}', 'skin', '${sk.hex}')"
                  title="${sk.label}"
                  class="w-6 h-6 rounded-full border-2 transition cursor-pointer ${
                    c.skin === sk.hex ? 'border-[#2F4836] scale-115 ring-2 ring-[#2F4836]/25' : 'border-white shadow-xs'
                  }"
                  style="background-color: ${sk.hex};">
                </button>
              `).join('')}
            </div>
          </div>

          <div>
            <span class="block text-[10px] font-extrabold uppercase tracking-wider text-[#687569] mb-1">Warna Rambut</span>
            <div class="flex items-center gap-1.5 flex-wrap">
              ${HAIR_COLORS.map((hr) => `
                <button type="button" onclick="updateAvatarOption('${target}', 'hair', '${hr.hex}')"
                  title="${hr.label}"
                  class="w-6 h-6 rounded-full border-2 transition cursor-pointer ${
                    c.hair === hr.hex ? 'border-[#2F4836] scale-115 ring-2 ring-[#2F4836]/25' : 'border-white shadow-xs'
                  }"
                  style="background-color: ${hr.hex};">
                </button>
              `).join('')}
            </div>
          </div>
        </div>

        <div>
          <span class="block text-[10px] font-extrabold uppercase tracking-wider text-[#687569] mb-1">Latar Belakang</span>
          <div class="flex items-center gap-1.5 flex-wrap">
            ${AVATAR_BG_COLORS.map((bg) => `
              <button type="button" onclick="updateAvatarOption('${target}', 'bg', '${bg.hex}')"
                title="${bg.label}"
                class="w-6 h-6 rounded-lg border-2 transition cursor-pointer ${
                  c.bg === bg.hex ? 'border-[#2F4836] scale-110' : 'border-white shadow-xs'
                }"
                style="background-color: ${bg.hex};">
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

function updateAvatarOption(target, key, value) {
  if (target === 'register') {
    appState.registerAvatar = { ...normalizeAvatarConfig(appState.registerAvatar), [key]: value };
    renderAuthAvatarPicker();
  } else {
    appState.editAvatar = { ...normalizeAvatarConfig(appState.editAvatar), [key]: value };
    renderProfileAvatarGrid();
    const idCardAvatar = document.getElementById('id-card-avatar');
    if (idCardAvatar) idCardAvatar.innerHTML = renderAvatarSVG(appState.editAvatar);
  }
}

function getAllCourseList() {
  const totalSks = appState.courses.reduce((sum, c) => sum + Number(c.sks || 0), 0);
  return [
    {
      id: 'all',
      name: 'Semua Matkul',
      short: 'Semua',
      code: 'ALL',
      sks: totalSks,
      icon: 'ALL',
      bg: '#E6ECE0',
      color: '#2F4836',
      coverGradient: 'linear-gradient(155deg, #3E5E47 0%, #2F4836 100%)',
      ribbonColor: '#E8A856',
      lecturer: 'Seluruh Dosen Aktif',
      schedule: 'Senin - Jumat',
      description: 'Kumpulan seluruh mata kuliah aktif pada semester berjalan.'
    },
    ...appState.courses
  ];
}

function findCourseById(courseId) {
  const found = appState.courses.find((c) => c.id === courseId);
  if (found) return found;
  if (appState.courses.length > 0) return appState.courses[0];
  return {
    id: courseId || 'general',
    name: 'Mata Kuliah Umum',
    short: 'Umum',
    code: 'GEN',
    sks: 2,
    icon: 'MK',
    bg: '#EFE9DA',
    color: '#2F4836',
    coverGradient: 'linear-gradient(155deg, #3E5E47 0%, #2F4836 100%)',
    ribbonColor: '#E8A856',
    lecturer: 'Dosen Pengampu',
    schedule: 'Jadwal Fleksibel',
    description: 'Tambahkan mata kuliah di menu Rak Buku Mata Kuliah.'
  };
}

function formatIndoDate(dateStr) {
  if (!dateStr) return '-';
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const [y, m, d] = dateStr.split('-');
  return `${parseInt(d, 10)} ${months[parseInt(m, 10) - 1]} ${y}`;
}

function updateCurrentDateDisplay() {
  const el = document.getElementById('current-date-display');
  if (!el) return;
  const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const months = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];
  const now = new Date();
  el.textContent = `${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
}

function getDaysDiff(dueDateStr) {
  const todayStr = window.StudeeService.getTodayStr();
  const today = new Date(todayStr + 'T00:00:00');
  const due = new Date(dueDateStr + 'T00:00:00');
  return Math.round((due - today) / (1000 * 60 * 60 * 24));
}

function getDeadlineBadge(task) {
  if (task.completed) {
    return { text: 'Selesai', cls: 'bg-[#E3EDE0] text-[#2F4836] border-[#C5D8C1]' };
  }
  const autoUrgent = !appState.user || !appState.user.preferences || appState.user.preferences.autoUrgent !== false;
  const diff = getDaysDiff(task.dueDate);
  if (diff < 0) return { text: `Terlambat ${Math.abs(diff)} hari`, cls: 'bg-[#FCE8E6] text-[#C94A4A] border-[#F4C7C3]' };
  if (diff === 0) return { text: 'Hari Ini!', cls: 'bg-[#FCE8E6] text-[#C94A4A] border-[#F4C7C3]' };
  if (diff <= 3 && autoUrgent) return { text: `H-${diff} • Mendesak`, cls: 'bg-[#FDF0E6] text-[#C86D3B] border-[#F4D5BC]' };
  return { text: `H-${diff} lagi`, cls: 'bg-[#F3EDE0] text-[#5C695D] border-[#E0D7C3]' };
}

function renderSyncIndicators() {
  const isCloud = appState.mode === 'firebase';
  const indicator = document.getElementById('api-status-indicator');
  if (indicator) {
    indicator.innerHTML = isCloud
      ? `<span class="w-2 h-2 rounded-full bg-emerald-600 inline-block"></span> Firebase Cloud Synced`
      : `<span class="w-2 h-2 rounded-full bg-amber-500 inline-block"></span> Local Mode (Demo)`;
    indicator.title = isCloud
      ? 'Terhubung real-time ke Firebase Auth & Cloud Firestore'
      : 'Data tersimpan di localStorage browser. Isi firebase-config.js untuk sync ke Firebase Cloud.';
  }

  const authSyncLabel = document.getElementById('auth-sync-label');
  if (authSyncLabel) {
    authSyncLabel.textContent = isCloud
      ? 'Multi-Account Auth • Firebase Cloud'
      : 'Multi-Account Auth • Local Storage';
  }

  const profileSub = document.getElementById('profile-sync-subtitle');
  if (profileSub) {
    profileSub.textContent = isCloud
      ? 'Cloud Firestore • Perbarui data diri & kustomisasi karakter'
      : 'Local Storage • Perbarui data diri & kustomisasi karakter';
  }

  const pwdSub = document.getElementById('password-sync-subtitle');
  if (pwdSub) {
    pwdSub.textContent = isCloud
      ? 'Firebase Auth • Jaga keamanan akun akademikmu'
      : 'Local Storage • Jaga keamanan akun akademikmu';
  }
}

function showSyncModeTip() {
  if (appState.mode === 'firebase') {
    showToast('SYNC', 'Terhubung ke Firebase Auth & Cloud Firestore secara real-time.');
  } else {
    showToast('SYNC', 'Mode Lokal aktif (localStorage). Lengkapi firebase-config.js untuk mengaktifkan Firebase Cloud.');
  }
}

function renderAuthAvatarPicker() {
  const container = document.getElementById('auth-avatar-picker');
  if (container) container.innerHTML = buildAvatarCustomizerHTML('register', appState.registerAvatar);
}

function showAuthAlert(message, isError = true) {
  const box = document.getElementById('auth-alert');
  if (!box) return;
  box.textContent = message;
  box.classList.remove('hidden', 'bg-[#FCE8E6]', 'text-[#C94A4A]', 'border-[#F3C5C0]', 'bg-[#E3EDE0]', 'text-[#2F4836]', 'border-[#C2D8BE]');
  if (isError) {
    box.classList.add('bg-[#FCE8E6]', 'text-[#C94A4A]', 'border-[#F3C5C0]');
  } else {
    box.classList.add('bg-[#E3EDE0]', 'text-[#2F4836]', 'border-[#C2D8BE]');
  }
}

function hideAuthAlert() {
  const box = document.getElementById('auth-alert');
  if (box) box.classList.add('hidden');
}

function switchAuthMode(mode) {
  appState.authMode = mode;
  hideAuthAlert();

  const tabs = {
    login: document.getElementById('tab-login'),
    register: document.getElementById('tab-register'),
    forgot: document.getElementById('tab-forgot')
  };

  Object.entries(tabs).forEach(([key, el]) => {
    if (!el) return;
    el.className = key === mode
      ? 'px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-[#2F4836] text-[#FAF7F0] shadow-sm transition'
      : 'px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-[#5C695D] hover:text-[#2F4836] transition';
  });

  const heading = document.getElementById('auth-heading');
  const sub = document.getElementById('auth-sub');
  const btn = document.getElementById('auth-submit-btn');
  const regAvatar = document.getElementById('register-avatar-group');
  const regName = document.getElementById('register-name-group');
  const regMajor = document.getElementById('register-major-group');
  const pwdGroup = document.getElementById('password-field-group');
  const pwdInput = document.getElementById('auth-password');
  const confirmPwd = document.getElementById('confirm-password-group');
  const pwdLabel = document.getElementById('auth-password-label');
  const rememberRow = document.getElementById('remember-row');

  if (mode === 'login') {
    heading.textContent = 'Selamat Datang Kembali!';
    sub.textContent = 'Masuk menggunakan akun mahasiswa untuk mengakses dashboard tugasmu.';
    btn.innerHTML = '<span>Masuk ke Dashboard Studee</span><span>→</span>';
    pwdLabel.textContent = 'Kata Sandi';
    pwdGroup.classList.remove('hidden');
    pwdInput.required = true;
    regAvatar.classList.add('hidden');
    regName.classList.add('hidden');
    regMajor.classList.add('hidden');
    confirmPwd.classList.add('hidden');
    rememberRow.classList.remove('hidden');
  } else if (mode === 'register') {
    renderAuthAvatarPicker();
    heading.textContent = 'Buat Akun Mahasiswa Baru';
    sub.textContent = 'Daftarkan identitas akademikmu untuk mulai mengelola tugas dan deadline kuliah.';
    btn.innerHTML = '<span>Daftar & Masuk ke Studee</span><span>→</span>';
    pwdLabel.textContent = 'Buat Kata Sandi';
    pwdGroup.classList.remove('hidden');
    pwdInput.required = true;
    regAvatar.classList.remove('hidden');
    regName.classList.remove('hidden');
    regMajor.classList.remove('hidden');
    confirmPwd.classList.add('hidden');
    rememberRow.classList.add('hidden');
    document.getElementById('auth-email').value = '';
    document.getElementById('auth-password').value = '';
  } else if (mode === 'forgot') {
    heading.textContent = 'Atur Ulang Kata Sandi';
    regAvatar.classList.add('hidden');
    regName.classList.add('hidden');
    regMajor.classList.add('hidden');
    rememberRow.classList.add('hidden');
    document.getElementById('auth-password').value = '';
    document.getElementById('auth-confirm-password').value = '';

    if (appState.mode === 'firebase') {
      sub.textContent = 'Masukkan email terdaftar untuk menerima tautan reset kata sandi via Firebase Auth.';
      btn.innerHTML = '<span>Kirim Email Reset Sandi</span><span>→</span>';
      pwdGroup.classList.add('hidden');
      pwdInput.required = false;
      confirmPwd.classList.add('hidden');
    } else {
      sub.textContent = 'Masukkan email kampus terdaftar beserta kata sandi barumu.';
      btn.innerHTML = '<span>Simpan Kata Sandi Baru</span><span>✓</span>';
      pwdLabel.textContent = 'Kata Sandi Baru';
      pwdGroup.classList.remove('hidden');
      pwdInput.required = true;
      confirmPwd.classList.remove('hidden');
    }
  }
}

async function handleAuthSubmit(e) {
  e.preventDefault();
  hideAuthAlert();

  const email = document.getElementById('auth-email').value.trim().toLowerCase();
  const password = document.getElementById('auth-password').value;
  const submitBtn = document.getElementById('auth-submit-btn');
  const modeBefore = appState.authMode;
  const origHtml = submitBtn ? submitBtn.innerHTML : '';
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>Memproses...</span>';
  }

  try {
    const rememberEl = document.getElementById('auth-remember');
    const remember = rememberEl ? !!rememberEl.checked : true;
    if (appState.authMode === 'login') {
      const user = await window.StudeeService.signIn(email, password, remember);
      if (user) showToast('POST', `Selamat datang kembali, ${user.name}!`);
    } else if (appState.authMode === 'register') {
      const name = document.getElementById('auth-name').value.trim();
      const nim = document.getElementById('auth-nim').value.trim();
      const university = document.getElementById('auth-university').value.trim() || 'BINUS University Medan';
      const majorInput = document.getElementById('auth-major').value.trim() || 'Sistem Informasi';

      const user = await window.StudeeService.register({
        name,
        nim,
        university,
        major: majorInput,
        email,
        password,
        avatar: normalizeAvatarConfig(appState.registerAvatar),
        remember: true
      });
      if (user) showToast('POST', `Akun mahasiswa ${user.name} berhasil didaftarkan!`);
    } else if (appState.authMode === 'forgot') {
      if (appState.mode !== 'firebase') {
        const confirmPwd = document.getElementById('auth-confirm-password').value;
        if (password !== confirmPwd) {
          throw new Error('Konfirmasi kata sandi baru tidak sama.');
        }
      }
      const res = await window.StudeeService.resetPassword(email, password);
      if (res.mode === 'email_sent') {
        switchAuthMode('login');
        document.getElementById('auth-email').value = res.email;
        showAuthAlert(`Tautan reset kata sandi telah dikirim ke ${res.email}. Periksa kotak masuk atau spam.`, false);
      } else {
        switchAuthMode('login');
        document.getElementById('auth-email').value = res.email;
        document.getElementById('auth-password').value = password;
        showAuthAlert('Kata sandi berhasil diperbarui! Silakan masuk dengan sandi barumu.', false);
      }
    }
  } catch (err) {
    showAuthAlert(err.message);
    showToast('ERROR', err.message);
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      if (appState.authMode === modeBefore) {
        submitBtn.innerHTML = origHtml;
      }
    }
  }
}

async function quickDemoLogin() {
  hideAuthAlert();
  try {
    const demo = await window.StudeeService.quickDemoLogin();
    if (demo) showToast('GET', `Masuk sebagai akun demo ${demo.name}`);
  } catch (err) {
    showAuthAlert(err.message);
    showToast('ERROR', err.message);
  }
}

async function handleLogout() {
  try {
    await window.StudeeService.signOut();
    appState.selectedCourse = 'all';
    appState.selectedDateFilter = null;
    appState.searchQuery = '';
    showToast('POST', 'Sesi akun telah keluar (Logout).');
  } catch (err) {
    showToast('ERROR', err.message);
  }
}

function enterApp() {
  document.getElementById('auth-view').classList.add('hidden');
  document.getElementById('app-view').classList.remove('hidden');
  updateCurrentDateDisplay();
  renderSyncIndicators();
  syncUserUI();
  setActiveNav(appState.activeNav || 'dashboard');
  renderAll();
}

function syncUserUI() {
  if (!appState.user) return;
  const u = appState.user;
  const avatarSVG = renderAvatarSVG(u.avatar);

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  const setAvatarHTML = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.classList.add('overflow-hidden');
      el.innerHTML = avatarSVG;
    }
  };

  setAvatarHTML('mobile-header-avatar');
  setAvatarHTML('sidebar-user-avatar');
  setAvatarHTML('profile-chip-avatar');
  setText('sidebar-user-name', u.name);
  setText('sidebar-user-nim', `NIM: ${u.nim}`);
  setText('header-campus-badge', u.university || 'BINUS University Medan');
  setText('user-greeting-name', u.name);
  setText('profile-chip-name', u.name);
  setText('profile-chip-major', `${u.major || 'Sistem Informasi'} • ${u.semester || 'Sem. 5'}`);
}

function toggleMobileSidebar() {
  document.getElementById('sidebar').classList.toggle('-translate-x-full');
  document.getElementById('sidebar-backdrop').classList.toggle('hidden');
}

function setActiveNav(navKey) {
  appState.activeNav = navKey;

  document.querySelectorAll('.nav-btn').forEach((btn) => {
    const isMatch = btn.getAttribute('data-nav') === navKey;
    btn.className = isMatch
      ? 'nav-btn w-full flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-bold bg-[#FAF7F0] text-[#2F4836] shadow-sm transition'
      : 'nav-btn w-full flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-semibold text-[#D6E2D7] hover:bg-[#3E5E47] transition';
  });

  const workspaceView = document.getElementById('workspace-main-view');
  const accountView = document.getElementById('account-view');
  const coursesView = document.getElementById('courses-view');
  const bentoRow = document.getElementById('bento-overview-row');

  workspaceView.classList.add('hidden');
  accountView.classList.add('hidden');
  coursesView.classList.add('hidden');

  if (navKey === 'account') {
    accountView.classList.remove('hidden');
    renderAccountPage();
  } else if (navKey === 'courses') {
    coursesView.classList.remove('hidden');
    renderCourseBookshelf();
  } else {
    workspaceView.classList.remove('hidden');
    const summaryCard = document.getElementById('overview-summary-card');
    const calendarCard = document.getElementById('calendar-card');
    const calCaption = document.getElementById('calendar-view-caption');
    if (bentoRow) {
      if (navKey === 'tasks') bentoRow.classList.add('hidden');
      else bentoRow.classList.remove('hidden');
    }
    if (summaryCard && calendarCard) {
      if (navKey === 'calendar') {
        summaryCard.classList.add('hidden');
        calendarCard.classList.remove('md:col-span-5');
        calendarCard.classList.add('md:col-span-12');
        if (calCaption) calCaption.classList.remove('hidden');
      } else {
        summaryCard.classList.remove('hidden');
        calendarCard.classList.remove('md:col-span-12');
        calendarCard.classList.add('md:col-span-5');
        if (calCaption) calCaption.classList.add('hidden');
      }
    }
    renderAll();
    if (navKey === 'calendar') {
      const calEl = document.getElementById('calendar-month-title');
      if (calEl) calEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  if (sidebar && !sidebar.classList.contains('-translate-x-full') && window.innerWidth < 1024) {
    sidebar.classList.add('-translate-x-full');
    backdrop.classList.add('hidden');
  }
}

function renderCourseStrip() {
  const strip = document.getElementById('course-icon-strip');
  if (!strip) return;

  const sortedTasks = [...appState.tasks].sort((a, b) =>
    `${a.dueDate}T${a.dueTime}`.localeCompare(`${b.dueDate}T${b.dueTime}`)
  );

  const allActive = appState.selectedCourse === 'all' && !appState.openedBookTaskId;

  const allBookHtml = `
    <button type="button" onclick="selectCourseFilter('all')"
      class="group flex flex-col items-center shrink-0 cursor-pointer focus:outline-none">
      <div class="w-24 h-28 rounded-r-2xl rounded-l-md p-2.5 flex flex-col justify-between text-left relative transition-all duration-300 shadow-md group-hover:-translate-y-1.5 ${
        allActive ? 'ring-2 ring-offset-2 ring-[#2F4836]' : ''
      }" style="background: linear-gradient(155deg, #3E5E47 0%, #24382A 100%);">
        <div class="absolute inset-y-0 left-0 w-2.5 rounded-l-md bg-black/20 border-r border-white/10"></div>
        <div class="pl-1.5 flex items-center justify-between">
          <span class="text-[9px] font-extrabold tracking-wider text-white/80">ALL</span>
          <span class="px-1.5 py-0.2 rounded-full bg-white/20 text-[9px] font-extrabold text-white">${sortedTasks.length}</span>
        </div>
        <p class="pl-1.5 font-display text-[11px] font-bold leading-tight text-[#FFFDF8] line-clamp-2">
          Semua Tugas Kuliah
        </p>
        <div class="pl-1.5 text-[9px] font-bold text-[#D6E2D7]">Filter Semua</div>
      </div>
      <div class="w-[92px] h-2.5 bg-[#FAF7F0] border border-[#D8CEB8] rounded-b-lg shadow-2xs relative">
        <span class="absolute right-2.5 -bottom-1.5 w-2.5 h-3.5 bg-[#E8A856] rounded-b-xs"></span>
      </div>
      <span class="mt-2 text-[10px] font-extrabold ${allActive ? 'text-[#2F4836]' : 'text-[#5E6C5F]'}">Semua</span>
    </button>
  `;

  const taskBooksHtml = sortedTasks.map((task) => {
    const course = findCourseById(task.courseId);
    const isOpened = appState.openedBookTaskId === task.id;
    return `
      <button type="button" onclick="openTaskBook('${escapeHtml(task.id)}')"
        class="group flex flex-col items-center shrink-0 cursor-pointer focus:outline-none text-left">
        <div class="w-24 h-28 rounded-r-2xl rounded-l-md p-2.5 flex flex-col justify-between relative transition-all duration-300 shadow-md group-hover:-translate-y-1.5 group-hover:-rotate-2 ${
          isOpened ? 'ring-2 ring-offset-2 ring-[#2F4836]' : ''
        } ${task.completed ? 'opacity-75' : ''}"
          style="background: ${course.coverGradient};">
          <div class="absolute inset-y-0 left-0 w-2.5 rounded-l-md bg-black/20 border-r border-white/15"></div>
          <div class="pl-1.5 flex items-center justify-between gap-1">
            <span class="text-[9px] font-extrabold tracking-wider text-white/85">${escapeHtml(course.icon)}</span>
            <span class="text-[9px] font-extrabold px-1.5 rounded-full bg-white/20 text-white">
              ${task.completed ? '✓' : escapeHtml(formatIndoDate(task.dueDate).slice(0, 6))}
            </span>
          </div>
          <p class="pl-1.5 font-display text-[10.5px] font-bold leading-snug text-[#FFFDF8] line-clamp-3 ${
            task.completed ? 'line-through opacity-85' : ''
          }">
            ${escapeHtml(task.title)}
          </p>
          <div class="pl-1.5 flex items-center justify-between text-[8.5px] font-bold text-white/85">
            <span class="truncate max-w-[54px]">${escapeHtml(course.short)}</span>
            <span class="group-hover:translate-x-0.5 transition">Buka›</span>
          </div>
        </div>
        <div class="w-[92px] h-2.5 bg-[#FAF7F0] border border-[#D8CEB8] rounded-b-lg shadow-2xs relative">
          <span class="absolute right-2.5 -bottom-1.5 w-2.5 h-3.5 rounded-b-xs transition-transform group-hover:translate-y-0.5"
            style="background-color: ${course.ribbonColor};"></span>
        </div>
        <span class="mt-2 text-[10px] font-bold text-[#4C5C4E] max-w-[94px] truncate">${escapeHtml(course.short)}</span>
      </button>
    `;
  }).join('');

  strip.innerHTML = allBookHtml + taskBooksHtml;
}

function openTaskBook(taskId) {
  const task = appState.tasks.find((t) => t.id === taskId);
  if (!task) return;
  const course = findCourseById(task.courseId);

  appState.openedBookTaskId = taskId;
  appState.openedBookCourseId = null;
  renderCourseStrip();

  document.getElementById('book-modal-code').textContent = `${course.code} • ${course.short}`;
  document.getElementById('book-modal-icon').textContent = course.icon;
  document.getElementById('book-modal-title').textContent = task.title;
  document.getElementById('book-modal-lecturer').textContent = course.lecturer;
  document.getElementById('book-modal-schedule').textContent = `${formatIndoDate(task.dueDate)} • ${task.dueTime} WIB`;
  document.getElementById('book-modal-desc').textContent = task.description || 'Tidak ada catatan tambahan pada tugas ini.';

  const actionsEl = document.getElementById('book-modal-course-actions');
  if (actionsEl) actionsEl.classList.add('hidden');

  const emblemBox = document.getElementById('book-modal-emblem-box');
  const coverFrame = document.getElementById('open-book-cover-frame');
  if (emblemBox) emblemBox.style.background = course.coverGradient;
  if (coverFrame) coverFrame.style.background = course.coverGradient;

  const addBtn = document.getElementById('book-modal-add-task-btn');
  if (addBtn) {
    addBtn.textContent = 'Edit Tugas Ini';
    addBtn.onclick = () => {
      closeOpenBookModal();
      openTaskModal(task.id);
    };
  }

  renderOpenTaskBookPage(task, course);

  const modal = document.getElementById('open-book-modal');
  const container = document.getElementById('open-book-container');
  container.classList.remove('animate-book-open');
  void container.offsetWidth;
  container.classList.add('animate-book-open');

  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function renderOpenTaskBookPage(task, course) {
  const badge = getDeadlineBadge(task);
  const pct = task.completed ? 100 : 35;

  document.getElementById('book-modal-progress-text').textContent = task.completed ? '100% Selesai ✓' : 'Dalam Pengerjaan';
  document.getElementById('book-modal-progress-bar').style.width = `${pct}%`;

  document.getElementById('book-modal-tasks-list').innerHTML = `
    <div class="p-4 rounded-2xl bg-white/90 border border-[#E2DAC7] space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="px-2.5 py-1 rounded-full text-[11px] font-extrabold border ${badge.cls}">
          ${escapeHtml(badge.text)}
        </span>
        <span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#F3EDE0] text-[#2A362B]">
          Prioritas: ${escapeHtml(task.priority)}
        </span>
      </div>

      <div>
        <p class="text-[10px] font-extrabold uppercase tracking-wider text-[#7D8A7E]">Mata Kuliah</p>
        <p class="text-xs font-extrabold text-[#2A362B] mt-0.5">${escapeHtml(course.code)} • ${escapeHtml(course.name)}</p>
      </div>

      <div>
        <p class="text-[10px] font-extrabold uppercase tracking-wider text-[#7D8A7E]">Instruksi & Catatan Tugas</p>
        <p class="text-xs text-[#4A594B] leading-relaxed mt-1 bg-[#FAF7F0] p-3 rounded-xl border border-[#EAE2D0]">
          ${escapeHtml(task.description || 'Belum ada deskripsi rinci untuk tugas ini.')}
        </p>
      </div>

      <div class="pt-2 flex flex-wrap items-center gap-2">
        <button type="button" onclick="toggleTaskComplete('${escapeHtml(task.id)}')"
          class="flex-1 py-2.5 px-3 rounded-xl text-xs font-extrabold transition cursor-pointer ${
            task.completed
              ? 'bg-[#EFE9DA] text-[#4E5C4F] hover:bg-[#E2DAC7]'
              : 'bg-[#2F4836] text-[#FAF7F0] hover:bg-[#233729]'
          }">
          ${task.completed ? 'Batalkan Status Selesai' : '✓ Tandai Tugas Selesai'}
        </button>
        <button type="button" onclick="closeOpenBookModal(); openDeleteModal('${escapeHtml(task.id)}')"
          class="py-2.5 px-3 rounded-xl bg-[#FCE8E6] hover:bg-[#F7D2CE] text-[#C94A4A] text-xs font-bold transition cursor-pointer">
          Hapus
        </button>
      </div>
    </div>
  `;
}

function selectCourseFilter(courseId) {
  appState.selectedCourse = courseId;
  if (courseId === 'all') {
    appState.selectedDateFilter = null;
    appState.searchQuery = '';
    const searchEl = document.getElementById('global-search-input');
    if (searchEl) searchEl.value = '';
  }
  if (appState.activeNav === 'account' || appState.activeNav === 'courses') {
    setActiveNav('dashboard');
  } else {
    renderCourseStrip();
    renderCalendar();
    renderTaskList();
  }
}

function setStatusFilter(status) {
  appState.statusFilter = status;
  document.querySelectorAll('.status-pill').forEach((pill) => {
    const isMatch = pill.getAttribute('data-filter') === status;
    pill.className = isMatch
      ? 'status-pill px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#2F4836] text-[#FAF7F0] transition'
      : 'status-pill px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#EFE9DA] text-[#536154] hover:bg-[#E4DCC9] transition';
  });
  renderTaskList();
}

function setSortOrder(order) {
  appState.sortOrder = order;
  renderTaskList();
}

function handleSearch(query) {
  appState.searchQuery = query.trim().toLowerCase();
  if (appState.activeNav === 'account' || appState.activeNav === 'courses') {
    setActiveNav('dashboard');
  } else {
    renderTaskList();
  }
}

function selectDateFilter(dateStr) {
  appState.selectedDateFilter = appState.selectedDateFilter === dateStr ? null : dateStr;
  renderCalendar();
  renderTaskList();
}

function clearDateFilter() {
  appState.selectedDateFilter = null;
  renderCalendar();
  renderTaskList();
}

function renderAccountPage() {
  if (!appState.user) return;
  const u = appState.user;

  const total = appState.tasks.length;
  const completed = appState.tasks.filter((t) => t.completed).length;
  const pct = total === 0 ? 0 : Math.round((completed / total) * 100);
  const level = Math.floor(completed / 2) + 1;

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  const idCardAvatar = document.getElementById('id-card-avatar');
  if (idCardAvatar) idCardAvatar.innerHTML = renderAvatarSVG(u.avatar);
  setText('id-card-level-badge', `Cozy Scholar • Lv. ${level}`);
  setText('id-card-name', u.name);
  setText('id-card-email', u.email);
  setText('id-card-bio', u.bio || 'Fokus menyelesaikan tugas tepat waktu.');
  setText('id-card-nim', u.nim);
  setText('id-card-university', u.university || 'BINUS University Medan');
  setText('id-card-major', u.major || 'Sistem Informasi');
  setText('id-card-semester', u.semester || 'Semester 5');
  setText('id-card-task-ratio', `${completed} / ${total} Tugas`);

  const bar = document.getElementById('id-card-progress-bar');
  if (bar) bar.style.width = `${pct}%`;

  document.getElementById('edit-profile-name').value = u.name || '';
  document.getElementById('edit-profile-nim').value = u.nim || '';
  document.getElementById('edit-profile-university').value = u.university || '';
  document.getElementById('edit-profile-major').value = u.major || '';
  document.getElementById('edit-profile-semester').value = u.semester || 'Semester 5';
  const emailEl = document.getElementById('edit-profile-email');
  if (emailEl) {
    emailEl.value = u.email || '';
    emailEl.readOnly = appState.mode === 'firebase';
    emailEl.classList.toggle('opacity-70', appState.mode === 'firebase');
    emailEl.title = appState.mode === 'firebase' ? 'Email akun mengikuti kredensial login Firebase' : '';
  }
  document.getElementById('edit-profile-bio').value = u.bio || '';

  const prefs = u.preferences || { autoUrgent: true, weeklyTarget: 5 };
  const autoUrgentEl = document.getElementById('pref-auto-urgent');
  const targetEl = document.getElementById('pref-weekly-target');
  if (autoUrgentEl) autoUrgentEl.checked = !!prefs.autoUrgent;
  if (targetEl) targetEl.value = String(prefs.weeklyTarget || 5);

  appState.editAvatar = normalizeAvatarConfig(u.avatar);
  renderProfileAvatarGrid();
}

function renderProfileAvatarGrid() {
  const grid = document.getElementById('profile-avatar-grid');
  if (grid) grid.innerHTML = buildAvatarCustomizerHTML('profile', appState.editAvatar);
}

async function handleUpdateProfile(e) {
  e.preventDefault();
  if (!appState.user) return;

  const updates = {
    avatar: normalizeAvatarConfig(appState.editAvatar),
    name: document.getElementById('edit-profile-name').value.trim(),
    nim: document.getElementById('edit-profile-nim').value.trim(),
    university: document.getElementById('edit-profile-university').value.trim(),
    major: document.getElementById('edit-profile-major').value.trim(),
    semester: document.getElementById('edit-profile-semester').value,
    email: document.getElementById('edit-profile-email').value.trim(),
    bio: document.getElementById('edit-profile-bio').value.trim()
  };

  try {
    await window.StudeeService.updateProfile(appState.user.uid, updates);
    showToast('PUT', 'Profil mahasiswa berhasil diperbarui!');
  } catch (err) {
    showToast('ERROR', err.message);
  }
}

async function handleChangePassword(e) {
  e.preventDefault();
  if (!appState.user) return;

  const currentPwd = document.getElementById('pwd-current').value;
  const newPwd = document.getElementById('pwd-new').value;
  const confirmPwd = document.getElementById('pwd-confirm').value;

  if (newPwd !== confirmPwd) {
    showToast('ERROR', 'Konfirmasi kata sandi baru tidak cocok.');
    return;
  }

  try {
    await window.StudeeService.changePassword(appState.user.uid, currentPwd, newPwd);
    e.target.reset();
    showToast('PUT', 'Kata sandi akun berhasil diperbarui!');
  } catch (err) {
    showToast('ERROR', err.message);
  }
}

async function savePreferences() {
  if (!appState.user) return;
  const preferences = {
    autoUrgent: document.getElementById('pref-auto-urgent').checked,
    weeklyTarget: parseInt(document.getElementById('pref-weekly-target').value, 10) || 5
  };
  try {
    appState.user.preferences = preferences;
    await window.StudeeService.updatePreferences(appState.user.uid, preferences);
    renderOverviewStats();
    renderTaskList();
    renderUrgentDeadlines();
    showToast('PUT', 'Preferensi belajar mahasiswa disimpan.');
  } catch (err) {
    showToast('ERROR', err.message);
  }
}

function openDeleteAccountModal() {
  if (!appState.user) return;
  document.getElementById('delete-account-email').textContent = appState.user.email;
  const pwdGroup = document.getElementById('delete-account-pwd-group');
  const pwdInput = document.getElementById('delete-account-password');
  if (pwdInput) pwdInput.value = '';
  if (pwdGroup) {
    if (appState.mode === 'firebase') pwdGroup.classList.remove('hidden');
    else pwdGroup.classList.add('hidden');
  }
  const modal = document.getElementById('delete-account-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeDeleteAccountModal() {
  const modal = document.getElementById('delete-account-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

async function confirmDeleteAccount() {
  if (!appState.user) return;
  const emailToRemove = appState.user.email;
  const pwdInput = document.getElementById('delete-account-password');
  const currentPwd = pwdInput ? pwdInput.value : '';
  if (appState.mode === 'firebase' && !currentPwd) {
    showToast('ERROR', 'Masukkan kata sandi akun untuk konfirmasi penghapusan.');
    return;
  }
  try {
    await window.StudeeService.deleteAccount(appState.user.uid, currentPwd);
    closeDeleteAccountModal();
    showToast('DELETE', `Akun ${emailToRemove} telah dihapus.`);
  } catch (err) {
    showToast('ERROR', err.message);
  }
}

function renderCourseBookshelf() {
  const grid = document.getElementById('course-bookshelf-grid');
  const highlights = document.getElementById('bookshelf-quick-highlights');
  const countEl = document.getElementById('bookshelf-course-count');
  const semTitleEl = document.getElementById('bookshelf-semester-title');
  if (!grid) return;

  const books = appState.courses;
  if (countEl) countEl.textContent = `${books.length} Mata Kuliah Aktif`;
  if (semTitleEl && appState.user) {
    semTitleEl.textContent = `Koleksi Buku ${appState.user.semester || 'Semester 5'}`;
  }

  if (books.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full py-12 px-6 text-center bg-[#F4EFE3] rounded-2xl border border-dashed border-[#D6CEB8]">
        <h4 class="font-display text-lg font-bold text-[#2A362B]">Rak Buku Masih Kosong</h4>
        <p class="text-xs text-[#687569] mt-1 mb-4">Tambahkan mata kuliah pertamamu untuk menyusun buku dan daftar tugasnya.</p>
        <button type="button" onclick="openCourseModal()" class="px-5 py-2.5 rounded-2xl bg-[#2F4836] text-[#FAF7F0] text-xs font-bold shadow-sm hover:bg-[#233729] transition cursor-pointer">
          + Tambah Matkul
        </button>
      </div>
    `;
  } else {
    grid.innerHTML = books.map((book) => {
      const bookTasks = appState.tasks.filter((t) => t.courseId === book.id);
      const doneCount = bookTasks.filter((t) => t.completed).length;
      const pendingCount = bookTasks.length - doneCount;

      return `
        <div onclick="openCourseBook('${escapeHtml(book.id)}')" class="course-book-card group flex flex-col">
          <div class="course-book-volume p-5 h-60 flex flex-col justify-between text-white relative overflow-hidden"
               style="background: ${book.coverGradient};">
            <div class="course-book-spine"></div>
            <div class="absolute -right-2 -bottom-3 font-display text-5xl font-bold opacity-15 pointer-events-none select-none">
              ${escapeHtml(book.icon)}
            </div>

            <div class="pl-2 relative z-10">
              <div class="flex items-center justify-between gap-1 mb-2.5">
                <span class="px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-xs text-[10px] font-extrabold tracking-wider">
                  ${escapeHtml(book.code)}
                </span>
                <span class="text-[10px] font-bold text-white/85">${Number(book.sks || 0)} SKS</span>
              </div>

              <div class="w-11 h-11 rounded-2xl bg-white/20 flex items-center justify-center font-display text-xs font-extrabold tracking-wider mb-3 shadow-inner">
                ${escapeHtml(book.icon)}
              </div>

              <h4 class="font-display text-base font-bold leading-snug line-clamp-3 text-[#FFFDF8]">
                ${escapeHtml(book.name)}
              </h4>
            </div>

            <div class="pl-2 relative z-10 flex items-center justify-between pt-2 border-t border-white/15">
              <span class="text-[11px] font-bold text-white/90">
                ${pendingCount > 0 ? `${pendingCount} Tugas Aktif` : 'Semua Selesai ✓'}
              </span>
              <span class="text-[11px] font-extrabold bg-white/20 px-2 py-0.5 rounded-lg group-hover:bg-white group-hover:text-[#2A362B] transition">
                Buka →
              </span>
            </div>
          </div>

          <div class="course-book-pages-bottom">
            <div class="course-book-ribbon" style="background-color: ${book.ribbonColor};"></div>
          </div>

          <div class="mt-3.5 px-1">
            <p class="text-xs font-extrabold text-[#2A362B] truncate group-hover:text-[#2F4836]">${escapeHtml(book.short)}</p>
            <p class="text-[11px] text-[#687569] truncate">${escapeHtml(book.lecturer)}</p>
          </div>
        </div>
      `;
    }).join('');
  }

  if (highlights) {
    highlights.innerHTML = books.slice(0, 3).map((book) => {
      const count = appState.tasks.filter((t) => t.courseId === book.id && !t.completed).length;
      return `
        <button type="button" onclick="openCourseBook('${escapeHtml(book.id)}')"
          class="p-3 rounded-2xl bg-white/90 hover:bg-white border border-[#E2DAC7] flex items-center gap-3 text-left transition shadow-2xs cursor-pointer">
          <div class="w-10 h-10 rounded-xl flex items-center justify-center font-display text-xs font-extrabold shrink-0" style="background-color: ${book.bg}; color: ${book.color};">
            ${escapeHtml(book.icon)}
          </div>
          <div class="min-w-0">
            <p class="text-xs font-extrabold text-[#2A362B] truncate">${escapeHtml(book.short)}</p>
            <p class="text-[11px] text-[#687569]">${count} tugas belum selesai</p>
          </div>
        </button>
      `;
    }).join('');
  }
}

function openCourseBook(courseId) {
  const book = appState.courses.find((c) => c.id === courseId);
  if (!book || book.id === 'all') return;

  appState.openedBookCourseId = courseId;
  appState.openedBookTaskId = null;

  document.getElementById('book-modal-code').textContent = `${book.code} • ${book.sks} SKS`;
  document.getElementById('book-modal-icon').textContent = book.icon;
  document.getElementById('book-modal-title').textContent = book.name;
  document.getElementById('book-modal-lecturer').textContent = book.lecturer;
  document.getElementById('book-modal-schedule').textContent = book.schedule;
  document.getElementById('book-modal-desc').textContent = book.description;

  const actionsEl = document.getElementById('book-modal-course-actions');
  if (actionsEl) actionsEl.classList.remove('hidden');

  const emblemBox = document.getElementById('book-modal-emblem-box');
  const coverFrame = document.getElementById('open-book-cover-frame');
  if (emblemBox) emblemBox.style.background = book.coverGradient;
  if (coverFrame) coverFrame.style.background = book.coverGradient;

  const addBtn = document.getElementById('book-modal-add-task-btn');
  if (addBtn) {
    addBtn.textContent = '+ Tambah Tugas di Buku Ini';
    addBtn.onclick = () => {
      closeOpenBookModal();
      openTaskModal(null, courseId);
    };
  }

  renderOpenBookTasks();

  const modal = document.getElementById('open-book-modal');
  const container = document.getElementById('open-book-container');
  container.classList.remove('animate-book-open');
  void container.offsetWidth;
  container.classList.add('animate-book-open');

  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function renderOpenBookTasks() {
  const courseId = appState.openedBookCourseId;
  if (!courseId) return;

  const tasks = appState.tasks.filter((t) => t.courseId === courseId);
  const done = tasks.filter((t) => t.completed).length;
  const pct = tasks.length === 0 ? 0 : Math.round((done / tasks.length) * 100);

  document.getElementById('book-modal-progress-text').textContent = `${done} / ${tasks.length} Tugas Selesai`;
  document.getElementById('book-modal-progress-bar').style.width = `${pct}%`;

  const listEl = document.getElementById('book-modal-tasks-list');
  if (tasks.length === 0) {
    listEl.innerHTML = `
      <div class="p-6 rounded-2xl bg-white/80 border border-dashed border-[#D6CEB8] text-center">
        <p class="text-xs font-bold text-[#2A362B]">Halaman buku ini masih kosong</p>
        <p class="text-[11px] text-[#687569] mt-0.5">Belum ada tugas tercatat untuk mata kuliah ini.</p>
      </div>
    `;
    return;
  }

  listEl.innerHTML = tasks.map((task) => {
    const badge = getDeadlineBadge(task);
    return `
      <div class="p-3.5 rounded-2xl bg-white/90 border border-[#E2DAC7] flex items-start gap-3">
        <button type="button" onclick="toggleTaskComplete('${escapeHtml(task.id)}')"
          class="mt-0.5 w-5 h-5 rounded-lg border-2 flex items-center justify-center text-[11px] font-extrabold shrink-0 cursor-pointer ${
            task.completed ? 'bg-[#2F4836] border-[#2F4836] text-white' : 'border-[#B9C2B5] bg-[#FAF7F0]'
          }">
          ${task.completed ? '✓' : ''}
        </button>
        <div class="flex-1 min-w-0">
          <p class="text-xs font-extrabold text-[#2A362B] ${task.completed ? 'task-done-title' : ''}">${escapeHtml(task.title)}</p>
          <div class="flex flex-wrap items-center gap-2 mt-1.5">
            <span class="text-[10px] font-bold text-[#687569]">${escapeHtml(formatIndoDate(task.dueDate))} • ${escapeHtml(task.dueTime)}</span>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold border ${badge.cls}">${escapeHtml(badge.text)}</span>
          </div>
        </div>
        <button type="button" onclick="closeOpenBookModal(); openTaskModal('${escapeHtml(task.id)}')"
          class="text-xs px-2.5 py-1 rounded-lg bg-[#F3EDE0] hover:bg-[#E5DEC9] text-[#2A362B] font-bold cursor-pointer" title="Edit Tugas">
          Edit
        </button>
      </div>
    `;
  }).join('');
}

function renderCourseThemePicker() {
  const container = document.getElementById('course-theme-picker');
  if (!container) return;
  container.innerHTML = COURSE_THEMES.map((theme) => {
    const isSelected = appState.selectedCourseThemeId === theme.id;
    return `
      <button type="button" onclick="selectCourseTheme('${theme.id}')"
        class="flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-bold transition cursor-pointer ${
          isSelected ? 'border-[#2F4836] bg-[#E3EDE0] text-[#2F4836] ring-2 ring-[#2F4836]/20' : 'border-[#DCD4C0] bg-white text-[#4E5C4F] hover:border-[#7B9681]'
        }">
        <span class="w-4 h-4 rounded-full shrink-0" style="background: ${theme.coverGradient};"></span>
        <span>${theme.label}</span>
      </button>
    `;
  }).join('');
}

function selectCourseTheme(themeId) {
  appState.selectedCourseThemeId = themeId;
  renderCourseThemePicker();
}

function openCourseModal(courseId = null) {
  const modal = document.getElementById('course-modal');
  const titleEl = document.getElementById('course-modal-title');
  const subEl = document.getElementById('course-modal-subtitle');
  const iconBadge = document.getElementById('course-modal-badge');
  const saveBtn = document.getElementById('course-save-btn');
  const syncTarget = appState.mode === 'firebase' ? 'Firebase Firestore' : 'Local Storage';

  if (courseId) {
    const course = appState.courses.find((c) => c.id === courseId);
    if (!course) return;
    iconBadge.textContent = 'EDIT';
    titleEl.textContent = 'Edit Buku Mata Kuliah';
    subEl.textContent = `${syncTarget} • Perbarui informasi mata kuliah`;
    saveBtn.textContent = 'Update Mata Kuliah';

    document.getElementById('course-id').value = course.id;
    document.getElementById('course-name').value = course.name || '';
    document.getElementById('course-short').value = course.short || '';
    document.getElementById('course-code').value = course.code || '';
    document.getElementById('course-sks').value = course.sks || 3;
    document.getElementById('course-icon').value = course.icon || '';
    document.getElementById('course-lecturer').value = course.lecturer || '';
    document.getElementById('course-schedule').value = course.schedule || '';
    document.getElementById('course-desc').value = course.description || '';

    const matchedTheme = COURSE_THEMES.find((t) => t.color === course.color) || COURSE_THEMES[4];
    appState.selectedCourseThemeId = matchedTheme.id;
  } else {
    iconBadge.textContent = 'BOOK';
    titleEl.textContent = 'Tambah Mata Kuliah Baru';
    subEl.textContent = `${syncTarget} • Buat buku hardcover baru`;
    saveBtn.textContent = 'Simpan Mata Kuliah';

    document.getElementById('course-form').reset();
    document.getElementById('course-id').value = '';
    document.getElementById('course-sks').value = 3;
    appState.selectedCourseThemeId = COURSE_THEMES[appState.courses.length % COURSE_THEMES.length].id;
  }

  renderCourseThemePicker();
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeCourseModal() {
  const modal = document.getElementById('course-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

async function handleSaveCourse(e) {
  e.preventDefault();
  if (!appState.user) return;

  const id = document.getElementById('course-id').value.trim();
  const name = document.getElementById('course-name').value.trim();
  const shortRaw = document.getElementById('course-short').value.trim();
  const short = shortRaw || (name.length > 16 ? name.slice(0, 16) : name);
  const code = document.getElementById('course-code').value.trim().toUpperCase();
  const sks = Math.max(1, Math.min(8, parseInt(document.getElementById('course-sks').value, 10) || 3));
  const iconRaw = document.getElementById('course-icon').value.trim().toUpperCase();
  const icon = iconRaw || short.slice(0, 3).toUpperCase();
  const lecturer = document.getElementById('course-lecturer').value.trim() || 'Dosen Pengampu';
  const schedule = document.getElementById('course-schedule').value.trim() || 'Jadwal Kuliah';
  const description = document.getElementById('course-desc').value.trim() || 'Deskripsi materi mata kuliah semester berjalan.';
  const theme = COURSE_THEMES.find((t) => t.id === appState.selectedCourseThemeId) || COURSE_THEMES[4];

  try {
    await window.StudeeService.saveCourse(appState.user.uid, {
      id: id || undefined,
      name,
      short,
      code,
      sks,
      icon,
      lecturer,
      schedule,
      description,
      bg: theme.bg,
      color: theme.color,
      coverGradient: theme.coverGradient,
      ribbonColor: theme.ribbonColor
    });
    closeCourseModal();
    showToast(id ? 'PUT' : 'POST', `Mata kuliah "${short}" berhasil ${id ? 'diperbarui' : 'ditambahkan'}!`);
  } catch (err) {
    showToast('ERROR', err.message);
  }
}

function editOpenedCourseBook() {
  const courseId = appState.openedBookCourseId;
  if (!courseId) return;
  closeOpenBookModal();
  openCourseModal(courseId);
}

function openDeleteCourseModal() {
  const courseId = appState.openedBookCourseId;
  if (!courseId) return;
  const course = appState.courses.find((c) => c.id === courseId);
  if (!course) return;
  appState.courseToDeleteId = courseId;
  document.getElementById('delete-course-name').textContent = `"${course.name}"`;
  const modal = document.getElementById('delete-course-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeDeleteCourseModal() {
  appState.courseToDeleteId = null;
  const modal = document.getElementById('delete-course-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

async function confirmDeleteCourse() {
  if (!appState.user || !appState.courseToDeleteId) return;
  const targetId = appState.courseToDeleteId;
  const deleted = appState.courses.find((c) => c.id === targetId);
  try {
    await window.StudeeService.deleteCourse(appState.user.uid, targetId);
    if (appState.selectedCourse === targetId) appState.selectedCourse = 'all';
    closeDeleteCourseModal();
    closeOpenBookModal();
    if (deleted) showToast('DELETE', `Mata kuliah "${deleted.short}" dan tugas terkait telah dihapus.`);
  } catch (err) {
    showToast('ERROR', err.message);
  }
}

function showToast(method, message) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const isError = method === 'ERROR';
  const badgeLabels = {
    GET: 'INFO',
    POST: 'BERHASIL',
    PUT: 'DIPERBARUI',
    DELETE: 'DIHAPUS',
    SYNC: 'SINKRON',
    ERROR: 'GAGAL'
  };
  const badgeColors = {
    GET: 'bg-[#E3EEF8] text-[#2B5B84]',
    POST: 'bg-[#E3EDE0] text-[#2F4836]',
    PUT: 'bg-[#FDF0E6] text-[#C86D3B]',
    DELETE: 'bg-[#FCE8E6] text-[#C94A4A]',
    SYNC: 'bg-[#E3EDE0] text-[#2F4836]',
    ERROR: 'bg-white text-[#B23B3B]'
  };

  const toast = document.createElement('div');
  toast.className = isError
    ? 'toast-enter pointer-events-auto bg-[#B23B3B] text-[#FFFDF8] px-4 py-3.5 rounded-2xl shadow-2xl border-2 border-[#F5C2C0]/50 flex items-start justify-between gap-3 text-xs font-semibold max-w-sm'
    : 'toast-enter pointer-events-auto bg-[#2A362B] text-[#FAF7F0] px-4 py-3.5 rounded-2xl shadow-2xl border-2 border-[#5A7A5F] flex items-start justify-between gap-3 text-xs font-semibold max-w-sm';
  const label = badgeLabels[method] || method;
  toast.innerHTML = `
    <div class="flex items-start gap-2.5">
      <span class="px-2 py-0.5 rounded-lg text-[10px] font-extrabold shrink-0 mt-0.5 ${badgeColors[method] || badgeColors.POST}">${escapeHtml(label)}</span>
      <span class="leading-relaxed">${escapeHtml(message)}</span>
    </div>
    <button type="button" onclick="this.parentElement.remove()" class="text-xs opacity-75 hover:opacity-100 font-bold px-1 shrink-0 cursor-pointer">✕</button>
  `;
  container.appendChild(toast);

  setTimeout(() => {
    if (!toast.parentElement) return;
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    toast.style.transition = 'all 0.25s ease';
    setTimeout(() => {
      if (toast.parentElement) toast.remove();
    }, 260);
  }, isError ? 4500 : 3400);
}

function closeOpenBookModal() {
  appState.openedBookCourseId = null;
  appState.openedBookTaskId = null;
  renderCourseStrip();
  const modal = document.getElementById('open-book-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function renderOverviewStats() {
  const total = appState.tasks.length;
  const completed = appState.tasks.filter((t) => t.completed).length;
  const pending = total - completed;
  const pct = total === 0 ? 0 : Math.round((completed / total) * 100);
  const weeklyTarget = (appState.user && appState.user.preferences && Number(appState.user.preferences.weeklyTarget)) || 5;
  const urgentCount = appState.tasks.filter((t) => !t.completed && getDaysDiff(t.dueDate) <= 3).length;

  document.getElementById('stat-total').textContent = total;
  document.getElementById('stat-pending').textContent = pending;
  document.getElementById('stat-completed').textContent = completed;
  document.getElementById('completion-rate-badge').textContent = `${pct}% Selesai`;
  document.getElementById('progress-fraction').textContent = `${completed} / ${total} Tugas`;
  document.getElementById('overall-progress-bar').style.width = `${pct}%`;

  const weeklyEl = document.getElementById('weekly-target-label');
  if (weeklyEl) {
    const reached = completed >= weeklyTarget;
    weeklyEl.textContent = reached
      ? `Target mingguan tercapai (${completed} / ${weeklyTarget} tugas selesai)`
      : `Target mingguan: ${completed} / ${weeklyTarget} tugas selesai`;
  }

  const tipEl = document.getElementById('daily-tip-text');
  if (tipEl) {
    if (completed >= weeklyTarget) {
      tipEl.innerHTML = `Keren! Target <strong>${weeklyTarget} tugas mingguan</strong> sudah tercapai. Jaga ritme belajarmu!`;
    } else if (urgentCount > 0) {
      tipEl.innerHTML = `Ada <strong>${urgentCount} tugas mendesak</strong>. Selesaikan <strong>${weeklyTarget - completed}</strong> lagi untuk capai target mingguanmu!`;
    } else {
      tipEl.innerHTML = `Target mingguan: <strong>${completed}/${weeklyTarget} tugas</strong>. Cicil satu tugas hari ini agar akhir pekan lebih tenang!`;
    }
  }

  const badge = document.getElementById('sidebar-pending-badge');
  if (badge) badge.textContent = pending;
}

function changeCalendarMonth(delta) {
  appState.calendarMonth += delta;
  if (appState.calendarMonth < 0) {
    appState.calendarMonth = 11;
    appState.calendarYear -= 1;
  } else if (appState.calendarMonth > 11) {
    appState.calendarMonth = 0;
    appState.calendarYear += 1;
  }
  renderCalendar();
}

function renderCalendar() {
  const monthNames = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];
  const y = appState.calendarYear;
  const m = appState.calendarMonth;

  const titleEl = document.getElementById('calendar-month-title');
  if (titleEl) titleEl.textContent = `${monthNames[m]} ${y}`;

  const grid = document.getElementById('mini-calendar-grid');
  if (!grid) return;

  const firstDay = new Date(y, m, 1).getDay();
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const todayStr = window.StudeeService.getTodayStr();

  const deadlineDates = new Set(
    appState.tasks.filter((t) => !t.completed).map((t) => t.dueDate)
  );

  let html = '';
  for (let i = 0; i < firstDay; i++) {
    html += `<div class="h-7"></div>`;
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const mm = String(m + 1).padStart(2, '0');
    const dd = String(day).padStart(2, '0');
    const dateStr = `${y}-${mm}-${dd}`;
    const hasDeadline = deadlineDates.has(dateStr);
    const isToday = dateStr === todayStr;
    const isSelected = appState.selectedDateFilter === dateStr;

    let btnClass = 'h-7 w-7 mx-auto rounded-xl flex flex-col items-center justify-center text-[11px] font-bold transition relative cursor-pointer ';
    if (isSelected) btnClass += 'bg-[#2F4836] text-white shadow-xs';
    else if (isToday) btnClass += 'bg-[#E3EDE0] text-[#2F4836] border border-[#2F4836]';
    else btnClass += 'hover:bg-[#EFE9DA] text-[#2A362B]';

    html += `
      <button type="button" onclick="selectDateFilter('${dateStr}')" class="${btnClass}">
        <span>${day}</span>
        ${hasDeadline ? `<span class="w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-[#F5E3C6]' : 'bg-[#D98A5C]'} absolute bottom-0.5"></span>` : ''}
      </button>
    `;
  }

  grid.innerHTML = html;

  const clearBtn = document.getElementById('clear-date-filter-btn');
  if (clearBtn) {
    if (appState.selectedDateFilter) clearBtn.classList.remove('hidden');
    else clearBtn.classList.add('hidden');
  }
}

function getFilteredSortedTasks() {
  let list = [...appState.tasks];

  if (appState.selectedCourse !== 'all') list = list.filter((t) => t.courseId === appState.selectedCourse);
  if (appState.statusFilter === 'pending') list = list.filter((t) => !t.completed);
  else if (appState.statusFilter === 'completed') list = list.filter((t) => t.completed);
  else if (appState.statusFilter === 'urgent') list = list.filter((t) => !t.completed && getDaysDiff(t.dueDate) <= 3);
  if (appState.selectedDateFilter) list = list.filter((t) => t.dueDate === appState.selectedDateFilter);

  if (appState.searchQuery) {
    list = list.filter((t) => {
      const course = appState.courses.find((c) => c.id === t.courseId);
      const courseName = course ? course.name.toLowerCase() : '';
      return (
        String(t.title || '').toLowerCase().includes(appState.searchQuery) ||
        (t.description && t.description.toLowerCase().includes(appState.searchQuery)) ||
        courseName.includes(appState.searchQuery)
      );
    });
  }

  list.sort((a, b) => {
    if (appState.sortOrder === 'deadline-asc') return `${a.dueDate}T${a.dueTime}`.localeCompare(`${b.dueDate}T${b.dueTime}`);
    if (appState.sortOrder === 'deadline-desc') return `${b.dueDate}T${b.dueTime}`.localeCompare(`${a.dueDate}T${a.dueTime}`);
    if (appState.sortOrder === 'newest') return String(b.createdAt || '').localeCompare(String(a.createdAt || ''));
    if (appState.sortOrder === 'course') return String(a.courseId || '').localeCompare(String(b.courseId || ''));
    return 0;
  });

  return list;
}

function renderTaskList() {
  const container = document.getElementById('task-list-container');
  const caption = document.getElementById('active-filter-caption');
  if (!container) return;

  const filtered = getFilteredSortedTasks();

  if (caption) {
    const parts = [`Menampilkan ${filtered.length} tugas`];
    if (appState.selectedCourse !== 'all') {
      const c = appState.courses.find((x) => x.id === appState.selectedCourse);
      if (c) parts.push(`Matkul: ${c.short}`);
    }
    if (appState.selectedDateFilter) {
      parts.push(`Tanggal: ${formatIndoDate(appState.selectedDateFilter)}`);
    }
    caption.textContent = parts.join(' • ');
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="py-12 px-6 text-center bg-[#F4EFE3] rounded-2xl border border-dashed border-[#D6CEB8]">
        <h4 class="font-display text-lg font-bold text-[#2A362B]">Tidak Ada Tugas Ditemukan</h4>
        <p class="text-xs text-[#687569] mt-1 max-w-md mx-auto">
          Belum ada tugas pada filter atau kata kunci pencarian ini. Klik tombol <strong>+ Tambah Tugas</strong> untuk menambahkan tugas baru.
        </p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map((task) => {
    const course = findCourseById(task.courseId);
    const badge = getDeadlineBadge(task);
    const priorityColors = {
      Tinggi: 'bg-[#FCE8E6] text-[#C94A4A]',
      Sedang: 'bg-[#E3EDE0] text-[#2F4836]',
      Rendah: 'bg-[#EFE9DA] text-[#5C695D]'
    };

    return `
      <div class="p-4 sm:p-5 rounded-2xl border transition ${
        task.completed
          ? 'bg-[#F3EFE4]/80 border-[#E5DEC9] opacity-80'
          : 'bg-white border-[#E2DAC7] hover:border-[#B9C4B4] shadow-2xs'
      }">
        <div class="flex items-start gap-3.5">
          <button type="button" onclick="toggleTaskComplete('${escapeHtml(task.id)}')"
            class="mt-1 w-6 h-6 rounded-xl border-2 flex items-center justify-center text-xs font-extrabold transition shrink-0 cursor-pointer ${
              task.completed
                ? 'bg-[#2F4836] border-[#2F4836] text-white'
                : 'border-[#B9C2B5] hover:border-[#2F4836] bg-[#FAF7F0]'
            }" title="Tandai Selesai">
            ${task.completed ? '✓' : ''}
          </button>

          <div class="flex-1 min-w-0">
            <div class="flex flex-wrap items-center gap-2 mb-1.5">
              <button type="button" onclick="openCourseBook('${escapeHtml(course.id)}')"
                class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold cursor-pointer hover:opacity-85 transition"
                style="background-color: ${course.bg}; color: ${course.color};" title="Buka Buku ${escapeHtml(course.short)}">
                <span>${escapeHtml(course.code)}</span>
                <span>•</span>
                <span>${escapeHtml(course.short)}</span>
              </button>

              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold ${priorityColors[task.priority] || priorityColors.Sedang}">
                ${escapeHtml(task.priority)}
              </span>

              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border ${badge.cls}">
                ${escapeHtml(badge.text)}
              </span>
            </div>

            <h4 class="text-sm sm:text-base font-extrabold text-[#2A362B] ${task.completed ? 'task-done-title' : ''}">
              ${escapeHtml(task.title)}
            </h4>

            ${task.description ? `<p class="text-xs text-[#687569] mt-1 leading-relaxed">${escapeHtml(task.description)}</p>` : ''}

            <div class="mt-3 pt-3 border-t border-[#F0EAE0] flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-3 text-[11px] font-bold text-[#5E6C5F]">
                <span>Tenggat: ${escapeHtml(formatIndoDate(task.dueDate))}</span>
                <span>•</span>
                <span>${escapeHtml(task.dueTime)} WIB</span>
              </div>

              <div class="flex items-center gap-2">
                <button type="button" onclick="toggleTaskComplete('${escapeHtml(task.id)}')"
                  class="px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                    task.completed
                      ? 'bg-[#EFE9DA] text-[#536154] hover:bg-[#E4DCC9]'
                      : 'bg-[#E3EDE0] text-[#2F4836] hover:bg-[#D2E3CF]'
                  }">
                  ${task.completed ? 'Batalkan Selesai' : '✓ Selesai'}
                </button>

                <button type="button" onclick="openTaskModal('${escapeHtml(task.id)}')"
                  class="px-3 py-1.5 rounded-xl bg-[#F3EDE0] hover:bg-[#E6DEC9] text-[#2A362B] text-xs font-bold transition cursor-pointer">
                  Edit
                </button>

                <button type="button" onclick="openDeleteModal('${escapeHtml(task.id)}')"
                  class="px-3 py-1.5 rounded-xl bg-[#FCE8E6] hover:bg-[#F7D2CE] text-[#C94A4A] text-xs font-bold transition cursor-pointer">
                  Hapus
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function renderUrgentDeadlines() {
  const container = document.getElementById('urgent-deadlines-list');
  if (!container) return;

  const upcoming = appState.tasks
    .filter((t) => !t.completed)
    .sort((a, b) => `${a.dueDate}T${a.dueTime}`.localeCompare(`${b.dueDate}T${b.dueTime}`))
    .slice(0, 3);

  if (upcoming.length === 0) {
    container.innerHTML = `
      <div class="p-4 rounded-2xl bg-[#E5EFE4] text-center text-xs font-bold text-[#2F4836]">
        Semua tugas sudah selesai! Nikmati waktu istirahatmu.
      </div>
    `;
    return;
  }

  container.innerHTML = upcoming.map((task) => {
    const course = findCourseById(task.courseId);
    const badge = getDeadlineBadge(task);
    return `
      <button type="button" onclick="openTaskBook('${escapeHtml(task.id)}')"
        class="w-full text-left p-3.5 rounded-2xl bg-[#F4EFE3] hover:bg-[#EDE4D1] border border-[#E5DEC9] hover:border-[#C9BEA3] flex items-center justify-between gap-3 transition cursor-pointer">
        <div class="min-w-0">
          <div class="flex items-center gap-1.5 mb-1">
            <span class="w-2 h-2 rounded-full" style="background-color: ${course.color};"></span>
            <span class="text-[11px] font-extrabold text-[#5E6C5F] truncate">${escapeHtml(course.short)}</span>
          </div>
          <p class="text-xs font-extrabold text-[#2A362B] truncate">${escapeHtml(task.title)}</p>
          <p class="text-[10px] text-[#687569] mt-0.5">${escapeHtml(formatIndoDate(task.dueDate))} • ${escapeHtml(task.dueTime)} WIB</p>
        </div>
        <span class="px-2.5 py-1 rounded-full text-[10px] font-extrabold border shrink-0 ${badge.cls}">
          ${escapeHtml(badge.text)}
        </span>
      </button>
    `;
  }).join('');
}

function renderQuickNotes() {
  const container = document.getElementById('quick-notes-list');
  if (!container) return;

  if (appState.notes.length === 0) {
    container.innerHTML = `<p class="text-xs text-[#687569] italic text-center py-4">Belum ada catatan cepat.</p>`;
    return;
  }

  container.innerHTML = appState.notes.map((note) => `
    <div class="p-3 rounded-2xl bg-[#F4EFE3] border border-[#E5DEC9] flex items-start justify-between gap-2 group">
      <div class="min-w-0">
        <p class="text-xs text-[#2A362B] leading-relaxed">${escapeHtml(note.text)}</p>
        <span class="text-[10px] text-[#7D8A7E] font-semibold mt-1 block">Pukul ${escapeHtml(note.time)}</span>
      </div>
      <button type="button" onclick="deleteQuickNote('${escapeHtml(note.id)}')" class="text-xs text-[#9AA59B] hover:text-[#C94A4A] px-1 transition cursor-pointer" title="Hapus catatan">
        ✕
      </button>
    </div>
  `).join('');
}

async function addQuickNote(e) {
  e.preventDefault();
  if (!appState.user) return;
  const input = document.getElementById('quick-note-input');
  const text = input.value.trim();
  if (!text) return;
  const now = new Date();
  const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  try {
    await window.StudeeService.addNote(appState.user.uid, text, time);
    input.value = '';
    showToast('POST', 'Catatan cepat ditambahkan.');
  } catch (err) {
    showToast('ERROR', err.message);
  }
}

async function deleteQuickNote(noteId) {
  if (!appState.user) return;
  try {
    await window.StudeeService.deleteNote(appState.user.uid, noteId);
  } catch (err) {
    showToast('ERROR', err.message);
  }
}

function renderCourseStats() {
  const container = document.getElementById('course-stats-list');
  if (!container) return;

  const courseList = appState.courses;
  if (courseList.length === 0) {
    container.innerHTML = `<p class="text-xs text-[#687569] italic">Belum ada mata kuliah aktif.</p>`;
    return;
  }

  container.innerHTML = courseList.map((course) => {
    const total = appState.tasks.filter((t) => t.courseId === course.id).length;
    const done = appState.tasks.filter((t) => t.courseId === course.id && t.completed).length;
    const pct = total === 0 ? 0 : Math.round((done / total) * 100);
    return `
      <div onclick="openCourseBook('${escapeHtml(course.id)}')" class="cursor-pointer group">
        <div class="flex items-center justify-between text-xs font-bold mb-1">
          <span class="flex items-center gap-2 text-[#2A362B] group-hover:text-[#2F4836]">
            <span class="w-2.5 h-2.5 rounded-full" style="background-color: ${course.color};"></span>
            <span>${escapeHtml(course.short)}</span>
          </span>
          <span class="text-[#687569]">${done}/${total}</span>
        </div>
        <div class="w-full h-2 bg-[#EAE2D0] rounded-full overflow-hidden">
          <div class="h-full rounded-full transition-all duration-300" style="width: ${pct}%; background-color: ${course.color};"></div>
        </div>
      </div>
    `;
  }).join('');
}

function populateCourseDropdown() {
  const select = document.getElementById('task-course');
  if (!select) return;
  if (appState.courses.length === 0) {
    select.innerHTML = `<option value="">-- Tambah Mata Kuliah Terlebih Dahulu --</option>`;
    return;
  }
  select.innerHTML = appState.courses.map((c) => `
    <option value="${escapeHtml(c.id)}">${escapeHtml(c.code)} — ${escapeHtml(c.name)}</option>
  `).join('');
}

function closeTaskModal() {
  const modal = document.getElementById('task-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

async function handleSaveTask(e) {
  e.preventDefault();
  if (!appState.user) return;

  const id = document.getElementById('task-id').value;
  const title = document.getElementById('task-title').value.trim();
  const courseId = document.getElementById('task-course').value;
  const priority = document.getElementById('task-priority').value;
  const dueDate = document.getElementById('task-date').value;
  const dueTime = document.getElementById('task-time').value || '23:59';
  const description = document.getElementById('task-desc').value.trim();

  if (!courseId) {
    showToast('ERROR', 'Tambahkan minimal 1 mata kuliah sebelum menyimpan tugas.');
    return;
  }

  const existing = id ? appState.tasks.find((t) => t.id === id) : null;

  try {
    await window.StudeeService.saveTask(appState.user.uid, {
      id: id || undefined,
      title,
      courseId,
      priority,
      dueDate,
      dueTime,
      description,
      completed: existing ? existing.completed : false,
      createdAt: existing ? existing.createdAt : new Date().toISOString()
    });
    closeTaskModal();
    showToast(id ? 'PUT' : 'POST', `Tugas "${title}" berhasil ${id ? 'diperbarui' : 'ditambahkan'}!`);
  } catch (err) {
    showToast('ERROR', err.message);
  }
}

async function toggleTaskComplete(taskId) {
  if (!appState.user) return;
  const task = appState.tasks.find((t) => t.id === taskId);
  if (!task) return;
  const nextCompleted = !task.completed;
  try {
    await window.StudeeService.toggleTaskComplete(appState.user.uid, taskId, nextCompleted);
    showToast('PUT', nextCompleted
      ? `Tugas "${task.title}" ditandai selesai.`
      : `Status tugas "${task.title}" dikembalikan ke belum selesai.`
    );
  } catch (err) {
    showToast('ERROR', err.message);
  }
}

function openDeleteModal(taskId) {
  const task = appState.tasks.find((t) => t.id === taskId);
  if (!task) return;
  appState.taskToDeleteId = taskId;
  document.getElementById('delete-task-name').textContent = `"${task.title}"`;
  const modal = document.getElementById('delete-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function openTaskModal(taskId = null, presetCourseId = null) {
  populateCourseDropdown();
  const modal = document.getElementById('task-modal');
  const titleEl = document.getElementById('modal-title');
  const subEl = document.getElementById('modal-subtitle');
  const iconEl = document.getElementById('modal-icon');
  const saveBtn = document.getElementById('modal-save-btn');
  const syncTarget = appState.mode === 'firebase' ? 'Firebase Firestore' : 'Local Storage';

  if (taskId) {
    const task = appState.tasks.find((t) => t.id === taskId);
    if (!task) return;
    iconEl.textContent = 'EDIT';
    titleEl.textContent = 'Edit Tugas Kuliah';
    subEl.textContent = `${syncTarget} • Perbarui informasi tugas`;
    saveBtn.textContent = 'Update Tugas';

    document.getElementById('task-id').value = task.id;
    document.getElementById('task-title').value = task.title;
    document.getElementById('task-course').value = task.courseId;
    document.getElementById('task-priority').value = task.priority;
    document.getElementById('task-date').value = task.dueDate;
    document.getElementById('task-time').value = task.dueTime;
    document.getElementById('task-desc').value = task.description || '';
  } else {
    iconEl.textContent = 'NEW';
    titleEl.textContent = 'Tambah Tugas Baru';
    subEl.textContent = `${syncTarget} • Simpan tugas ke database`;
    saveBtn.textContent = 'Simpan Tugas';

    document.getElementById('task-form').reset();
    document.getElementById('task-id').value = '';
    if (presetCourseId) document.getElementById('task-course').value = presetCourseId;
    document.getElementById('task-date').value = window.StudeeService.getOffsetDateStr(3);
    document.getElementById('task-time').value = '23:59';
  }

  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeDeleteModal() {
  appState.taskToDeleteId = null;
  const modal = document.getElementById('delete-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

async function confirmDeleteTask() {
  if (!appState.user || !appState.taskToDeleteId) return;
  const targetId = appState.taskToDeleteId;
  const deleted = appState.tasks.find((t) => t.id === targetId);
  try {
    await window.StudeeService.deleteTask(appState.user.uid, targetId);
    closeDeleteModal();
    if (deleted) showToast('DELETE', `Tugas "${deleted.title}" telah dihapus.`);
  } catch (err) {
    showToast('ERROR', err.message);
  }
}

function renderAll() {
  renderCourseStrip();
  renderOverviewStats();
  renderCalendar();
  renderTaskList();
  renderUrgentDeadlines();
  renderQuickNotes();
  renderCourseStats();
  renderAccountPage();
  renderCourseBookshelf();
  if (appState.openedBookCourseId) {
    const stillExists = appState.courses.some((c) => c.id === appState.openedBookCourseId);
    if (stillExists) renderOpenBookTasks();
    else closeOpenBookModal();
  }
  if (appState.openedBookTaskId) {
    const openedTask = appState.tasks.find((t) => t.id === appState.openedBookTaskId);
    if (openedTask) {
      const course = findCourseById(openedTask.courseId);
      renderOpenTaskBookPage(openedTask, course);
    } else {
      closeOpenBookModal();
    }
  }
}

window.addEventListener('DOMContentLoaded', () => {
  ['task-modal', 'course-modal', 'delete-modal', 'delete-course-modal', 'delete-account-modal'].forEach((id) => {
    const modal = document.getElementById(id);
    if (modal) {
      modal.addEventListener('click', (ev) => {
        if (ev.target === modal) {
          if (id === 'task-modal') closeTaskModal();
          else if (id === 'course-modal') closeCourseModal();
          else if (id === 'delete-modal') closeDeleteModal();
          else if (id === 'delete-course-modal') closeDeleteCourseModal();
          else if (id === 'delete-account-modal') closeDeleteAccountModal();
        }
      });
    }
  });

  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') {
      closeOpenBookModal();
      closeTaskModal();
      closeCourseModal();
      closeDeleteModal();
      closeDeleteCourseModal();
      closeDeleteAccountModal();
    }
  });

  window.StudeeService.init({
    onModeChange(newMode) {
      appState.mode = newMode;
      renderSyncIndicators();
    },
    onAuth(user) {
      appState.user = user ? { ...user, avatar: normalizeAvatarConfig(user.avatar) } : null;
      if (appState.user) {
        appState.editAvatar = normalizeAvatarConfig(appState.user.avatar);
        enterApp();
      } else {
        document.getElementById('app-view').classList.add('hidden');
        document.getElementById('auth-view').classList.remove('hidden');
        switchAuthMode('login');
      }
    },
    onCourses(courses) {
      appState.courses = courses;
      if (appState.selectedCourse !== 'all' && !courses.some((c) => c.id === appState.selectedCourse)) {
        appState.selectedCourse = 'all';
      }
      if (appState.user) renderAll();
    },
    onTasks(tasks) {
      appState.tasks = tasks;
      if (appState.user) renderAll();
    },
    onNotes(notes) {
      appState.notes = notes;
      if (appState.user) renderQuickNotes();
    }
  });
});
