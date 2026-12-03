const TASK_DETAILS = {
  infectious: {
    icon: "🦠",
    title: "감염병 예방 및 방역 대응",
    lead: "국내외 감염병 발생 동향을 24시간 감시하고, 신속한 역학조사와 방역 조치로 지역사회 확산을 차단합니다.",
    points: [
      "법정감염병 발생 감시 및 위기경보 단계별 대응 체계 운영",
      "신종·재출현 감염병 발생 시 즉각대응팀 파견 및 역학조사 실시",
      "지자체·의료기관과의 협력을 통한 격리·치료 병상 및 방역물품 관리",
      "감염병 예방수칙 홍보 및 취약시설 감염관리 지원"
    ],
    tip: "국민 안내: 발열·기침 등 감염병 의심 증상이 있을 경우 의료기관 방문 전 1339 콜센터 또는 관할 보건소로 먼저 문의해 주세요."
  },
  vaccination: {
    icon: "💉",
    title: "국가 예방접종 사업",
    lead: "생애주기별 필수 예방접종을 국가가 지원하여 감염병으로부터 국민을 보호하고 집단면역을 형성합니다.",
    points: [
      "어린이(만 12세 이하) 국가예방접종 18종 무료 지원",
      "만 65세 이상 어르신 인플루엔자·폐렴구균 무료 예방접종 운영",
      "임신부 인플루엔자 무료접종 및 백일해 예방 안내",
      "백신 수급 안정화 및 접종 후 이상반응 감시·피해보상 제도 운영"
    ],
    tip: "국민 안내: 전국 보건소 및 지정 위탁의료기관에서 주소지와 관계없이 무료로 예방접종을 받으실 수 있습니다."
  },
  chronic: {
    icon: "❤️",
    title: "만성질환 및 건강위해 관리",
    lead: "국민건강영양조사 등 과학적 근거를 바탕으로 만성질환·희귀질환·손상 예방 정책을 추진합니다.",
    points: [
      "국민건강영양조사 및 지역사회건강조사 실시·통계 공표",
      "고혈압·당뇨병 등 심뇌혈관질환 예방관리 및 등록관리 사업",
      "희귀질환자 의료비 지원 및 헬프라인 정보 제공",
      "기후보건(폭염·한파), 미세먼지 등 건강위해 요인 감시 및 대응"
    ],
    tip: "국민 안내: 정기적인 혈압·혈당 측정과 올바른 식습관·운동으로 만성질환을 조기에 예방하고 관리할 수 있습니다."
  },
  quarantine: {
    icon: "🛃",
    title: "검역 및 해외감염병 차단",
    lead: "전국 공항·항만 검역소를 통해 해외에서 유입되는 감염병을 선제적으로 차단하고 여행자 건강을 보호합니다.",
    points: [
      "전국 공항·항만 국립검역소 입국자 검역 및 유증상자 격리·검사",
      "검역정보 사전입력시스템(Q-CODE) 운영으로 신속한 입국 검역 지원",
      "해외유입 가능 감염병(황열, 뎅기열, 동물인플루엔자 등) 정보 제공",
      "국제공인 예방접종(황열·콜레라) 지정기관 안내"
    ],
    tip: "국민 안내: 해외여행 전 방문 국가의 유행 감염병을 확인하고, 귀국 후 의심 증상 발생 시 1339로 연락하세요."
  },
  research: {
    icon: "🔬",
    title: "보건의료 연구개발 (R&D)",
    lead: "소속기관인 국립보건연구원을 중심으로 미래 팬데믹 대비 백신·치료제 개발과 정밀의료 연구를 수행합니다.",
    points: [
      "신종 감염병 대비 백신·치료제·진단기술 핵심 연구개발",
      "국가바이오빅데이터 구축 및 유전체·만성질환 코호트 연구",
      "국가병원체자원은행 및 줄기세포·재생의료 연구 인프라 운영",
      "항생제 내성(AMR) 감시 및 극복 연구 추진"
    ],
    tip: "국민 안내: 연구 성과는 국가 방역 정책과 신약·백신 개발의 과학적 토대로 활용됩니다."
  },
  communication: {
    icon: "📢",
    title: "위기소통 및 국민참여",
    lead: "감염병 위기 상황에서 정확하고 투명한 정보를 신속히 전달하고, 1339 콜센터를 통해 국민과 소통합니다.",
    points: [
      "1339 질병관리청 콜센터 24시간 연중무휴 상담 서비스 운영",
      "정례 브리핑 및 보도자료를 통한 신속·투명한 정보 공개",
      "국민소통단 운영 및 국민 눈높이에 맞춘 카드뉴스·영상 콘텐츠 제작",
      "감염병 관련 허위·과장 정보 모니터링 및 올바른 정보 안내"
    ],
    tip: "국민 안내: 질병 관련 궁금한 사항이 있을 때는 언제든 국번 없이 1339로 전화해 전문 상담을 받으실 수 있습니다."
  }
};

