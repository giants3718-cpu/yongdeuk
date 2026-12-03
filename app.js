const KDCA_TASKS = [
  {
    id: 'infectious-control',
    category: 'infectious',
    categoryLabel: '감염병·검역',
    icon: '🛡️',
    title: '감염병 예방 및 위기 대응',
    summary: '법정감염병 상시 감시와 신속한 역학조사를 통해 감염병 확산을 조기에 차단합니다.',
    details: [
      '24시간 종합상황실 운영 및 국내외 감염병 발생 동향 상시 모니터링',
      '신종·재출현 감염병 발생 시 즉각대응팀 파견 및 역학조사 수행',
      '의료기관·지자체 연계 감염병 신고·감시체계 및 격리·방역 지침 운영',
      '항생제 내성(AMR) 감시 및 의료관련감염 예방관리 강화'
    ],
    guide: '감염병 의심 증상이 있거나 집단 발생이 우려될 경우 질병관리청 콜센터(1339) 또는 관할 보건소로 즉시 문의·신고해 주세요.',
    contact: '문의: 질병관리청 콜센터 ☎ 1339'
  },
  {
    id: 'nip-vaccination',
    category: 'prevention',
    categoryLabel: '예방접종·만성질환',
    icon: '💉',
    title: '국가예방접종(NIP) 및 백신 관리',
    summary: '어린이, 어르신, 임신부 등 대상별 필수 예방접종을 지원하고 백신 안전성을 관리합니다.',
    details: [
      '어린이 국가예방접종(BCG, B형간염, MMR 등) 전액 무료 지원',
      '65세 이상 어르신 인플루엔자·폐렴구균 예방접종 지원',
      '예방접종 통합관리시스템 운영 및 전자 예방접종 증명서 발급',
      '백신 수급 안정화 및 예방접종 후 이상반응 감시·피해보상 제도 운영'
    ],
    guide: '예방접종 도우미 누리집 또는 보건소에서 접종 일정과 가까운 위탁의료기관을 확인한 뒤 방문해 주세요.',
    contact: '문의: 예방접종관리과 / ☎ 1339'
  },
  {
    id: 'quarantine',
    category: 'infectious',
    categoryLabel: '감염병·검역',
    icon: '✈️',
    title: '공항·항만 검역 및 해외유입 차단',
    summary: '해외 감염병의 국내 유입을 막기 위해 입국자 검역과 해외여행자 건강정보를 제공합니다.',
    details: [
      '전국 주요 공항·항만 국립검역소 운영 및 입국자 발열·증상 감시',
      '검역관리지역 지정 및 Q-CODE(검역정보 사전입력시스템) 운영',
      '항공기·선박 내 위생 점검 및 매개체(모기 등) 방제',
      '해외감염병 NOW를 통한 출국 전 방문국 맞춤형 예방정보 제공'
    ],
    guide: '해외여행 전 방문 국가의 감염병 발생 정보를 확인하고, 입국 시 발열·기침 등 증상이 있으면 검역관에게 신고해 주세요.',
    contact: '문의: 국립검역소 / ☎ 1339'
  },
  {
    id: 'chronic-disease',
    category: 'prevention',
    categoryLabel: '예방접종·만성질환',
    icon: '🩺',
    title: '만성질환 예방 및 국가건강조사',
    summary: '과학적 건강통계 생산과 심뇌혈관·알레르기 질환 예방관리로 국민 건강수명을 늘립니다.',
    details: [
      '국민건강영양조사 및 지역사회건강조사 매년 실시·통계 공표',
      '심뇌혈관질환(고혈압·당뇨병 등) 조기 발견 및 예방관리수칙 보급',
      '아토피·천식 안심학교 운영 등 알레르기 질환 예방관리',
      '희귀질환자 의료비 지원 및 희귀질환 등록·통계 관리'
    ],
    guide: '국가건강조사 표본 가구로 선정되신 경우 조사원 방문 시 적극적인 참여를 부탁드리며, 통계 자료는 국민 누구나 열람할 수 있습니다.',
    contact: '문의: 만성질환관리국 / ☎ 1339'
  },
  {
    id: 'health-rnd',
    category: 'research',
    categoryLabel: '연구개발·기후보건',
    icon: '🔬',
    title: '보건의료 연구개발(R&D) 및 백신·치료제',
    summary: '국립보건연구원을 중심으로 신종감염병 백신·치료제와 미래 의료기술을 연구합니다.',
    details: [
      'mRNA 등 차세대 백신 플랫폼 및 감염병 치료제·진단기술 개발',
      '국가 바이오 빅데이터 구축 및 한국인 유전체·질병 연구',
      '만성병·뇌질환·재생의료 등 국민 건강 직결 연구과제 수행',
      '공공백신개발지원센터 및 국가병원체자원은행 운영'
    ],
    guide: '연구성과 및 보건의료 연구자료는 국립보건연구원 누리집을 통해 공개되며, 연구자 대상 자원 분양도 지원합니다.',
    contact: '문의: 국립보건연구원 / ☎ 1339'
  },
  {
    id: 'climate-injury',
    category: 'research',
    categoryLabel: '연구개발·기후보건',
    icon: '🌡️',
    title: '기후보건 및 손상예방 관리',
    summary: '폭염·한파 등 기후변화로 인한 건강피해를 감시하고 생활 속 손상·중독을 예방합니다.',
    details: [
      '온열질환·한랭질환 응급실 감시체계 운영 및 일일 발생 현황 공개',
      '기후변화 건강영향평가 실시 및 취약계층 보호 대책 마련',
      '응급실 손상환자 심층조사 및 낙상·어린이 손상 예방 가이드 보급',
      '미세먼지 등 환경유해인자 노출에 따른 건강영향 연구'
    ],
    guide: '여름철 폭염 및 겨울철 한파 특보 시 질병관리청이 안내하는 건강수칙을 준수해 온열·한랭질환을 예방하세요.',
    contact: '문의: 미래질병대비과 / ☎ 1339'
  }
];