const SEARCH_INDEX = [
  ...Object.entries(TASK_DETAILS).map(([id, item]) => ({
    title: item.title,
    desc: item.lead,
    keywords: `${item.title} ${item.lead} ${item.points.join(" ")}`,
    taskId: id
  })),
  {
    title: "1339 질병관리청 콜센터",
    desc: "연중무휴 24시간 감염병 신고·상담, 예방접종 안내, 해외감염병 문의가 가능합니다.",
    keywords: "1339 콜센터 전화 상담 신고 24시간",
    href: "#contact-section"
  },
  {
    title: "계절별·생애주기별 건강정보",
    desc: "호흡기·수인성 감염병 예방수칙, 어린이·임신부·어르신 예방접종, 해외여행 건강수칙 안내",
    keywords: "계절 인플루엔자 코로나 노로바이러스 진드기 모기 해외여행 Q-CODE",
    href: "#health-info"
  }
];

// 업무 상세 모달
const taskModal = document.getElementById("taskModal");
const modalIcon = document.getElementById("modalIcon");
const modalTitle = document.getElementById("modalTitle");
const modalLead = document.getElementById("modalLead");
const modalPoints = document.getElementById("modalPoints");
const modalTip = document.getElementById("modalTip");

function openTaskModal(taskId) {
  const data = TASK_DETAILS[taskId];
  if (!data) return;
  modalIcon.textContent = data.icon;
  modalTitle.textContent = data.title;
  modalLead.textContent = data.lead;
  modalPoints.innerHTML = data.points.map((p) => `<li>${p}</li>`).join("");
  modalTip.textContent = data.tip;
  taskModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeTaskModal() {
  taskModal.hidden = true;
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-open-task], [data-task-trigger]").forEach((el) => {
  el.addEventListener("click", (e) => {
    const id = el.dataset.openTask || el.dataset.taskTrigger;
    if (id) {
      e.preventDefault();
      openTaskModal(id);
    }
  });
});

document.getElementById("closeTaskModal").addEventListener("click", closeTaskModal);
taskModal.addEventListener("click", (e) => {
  if (e.target === taskModal) closeTaskModal();
});

// 탭 전환
const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetId = btn.dataset.tab;
    tabButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    tabPanels.forEach((panel) => {
      const isMatch = panel.id === targetId;
      panel.classList.toggle("active", isMatch);
      panel.hidden = !isMatch;
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
  });
});

// FAQ 아코디언
document.querySelectorAll(".faq-question").forEach((btn) => {
  btn.addEventListener("click", () => {
    const expanded = btn.getAttribute("aria-expanded") === "true";
    const answer = btn.nextElementSibling;
    const toggle = btn.querySelector(".faq-toggle");
    btn.setAttribute("aria-expanded", String(!expanded));
    answer.hidden = expanded;
    toggle.textContent = expanded ? "+" : "−";
  });
});

// 통합 검색 모달
const searchModal = document.getElementById("searchModal");
const modalSearchInput = document.getElementById("modalSearchInput");
const searchResults = document.getElementById("searchResults");

function renderSearchResults(query) {
  const q = query.trim().toLowerCase();
  const matches = q
    ? SEARCH_INDEX.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.desc.toLowerCase().includes(q) ||
          item.keywords.toLowerCase().includes(q)
      )
    : SEARCH_INDEX;

  if (matches.length === 0) {
    searchResults.innerHTML = `<p><strong>"${query}"</strong>에 대한 검색 결과가 없습니다. 다른 키워드(예: 예방접종, 검역, 만성질환, 1339)로 검색해 보세요.</p>`;
    return;
  }

  searchResults.innerHTML = matches
    .map(
      (item, idx) => `
      <div class="search-result-item">
        <strong>${item.title}</strong>
        <p>${item.desc}</p>
        <button type="button" class="btn-text" data-result-idx="${idx}" style="margin-top:8px;">바로가기 →</button>
      </div>`
    )
    .join("");

  searchResults.querySelectorAll("[data-result-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = matches[Number(btn.dataset.resultIdx)];
      closeSearchModal();
      if (item.taskId) {
        openTaskModal(item.taskId);
      } else if (item.href) {
        document.querySelector(item.href)?.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}

function openSearchModal(initialQuery = "") {
  searchModal.hidden = false;
  document.body.style.overflow = "hidden";
  modalSearchInput.value = initialQuery;
  renderSearchResults(initialQuery);
  setTimeout(() => modalSearchInput.focus(), 50);
}

function closeSearchModal() {
  searchModal.hidden = true;
  document.body.style.overflow = "";
}

document.getElementById("openSearchBtn").addEventListener("click", () => openSearchModal(""));
document.getElementById("closeSearchModal").addEventListener("click", closeSearchModal);
searchModal.addEventListener("click", (e) => {
  if (e.target === searchModal) closeSearchModal();
});

document.getElementById("heroSearchForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const q = document.getElementById("heroSearchInput").value;
  openSearchModal(q);
});

document.getElementById("modalSearchForm").addEventListener("submit", (e) => {
  e.preventDefault();
  renderSearchResults(modalSearchInput.value);
});

document.querySelectorAll(".chip[data-keyword]").forEach((chip) => {
  chip.addEventListener("click", () => {
    openSearchModal(chip.dataset.keyword);
  });
});

// 모바일 메뉴 토글
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mainNav = document.getElementById("mainNav");
mobileMenuBtn.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
});

// ESC 키로 모달 닫기
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!taskModal.hidden) closeTaskModal();
    if (!searchModal.hidden) closeSearchModal();
  }
});