let currentFilter = 'all';
let currentKeyword = '';

const tasksGrid = document.getElementById('tasks-grid');
const noResultsEl = document.getElementById('no-results');
const searchInput = document.getElementById('portal-search');
const searchBtn = document.getElementById('search-btn');
const filterTabs = document.querySelectorAll('.filter-tab');
const tagBtns = document.querySelectorAll('.tag-btn');

// 모달 요소
const modal = document.getElementById('task-modal');
const modalBackdrop = document.getElementById('modal-backdrop');
const modalClose = document.getElementById('modal-close');
const modalConfirm = document.getElementById('modal-confirm');
const modalCategory = document.getElementById('modal-category');
const modalTitle = document.getElementById('modal-title');
const modalSummary = document.getElementById('modal-summary');
const modalTasks = document.getElementById('modal-tasks');
const modalGuide = document.getElementById('modal-guide');
const modalContact = document.getElementById('modal-contact');

function renderTasks() {
  const keyword = currentKeyword.trim().toLowerCase();
  const filtered = KDCA_TASKS.filter((task) => {
    const matchCategory = currentFilter === 'all' || task.category === currentFilter;
    const searchable = [task.title, task.summary, task.categoryLabel, ...task.details].join(' ').toLowerCase();
    const matchKeyword = !keyword || searchable.includes(keyword);
    return matchCategory && matchKeyword;
  });

  tasksGrid.innerHTML = '';

  if (filtered.length === 0) {
    noResultsEl.hidden = false;
    return;
  }

  noResultsEl.hidden = true;

  filtered.forEach((task) => {
    const card = document.createElement('article');
    card.className = 'task-card';
    card.innerHTML = `
      <div>
        <div class="task-top">
          <span class="task-icon" aria-hidden="true">${task.icon}</span>
          <span class="task-badge">${task.categoryLabel}</span>
        </div>
        <h3>${task.title}</h3>
        <p>${task.summary}</p>
      </div>
      <button type="button" class="task-detail-btn" data-id="${task.id}">자세히 보기</button>
    `;
    tasksGrid.appendChild(card);
  });

  document.querySelectorAll('.task-detail-btn').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.id));
  });
}

function openModal(taskId) {
  const task = KDCA_TASKS.find((item) => item.id === taskId);
  if (!task) return;

  modalCategory.textContent = task.categoryLabel;
  modalTitle.textContent = `${task.icon} ${task.title}`;
  modalSummary.textContent = task.summary;
  modalTasks.innerHTML = task.details.map((d) => `<li>${d}</li>`).join('');
  modalGuide.textContent = task.guide;
  modalContact.textContent = task.contact;

  modal.hidden = false;
  modalClose.focus();
}

function closeModal() {
  modal.hidden = true;
}

filterTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    filterTabs.forEach((t) => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    currentFilter = tab.dataset.filter;
    renderTasks();
  });
});

function applySearch() {
  currentKeyword = searchInput.value;
  renderTasks();
  document.getElementById('core-tasks').scrollIntoView({ behavior: 'smooth' });
}

searchBtn.addEventListener('click', applySearch);
searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') applySearch();
});

tagBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    searchInput.value = btn.dataset.keyword;
    applySearch();
  });
});

modalBackdrop.addEventListener('click', closeModal);
modalClose.addEventListener('click', closeModal);
modalConfirm.addEventListener('click', closeModal);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.hidden) closeModal();
});

// 접근성: 글자 크기 조절 & 고대비 모드
let fontScale = 1;
const root = document.documentElement;

document.getElementById('font-increase').addEventListener('click', () => {
  fontScale = Math.min(1.25, +(fontScale + 0.08).toFixed(2));
  root.style.setProperty('--font-scale', fontScale);
});

document.getElementById('font-decrease').addEventListener('click', () => {
  fontScale = Math.max(0.85, +(fontScale - 0.08).toFixed(2));
  root.style.setProperty('--font-scale', fontScale);
});

document.getElementById('font-reset').addEventListener('click', () => {
  fontScale = 1;
  root.style.setProperty('--font-scale', fontScale);
});

const contrastBtn = document.getElementById('contrast-toggle');
contrastBtn.addEventListener('click', () => {
  const isPressed = document.body.classList.toggle('high-contrast');
  contrastBtn.setAttribute('aria-pressed', String(isPressed));
});

// 모바일 메뉴
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileNav = document.getElementById('mobile-nav');

mobileMenuBtn.addEventListener('click', () => {
  const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
  mobileMenuBtn.setAttribute('aria-expanded', String(!isExpanded));
  mobileNav.hidden = isExpanded;
});

mobileNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
    mobileNav.hidden = true;
  });
});

renderTasks();
