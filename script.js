const body = document.body;
const topbar = document.querySelector(".topbar");
const themeToggle = document.getElementById("theme-toggle");
const loginLink = document.querySelector(".login-link");
const adminLink = document.getElementById("admin-link");
const userPill = document.getElementById("user-pill");
const authStatus = document.getElementById("auth-status");
const logoutBtn = document.getElementById("logout-btn");
const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");
const authTabs = document.querySelectorAll(".auth-tab");
const authForms = document.querySelectorAll(".auth-form");
const typeTabs = document.querySelectorAll(".type-tab");
const regionChips = document.querySelectorAll(".region-chip");
const uniCards = document.querySelectorAll(".uni-card");
const detailsButtons = document.querySelectorAll(".details-btn");
const searchInput = document.getElementById("search-input");
const searchButton = document.getElementById("search-btn");
const detailsModal = document.getElementById("details-modal");
const modalClose = document.getElementById("modal-close");
const modalTitle = document.getElementById("modal-title");
const modalType = document.getElementById("modal-type");
const modalRegion = document.getElementById("modal-region");
const modalDirections = document.getElementById("modal-directions");
const modalContract = document.getElementById("modal-contract");
const modalAcceptance = document.getElementById("modal-acceptance");
const modalDescription = document.getElementById("modal-description");
const modalExtra = document.getElementById("modal-extra");
const modalWebsite = document.getElementById("modal-website");
const modalPhone = document.getElementById("modal-phone");
const modalEmail = document.getElementById("modal-email");
const modalAddress = document.getElementById("modal-address");
const modalFactsList = document.getElementById("modal-facts-list");
const modalScoresBody = document.getElementById("modal-scores-body");
const newsFeed = document.getElementById("news-feed");
const newsStatusLabel = document.getElementById("news-status-label");
const newsUpdatedAt = document.getElementById("news-updated-at");
const refreshNewsButton = document.getElementById("refresh-news-btn");
const registryGrid = document.getElementById("universities-grid");
const registrySearchInput = document.getElementById("registry-search");
const registrySearchButton = document.getElementById("registry-search-btn");
const registryRegionFilters = document.getElementById("registry-region-filters");
const registryCount = document.getElementById("universities-count");
const registryEmptyState = document.getElementById("universities-empty");
const registrySuggestions = document.getElementById("registry-suggestions");
const heroQuickQueries = document.querySelectorAll("[data-home-query]");
const manualNewsFeed = document.getElementById("manual-news-feed");
const manualContestsFeed = document.getElementById("manual-contests-feed");
const manualContestsHead = document.getElementById("manual-contests-head");
const manualScoresFeed = document.getElementById("manual-scores-feed");
const manualScoresHead = document.getElementById("manual-scores-head");
const adminNewsForm = document.getElementById("admin-news-form");
const adminContestForm = document.getElementById("admin-contest-form");
const adminScoreForm = document.getElementById("admin-score-form");
const adminNewsList = document.getElementById("admin-news-list");
const adminContestsList = document.getElementById("admin-contests-list");
const adminScoresList = document.getElementById("admin-scores-list");
const adminUsersList = document.getElementById("admin-users-list");
const adminUsersCount = document.getElementById("admin-users-count");

const USERS_KEY = "admithub-users";
const SESSION_KEY = "admithub-session";
const THEME_KEY = "admithub-theme";
const NEWS_REFRESH_MS = 15 * 60 * 1000;
const MANUAL_NEWS_KEY = "university-manual-news";
const MANUAL_CONTESTS_KEY = "university-manual-contests";
const MANUAL_SCORES_KEY = "university-manual-scores";
const ADMIN_EMAIL = "asadbekbahriddinov77777@gmail.com";

const UNIVERSITY_NEWS_FEEDS = [
  {
    label: "Oliy ta'lim",
    source: "https://news.google.com/rss/search?q=site%3Agov.uz%2Foz%2Fedu%20OR%20site%3Aedu.uz%20universitet&hl=uz&gl=UZ&ceid=UZ%3Auz",
  },
  {
    label: "Qabul",
    source: "https://news.google.com/rss/search?q=site%3Agov.uz%2Foz%2Fedu%20qabul%20OR%20site%3Aedu.uz%20qabul%20OR%20site%3Aabt.uz%20qabul&hl=uz&gl=UZ&ceid=UZ%3Auz",
  },
  {
    label: "Abituriyent",
    source: "https://news.google.com/rss/search?q=site%3Agov.uz%2Foz%2Fedu%20abituriyent%20OR%20site%3Aedu.uz%20abituriyent%20OR%20site%3Akun.uz%20abituriyent%20universitet&hl=uz&gl=UZ&ceid=UZ%3Auz",
  },
];

const REGION_LABELS = {
  1: "Andijon",
  2: "Buxoro",
  3: "Jizzax",
  4: "Qashqadaryo",
  5: "Navoiy",
  6: "Namangan",
  7: "Samarqand",
  8: "Surxondaryo",
  9: "Sirdaryo",
  10: "Toshkent shahri",
  11: "Toshkent viloyati",
  12: "Farg'ona",
  13: "Xorazm",
  14: "Qoraqalpog'iston",
};

const OWNERSHIP_LABELS = {
  11: "Davlat",
  12: "Xususiy",
  13: "Xalqaro",
};

const ORG_TYPE_LABELS = {
  2: "Filial",
  3: "Institut",
  4: "Universitet",
};

let registryUniversities = [];
let activeRegistryRegion = "all";

const PUBLIC_UNIVERSITY_DATA = {
  "Nordic University": {
    website: "https://nordicuniversity.org/",
    phone: "Rasmiy saytda aniqlashtiriladi",
    email: "Rasmiy saytda aniqlashtiriladi",
    address: "Toshkent, Uzbekistan",
    facts: [
      "Rasmiy materiallarda universitet Nordic mamlakatlari, ayniqsa Finlandiya modeli asosida tashkil etilgani aytiladi.",
      "Public manbalarda Karelia UAS va Finlandiya ta'lim hamkorlari bilan ishlash yo'nalishi tilga olinadi.",
      "Universitet o'zini xususiy oliy ta'lim muassasasi sifatida taqdim etadi."
    ]
  },
  "Central Asian University": {
    website: "https://camu.uz/",
    phone: "Rasmiy saytda aniqlashtiriladi",
    email: "Rasmiy saytda aniqlashtiriladi",
    address: "Toshkent, Uzbekistan",
    facts: [
      "Public sahifalarda universitet tibbiyot, biznes va zamonaviy kasb yo'nalishlariga urg'u berishi ko'rinadi.",
      "Ingliz tilidagi va xalqaro formatga yaqin dasturlar marketingida faol ko'rinadi.",
      "Toshkentdagi xususiy oliygohlar orasida premium segmentda pozitsiyalanadi."
    ]
  },
  "PDP University": {
    website: "https://pdp.uz/",
    phone: "PDP ekotizimi orqali bog'laniladi",
    email: "Rasmiy saytda aniqlashtiriladi",
    address: "Toshkent, Uzbekistan",
    facts: [
      "Public sahifalarda PDP brendi dasturlash va IT ta'limi bilan kuchli bog'langan.",
      "Software engineering va amaliy ko'nikmaga yo'naltirilgan o'qitish uslubi bilan tanilgan.",
      "IT sohasi uchun skill-based yondashuv asosiy afzallik sifatida ko'rsatiladi."
    ]
  },
  "Samarqand davlat universiteti": {
    website: "https://samdu.uz/",
    phone: "Rasmiy saytda aniqlashtiriladi",
    email: "Rasmiy saytda aniqlashtiriladi",
    address: "Samarqand, Uzbekistan",
    facts: [
      "O'zbekistondagi tarixiy va yirik klassik universitetlardan biri sifatida tanilgan.",
      "Ko'plab bakalavr va magistratura yo'nalishlarini qamrab oladi.",
      "Hududiy va respublika miqyosida akademik nufuzi yuqori."
    ]
  },
  TATU: {
    website: "https://tuit.uz/",
    phone: "+998 71 238 64 89",
    email: "info@tuit.uz",
    address: "Toshkent 100084, Amir Temur Avenue 108",
    facts: [
      "Rasmiy saytda universitetda 34 000 dan ortiq talabalar borligi ko'rsatilgan.",
      "Muhammad al-Xorazmiy nomidagi TUIT axborot texnologiyalari va telekommunikatsiya bo'yicha yetakchi oliygoh sifatida ko'rsatiladi.",
      "Rasmiy sahifada stipendiyalar, scholarship va onlayn resurslar bo'limlari mavjud."
    ]
  },
  "Farg'ona davlat universiteti": {
    website: "https://fdu.uz/",
    phone: "Rasmiy saytda aniqlashtiriladi",
    email: "Rasmiy saytda aniqlashtiriladi",
    address: "Farg'ona viloyati, Uzbekistan",
    facts: [
      "Farg'ona vodiysidagi yirik davlat universitetlaridan biri sifatida taniladi.",
      "Klassik fanlar, pedagogika va ijtimoiy yo'nalishlarni qamrab oladi.",
      "Hududdagi keng talabalar oqimiga ega davlat oliygohlaridan biri."
    ]
  },
  "IT Park University": {
    website: "https://itpu.uz/",
    phone: "Rasmiy saytda aniqlashtiriladi",
    email: "Rasmiy saytda aniqlashtiriladi",
    address: "Toshkent, Uzbekistan",
    facts: [
      "University public sahifalarda IT va digital sohalarga fokus qilingan yangi avlod universiteti sifatida ko'rsatiladi.",
      "Industry-aligned va amaliy yondashuv asosiy afzallik sifatida beriladi.",
      "Texnologik ekotizim bilan yaqin aloqador formatda pozitsiyalanadi."
    ]
  },
  "Namangan davlat universiteti": {
    website: "https://namdu.uz/",
    phone: "+998692288502",
    email: "Rasmiy saytda bo'limlar kesimida beriladi",
    address: "Namangan viloyati, Uzbekistan",
    facts: [
      "Rasmiy saytda fakultetlar, kafedralar, bakalavriat, magistratura va sirtqi ta'lim bo'limlari mavjud.",
      "Qabul, doktorantura va xorijiy abituriyentlar uchun alohida sahifalar bor.",
      "NamDU rasmiy sahifasida 'Green University' va kengash bo'limlari ham ko'rsatilgan."
    ]
  },
  "Andijon davlat universiteti": {
    website: "https://adu.uz/",
    phone: "Rasmiy saytda aniqlashtiriladi",
    email: "Rasmiy saytda aniqlashtiriladi",
    address: "Andijon viloyati, Uzbekistan",
    facts: [
      "Andijon viloyatidagi asosiy davlat universitetlaridan biri.",
      "Klassik ta'lim yo'nalishlari va hududiy talabalar oqimi bilan tanilgan.",
      "Public sahifalarda fakultetlar va qabul ma'lumotlari keng yoritiladi."
    ]
  },
  "Buxoro davlat universiteti": {
    website: "https://buxdu.uz/",
    phone: "Rasmiy saytda aniqlashtiriladi",
    email: "Rasmiy saytda aniqlashtiriladi",
    address: "Buxoro viloyati, Uzbekistan",
    facts: [
      "Buxoro hududidagi eng muhim davlat oliygohlaridan biri hisoblanadi.",
      "Gumanitar, tabiiy va ijtimoiy fanlar yo'nalishlari bo'yicha keng qamrovga ega.",
      "Hududiy abituriyentlar orasida eng ko'p tanlanadigan universitetlardan biri."
    ]
  },
  "O'zMU": {
    website: "https://nuu.uz/",
    phone: "Rasmiy saytda aniqlashtiriladi",
    email: "Rasmiy saytda aniqlashtiriladi",
    address: "Toshkent shahri, Uzbekistan",
    facts: [
      "O'zbekiston Milliy universiteti mamlakatdagi eng yirik va nufuzli klassik universitetlardan biri.",
      "Fundamental fanlar va ko'plab bakalavr-magistratura yo'nalishlarini qamrab oladi.",
      "Toshkentdagi markaziy davlat universitetlaridan biri sifatida tanilgan."
    ]
  }
};

function readUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
}

function readCollection(key) {
  return JSON.parse(localStorage.getItem(key) || "[]");
}

function saveCollection(key, items) {
  localStorage.setItem(key, JSON.stringify(items));
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function readSession() {
  return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
}

function saveSession(user) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

function isLoginPage() {
  const path = window.location.pathname.toLowerCase();
  return path.endsWith("/login.html") || path.endsWith("login.html");
}

function enforceAuthGate() {
  if (isLoginPage()) {
    return;
  }

  if (!readSession()) {
    window.location.href = "login.html";
  }
}

function setActiveTab(tabName) {
  authTabs.forEach((tab) => {
    tab.classList.toggle("is-active", tab.dataset.tab === tabName);
  });

  authForms.forEach((form) => {
    form.classList.toggle("is-active", form.dataset.form === tabName);
  });
}

function updateAuthUi() {
  const session = readSession();

  if (session) {
    if (loginLink) {
      loginLink.style.display = "none";
    }
    if (adminLink) {
      adminLink.style.display = session.email === ADMIN_EMAIL ? "inline-flex" : "none";
    }
    if (userPill) {
      userPill.textContent = session.name;
    }
    if (authStatus) {
      authStatus.textContent = `${session.name} sifatida kirilgan. Email: ${session.email}`;
    }
    if (logoutBtn) {
      logoutBtn.style.display = "inline-flex";
    }
    return;
  }

  if (loginLink) {
    loginLink.style.display = "inline-flex";
  }
  if (adminLink) {
    adminLink.style.display = "none";
  }
  if (userPill) {
    userPill.textContent = "";
  }
  if (authStatus) {
    authStatus.textContent = "Hozircha tizimga kirilmagan.";
  }
  if (logoutBtn) {
    logoutBtn.style.display = "none";
  }
}

function applyTheme(theme) {
  body.classList.toggle("dark", theme === "dark");
  localStorage.setItem(THEME_KEY, theme);
}

function filterUniversities() {
  if (!searchInput || !uniCards.length) {
    return;
  }

  const activeType = document.querySelector(".type-tab.is-active")?.dataset.type || "all";
  const activeRegion = document.querySelector(".region-chip.is-active")?.dataset.region || "all";
  const query = searchInput.value.trim().toLowerCase();

  uniCards.forEach((card) => {
    const typeMatch = activeType === "all" || card.dataset.type === activeType;
    const regionMatch = activeRegion === "all" || card.dataset.region === activeRegion;
    const textMatch = !query || card.dataset.search.includes(query);

    card.classList.toggle("is-hidden", !(typeMatch && regionMatch && textMatch));
  });
}

function normalizeText(value = "") {
  return value
    .toString()
    .toLowerCase()
    .replace(/o['`‘’]?/g, "o")
    .replace(/g['`‘’]?/g, "g")
    .replace(/sh/g, "sh")
    .replace(/ch/g, "ch")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function levenshteinDistance(left, right) {
  const leftValue = normalizeText(left);
  const rightValue = normalizeText(right);

  if (leftValue === rightValue) {
    return 0;
  }

  if (!leftValue.length) {
    return rightValue.length;
  }

  if (!rightValue.length) {
    return leftValue.length;
  }

  const matrix = Array.from({ length: leftValue.length + 1 }, () => []);

  for (let row = 0; row <= leftValue.length; row += 1) {
    matrix[row][0] = row;
  }

  for (let column = 0; column <= rightValue.length; column += 1) {
    matrix[0][column] = column;
  }

  for (let row = 1; row <= leftValue.length; row += 1) {
    for (let column = 1; column <= rightValue.length; column += 1) {
      const substitutionCost = leftValue[row - 1] === rightValue[column - 1] ? 0 : 1;
      matrix[row][column] = Math.min(
        matrix[row - 1][column] + 1,
        matrix[row][column - 1] + 1,
        matrix[row - 1][column - 1] + substitutionCost
      );
    }
  }

  return matrix[leftValue.length][rightValue.length];
}

function getRegionLabel(regionId) {
  return REGION_LABELS[regionId] || "Hudud ko'rsatilmagan";
}

function getUniversityName(item) {
  return item.name_uz || item.name_en || "Noma'lum universitet";
}

function getUniversityRegion(item) {
  return item.region_name || getRegionLabel(item.region_id);
}

function getOwnershipLabel(ownershipId) {
  return OWNERSHIP_LABELS[ownershipId] || "Boshqa";
}

function getOrgTypeLabel(orgTypeId) {
  return ORG_TYPE_LABELS[orgTypeId] || "Oliy ta'lim muassasasi";
}

function buildAbtUniversityUrl(item) {
  if (item.abt_url) {
    return item.abt_url;
  }

  const slug = (item.name_uz || "")
    .toLowerCase()
    .replace(/["']/g, "")
    .replace(/oʻ|o‘|o'/g, "o")
    .replace(/gʻ|g‘|g'/g, "g")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return `https://abt.uz/university/view?slug=${slug}&year=2024`;
}

function setupTopbarScrollBehavior() {
  if (!topbar) {
    return;
  }

  let lastScrollY = window.scrollY;

  window.addEventListener("scroll", () => {
    const currentScrollY = window.scrollY;

    if (currentScrollY <= 24) {
      topbar.classList.remove("is-hidden");
      lastScrollY = currentScrollY;
      return;
    }

    if (currentScrollY > lastScrollY + 8) {
      topbar.classList.add("is-hidden");
    } else if (currentScrollY < lastScrollY - 8) {
      topbar.classList.remove("is-hidden");
    }

    lastScrollY = currentScrollY;
  }, { passive: true });
}

function getClosestUniversityMatches(query, items) {
  const normalizedQuery = normalizeText(query);

  if (!normalizedQuery) {
    return [];
  }

  return items
    .map((item) => {
      const nameUz = item.name_uz || "";
      const nameEn = item.name_en || "";
      const normalizedUz = normalizeText(nameUz);
      const normalizedEn = normalizeText(nameEn);
      const startsBoost = normalizedUz.startsWith(normalizedQuery) || normalizedEn.startsWith(normalizedQuery) ? -3 : 0;
      const includesBoost = normalizedUz.includes(normalizedQuery) || normalizedEn.includes(normalizedQuery) ? -2 : 0;
      const distance = Math.min(
        levenshteinDistance(normalizedQuery, normalizedUz),
        nameEn && nameEn !== "-" ? levenshteinDistance(normalizedQuery, normalizedEn) : Number.MAX_SAFE_INTEGER
      );

      return {
        item,
        score: distance + startsBoost + includesBoost,
      };
    })
    .sort((left, right) => left.score - right.score || getUniversityName(left.item).localeCompare(getUniversityName(right.item), "uz"))
    .slice(0, 5)
    .map((entry) => entry.item);
}

function renderRegistrySuggestions(query, exactMatchFound, visibleItems) {
  if (!registrySuggestions) {
    return;
  }

  const normalizedQuery = normalizeText(query);

  if (!normalizedQuery || exactMatchFound || visibleItems.length) {
    registrySuggestions.hidden = true;
    registrySuggestions.innerHTML = "";
    return;
  }

  const suggestions = getClosestUniversityMatches(query, registryUniversities);

  if (!suggestions.length) {
    registrySuggestions.hidden = true;
    registrySuggestions.innerHTML = "";
    return;
  }

  registrySuggestions.innerHTML = `
    <span class="suggestion-label">Shunga yaqin nomlar:</span>
    ${suggestions
      .map(
        (item) => `
          <button type="button" class="suggestion-chip" data-suggestion="${getUniversityName(item)}">
            ${getUniversityName(item)}
          </button>
        `
      )
      .join("")}
  `;
  registrySuggestions.hidden = false;

  registrySuggestions.querySelectorAll(".suggestion-chip").forEach((button) => {
    button.addEventListener("click", () => {
      if (registrySearchInput) {
        registrySearchInput.value = button.dataset.suggestion || "";
      }
      renderRegistryUniversities();
    });
  });
}

function buildRegistryCard(item) {
  const ownership = getOwnershipLabel(item.ownership_form);
  const orgType = getOrgTypeLabel(item.org_type);
  const region = getUniversityRegion(item);
  const websiteText = item.website || "Ko'rsatilmagan";
  const scoreCount = item.score_count || 0;
  const grantMax = item.grant_max ? `${item.grant_max}` : "-";
  const contractMax = item.contract_max ? `${item.contract_max}` : "-";

  return `
    <article class="uni-card registry-card" data-university-id="${item.id}">
      <span class="badge">${ownership}</span>
      <h3>${getUniversityName(item)}</h3>
      <div class="meta-row">
        <span>Turi</span>
        <strong>${orgType}</strong>
      </div>
      <div class="meta-row">
        <span>Hudud</span>
        <strong>${region}</strong>
      </div>
      <div class="meta-row">
        <span>2024 yo'nalish</span>
        <strong>${scoreCount} ta</strong>
      </div>
      <div class="meta-row">
        <span>Eng yuqori grant</span>
        <strong>${grantMax}</strong>
      </div>
      <div class="meta-row">
        <span>Eng yuqori kontrakt</span>
        <strong>${contractMax}</strong>
      </div>
      <p>${item.address || websiteText || "Manzil ko'rsatilmagan."}</p>
      <div class="card-actions">
        <button class="details-btn registry-details-btn" type="button" data-university-id="${item.id}">Batafsil</button>
      </div>
    </article>
  `;
}

function renderModalScores(item) {
  if (!modalScoresBody) {
    return;
  }

  const scores = Array.isArray(item.scores) ? item.scores : [];

  if (!scores.length) {
    modalScoresBody.innerHTML = `
      <tr>
        <td colspan="4">Bu universitet uchun 2024 ballar topilmadi.</td>
      </tr>
    `;
    return;
  }

  modalScoresBody.innerHTML = scores
    .map((score) => `
      <tr>
        <td>
          <strong>${score.direction || "-"}</strong>
          <div class="score-detail">${score.details || "-"}</div>
        </td>
        <td>${score.code || "-"}</td>
        <td>${score.grant || "-"}</td>
        <td>${score.contract || "-"}</td>
      </tr>
    `)
    .join("");
}

function openRegistryUniversityModal(item) {
  if (!detailsModal || !item) {
    return;
  }

  const ownership = getOwnershipLabel(item.ownership_form);
  const orgType = getOrgTypeLabel(item.org_type);
  const region = getUniversityRegion(item);
  const publicData = PUBLIC_UNIVERSITY_DATA[item.name_uz] || PUBLIC_UNIVERSITY_DATA[item.name_en] || {};
  const facts = [
    `Tashkilot turi: ${orgType}`,
    `Mulkchilik shakli: ${ownership}`,
    item.score_count ? `2024 yo'nalishlar soni: ${item.score_count} ta` : "",
    item.grant_max ? `2024 eng yuqori grant: ${item.grant_max}` : "",
    item.contract_max ? `2024 eng yuqori kontrakt: ${item.contract_max}` : "",
    item.telegram ? `Telegram: ${item.telegram}` : "",
    item.instagram ? `Instagram: ${item.instagram}` : "",
    item.facebook ? `Facebook: ${item.facebook}` : "",
    item.youtube ? `YouTube: ${item.youtube}` : "",
    item.location ? `Xarita: ${item.location}` : "",
    item.stat_link ? `Statistika/kabinet: ${item.stat_link}` : "",
    item.licence_pdf_file ? `Litsenziya fayli mavjud` : "",
    ...(publicData.facts || []),
  ].filter(Boolean);

  modalTitle.textContent = getUniversityName(item);
  modalType.textContent = `${orgType} / ${ownership}`;
  modalRegion.textContent = region;
  modalDirections.textContent = item.score_count ? `${item.score_count} ta yo'nalish mavjud` : "Yo'nalishlar topilmadi";
  modalContract.textContent = item.grant_max && item.contract_max
    ? `Grant: ${item.grant_max} gacha, kontrakt: ${item.contract_max} gacha`
    : "2024 grant va kontraktlar jadvalda ko'rsatiladi";
  modalAcceptance.textContent = "Qabul muddati rasmiy e'lonlar asosida yangilanadi";
  modalDescription.textContent = `${getUniversityName(item)} bo'yicha asosiy ochiq ma'lumotlar va 2024 kirish ballari shu oynada jamlandi.`;
  modalExtra.textContent = `Rasmiy manzil: ${item.address || "Ko'rsatilmagan"}`;

  if (modalWebsite) {
    modalWebsite.textContent = item.website || publicData.website || "Ko'rsatilmagan";
    modalWebsite.href = item.website || publicData.website || "#";
  }

  if (modalPhone) {
    modalPhone.textContent = item.phone_number || publicData.phone || "-";
  }

  if (modalEmail) {
    modalEmail.textContent = publicData.email || "Rasmiy saytda ko'rsatiladi";
  }

  if (modalAddress) {
    modalAddress.textContent = item.address || publicData.address || "-";
  }

  if (modalFactsList) {
    modalFactsList.innerHTML = "";
    facts.forEach((fact) => {
      const listItem = document.createElement("li");
      listItem.textContent = fact;
      modalFactsList.appendChild(listItem);
    });
  }

  renderModalScores(item);

  detailsModal.classList.add("is-open");
  detailsModal.setAttribute("aria-hidden", "false");
  body.style.overflow = "hidden";
}

function renderRegistryRegionFilters(items) {
  if (!registryRegionFilters) {
    return;
  }

  const countsByRegion = items.reduce((accumulator, item) => {
    const regionKey = String(item.region_id || "other");
    accumulator[regionKey] = (accumulator[regionKey] || 0) + 1;
    return accumulator;
  }, {});

  const regionButtons = Object.keys(countsByRegion)
    .sort((left, right) => getRegionLabel(Number(left)).localeCompare(getRegionLabel(Number(right)), "uz"))
    .map((regionKey) => {
      const label = getRegionLabel(Number(regionKey));
      return `
        <button
          type="button"
          class="region-chip registry-region-chip${activeRegistryRegion === regionKey ? " is-active" : ""}"
          data-registry-region="${regionKey}">
          ${label} (${countsByRegion[regionKey]})
        </button>
      `;
    })
    .join("");

  registryRegionFilters.innerHTML = `
    <button
      type="button"
      class="region-chip registry-region-chip${activeRegistryRegion === "all" ? " is-active" : ""}"
      data-registry-region="all">
      Barchasi (${items.length})
    </button>
    ${regionButtons}
  `;

  registryRegionFilters.querySelectorAll(".registry-region-chip").forEach((button) => {
    button.addEventListener("click", () => {
      activeRegistryRegion = button.dataset.registryRegion || "all";
      renderRegistryUniversities();
      renderRegistryRegionFilters(registryUniversities);
    });
  });
}

function renderRegistryUniversities() {
  if (!registryGrid) {
    return;
  }

  const query = normalizeText(registrySearchInput?.value || "");
  const regionItems = registryUniversities.filter((item) => (
    activeRegistryRegion === "all" || String(item.region_id) === activeRegistryRegion
  ));

  const exactNameMatches = query
    ? regionItems.filter((item) => (
      normalizeText(item.name_uz) === query || normalizeText(item.name_en) === query
    ))
    : [];

  const filteredItems = (exactNameMatches.length ? exactNameMatches : regionItems).filter((item) => {
    if (exactNameMatches.length) {
      return true;
    }

    const regionMatch = activeRegistryRegion === "all" || String(item.region_id) === activeRegistryRegion;
    const searchableText = normalizeText([
      item.name_uz,
      item.name_en,
      item.address,
      getUniversityRegion(item),
      getOwnershipLabel(item.ownership_form),
      getOrgTypeLabel(item.org_type),
    ].join(" "));
    const textMatch = !query || searchableText.includes(query);

    return regionMatch && textMatch;
  });

  registryGrid.innerHTML = filteredItems.map(buildRegistryCard).join("");
  renderRegistrySuggestions(registrySearchInput?.value || "", exactNameMatches.length > 0, filteredItems);

  if (registryCount) {
    registryCount.textContent = `${filteredItems.length} / ${registryUniversities.length}`;
  }

  if (registryEmptyState) {
    registryEmptyState.hidden = filteredItems.length !== 0;
  }
}

function loadRegistryUniversities() {
  if (!registryGrid) {
    return;
  }

  const sourceData = Array.isArray(window.ABT_UNIVERSITIES) && window.ABT_UNIVERSITIES.length
    ? window.ABT_UNIVERSITIES
    : window.UNIVERSITIES_DATA;

  if (!Array.isArray(sourceData) || !sourceData.length) {
    registryGrid.innerHTML = `
      <article class="feature-card news-card">
        <span class="badge">Xatolik</span>
        <h3>Universitetlar ro'yxatini ochib bo'lmadi</h3>
        <p>ABT universitetlar fayli topilmadi.</p>
      </article>
    `;
    if (registryCount) {
      registryCount.textContent = "Xatolik";
    }
    return;
  }

  registryUniversities = [...sourceData];
  registryUniversities.sort((left, right) => getUniversityName(left).localeCompare(getUniversityName(right), "uz"));

  const urlParams = new URLSearchParams(window.location.search);
  const initialQuery = urlParams.get("q");
  if (initialQuery && registrySearchInput) {
    registrySearchInput.value = initialQuery;
  }

  renderRegistryRegionFilters(registryUniversities);
  renderRegistryUniversities();
}

function submitHomeSearch() {
  if (!searchInput) {
    return;
  }

  const query = searchInput.value.trim();
  const targetUrl = query
    ? `universities.html?q=${encodeURIComponent(query)}`
    : "universities.html";

  window.location.href = targetUrl;
}

function setupRevealAnimations() {
  const revealItems = document.querySelectorAll(".reveal");

  if (!revealItems.length) {
    return;
  }

  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  revealItems.forEach((item) => observer.observe(item));
}

function openUniversityModal(card) {
  if (!detailsModal) {
    return;
  }

  modalTitle.textContent = card.dataset.title || "-";
  modalType.textContent = card.dataset.typeLabel || "-";
  modalRegion.textContent = card.dataset.regionLabel || "-";
  modalDirections.textContent = card.dataset.directions || "-";
  modalContract.textContent = card.dataset.contract || "-";
  modalAcceptance.textContent = card.dataset.acceptance || "-";
  modalDescription.textContent = card.dataset.description || "";
  modalExtra.textContent = card.dataset.extra || "";
  const publicData = PUBLIC_UNIVERSITY_DATA[card.dataset.title] || {};

  if (modalWebsite) {
    modalWebsite.textContent = publicData.website || "-";
    modalWebsite.href = publicData.website || "#";
  }

  if (modalPhone) {
    modalPhone.textContent = publicData.phone || "-";
  }

  if (modalEmail) {
    modalEmail.textContent = publicData.email || "-";
  }

  if (modalAddress) {
    modalAddress.textContent = publicData.address || "-";
  }

  if (modalFactsList) {
    modalFactsList.innerHTML = "";
    (publicData.facts || []).forEach((fact) => {
      const item = document.createElement("li");
      item.textContent = fact;
      modalFactsList.appendChild(item);
    });
  }

  detailsModal.classList.add("is-open");
  detailsModal.setAttribute("aria-hidden", "false");
  body.style.overflow = "hidden";
}

function closeUniversityModal() {
  if (!detailsModal) {
    return;
  }

  detailsModal.classList.remove("is-open");
  detailsModal.setAttribute("aria-hidden", "true");
  body.style.overflow = "";
}

function formatNewsDate(dateValue) {
  const parsed = new Date(dateValue);

  if (Number.isNaN(parsed.getTime())) {
    return "Sana mavjud emas";
  }

  return parsed.toLocaleString("uz-UZ", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function stripHtml(value = "") {
  return value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function renderNewsCards(items) {
  if (!newsFeed) {
    return;
  }

  if (!items.length) {
    newsFeed.innerHTML = `
      <article class="feature-card news-card">
        <span class="badge">Yangilik topilmadi</span>
        <h3>Hozircha yangiliklar kelmadi</h3>
        <p>Internet aloqasi yoki feed manbasi bilan bog'liq muammo bo'lishi mumkin.</p>
      </article>
    `;
    return;
  }

  newsFeed.innerHTML = items
    .map((item) => {
      const title = item.title || "Nomsiz yangilik";
      const source = item.sourceLabel || "Manba";
      const summary = stripHtml(item.description || item.content || "").slice(0, 180) || "Qisqacha tavsif mavjud emas.";
      const link = item.link || "#";
      const dateLabel = formatNewsDate(item.pubDate);

      return `
        <article class="feature-card news-card">
          <span class="badge">${source}</span>
          <h3>${title}</h3>
          <div class="news-meta">${dateLabel}</div>
          <p>${summary}${summary.length >= 180 ? "..." : ""}</p>
          <a class="news-link" href="${link}" target="_blank" rel="noreferrer">To'liq o'qish</a>
        </article>
      `;
    })
    .join("");
}

function renderManualNews() {
  if (!manualNewsFeed) {
    return;
  }

  const items = readCollection(MANUAL_NEWS_KEY);

  if (!items.length) {
    manualNewsFeed.hidden = true;
    manualNewsFeed.innerHTML = "";
    return;
  }

  manualNewsFeed.hidden = false;
  manualNewsFeed.innerHTML = items
    .slice()
    .reverse()
    .map((item) => `
      <article class="feature-card news-card">
        <span class="badge">${item.source || "University"}</span>
        <h3>${item.title}</h3>
        <div class="news-meta">${formatNewsDate(item.pubDate || new Date().toISOString())}</div>
        <p>${item.description}</p>
        <a class="news-link" href="${item.link}" target="_blank" rel="noreferrer">To'liq o'qish</a>
      </article>
    `)
    .join("");
}

function renderManualContests() {
  if (!manualContestsFeed || !manualContestsHead) {
    return;
  }

  const items = readCollection(MANUAL_CONTESTS_KEY);
  const hasItems = items.length > 0;
  manualContestsFeed.hidden = !hasItems;
  manualContestsHead.hidden = !hasItems;

  if (!hasItems) {
    manualContestsFeed.innerHTML = "";
    return;
  }

  manualContestsFeed.innerHTML = items
    .slice()
    .reverse()
    .map((item) => `
      <article class="feature-card contest-card">
        <span class="badge recommend">${item.badge}</span>
        <h3>${item.title}</h3>
        <div class="meta-row"><span>Format</span><strong>${item.format}</strong></div>
        <div class="meta-row"><span>Info</span><strong>${item.meta}</strong></div>
        <p>${item.description}</p>
        <a class="primary-link contest-link" href="${item.link}" target="_blank" rel="noreferrer">Qatnashish</a>
      </article>
    `)
    .join("");
}

function renderManualScores() {
  if (!manualScoresFeed || !manualScoresHead) {
    return;
  }

  const items = readCollection(MANUAL_SCORES_KEY);
  const hasItems = items.length > 0;
  manualScoresFeed.hidden = !hasItems;
  manualScoresHead.hidden = !hasItems;

  if (!hasItems) {
    manualScoresFeed.innerHTML = "";
    return;
  }

  manualScoresFeed.innerHTML = items
    .slice()
    .reverse()
    .map((item) => `
      <article class="feature-card">
        <span class="badge">${item.badge}</span>
        <h3>${item.title}</h3>
        <div class="meta-row"><span>Yo'nalish</span><strong>${item.direction}</strong></div>
        <div class="meta-row"><span>Grant</span><strong>${item.grant}</strong></div>
        <div class="meta-row"><span>Kontrakt</span><strong>${item.contract}</strong></div>
        <p>${item.description}</p>
        <a class="news-link" href="${item.link}" target="_blank" rel="noreferrer">Manba</a>
      </article>
    `)
    .join("");
}

function createRecord(values) {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    ...values,
  };
}

function deleteRecord(key, id) {
  const items = readCollection(key).filter((item) => item.id !== id);
  saveCollection(key, items);
  renderAdminLists();
  renderManualNews();
  renderManualContests();
  renderManualScores();
}

function renderAdminList(target, items, key, titleKey) {
  if (!target) {
    return;
  }

  if (!items.length) {
    target.innerHTML = `<div class="admin-empty">Hozircha ma'lumot qo'shilmagan.</div>`;
    return;
  }

  target.innerHTML = items
    .slice()
    .reverse()
    .map((item) => `
      <article class="admin-item">
        <div>
          <strong>${item[titleKey]}</strong>
          <p>${item.description || item.direction || ""}</p>
        </div>
        <button class="secondary-btn admin-delete-btn" type="button" data-key="${key}" data-id="${item.id}">O'chirish</button>
      </article>
    `)
    .join("");
}

function renderAdminLists() {
  renderAdminList(adminNewsList, readCollection(MANUAL_NEWS_KEY), MANUAL_NEWS_KEY, "title");
  renderAdminList(adminContestsList, readCollection(MANUAL_CONTESTS_KEY), MANUAL_CONTESTS_KEY, "title");
  renderAdminList(adminScoresList, readCollection(MANUAL_SCORES_KEY), MANUAL_SCORES_KEY, "title");

  if (!adminUsersList) {
    return;
  }

  const users = readUsers();

  if (adminUsersCount) {
    adminUsersCount.textContent = `Jami obunachilar: ${users.length}`;
  }

  if (!users.length) {
    adminUsersList.innerHTML = `<div class="admin-empty">Hozircha obunachilar yo'q.</div>`;
    return;
  }

  adminUsersList.innerHTML = users
    .slice()
    .reverse()
    .map((user) => `
      <article class="admin-item">
        <div>
          <strong>${user.name}</strong>
          <p>${user.email}</p>
        </div>
      </article>
    `)
    .join("");
}

function ensureAdminAccess() {
  if (!window.location.pathname.toLowerCase().endsWith("/admin.html") && !window.location.pathname.toLowerCase().endsWith("admin.html")) {
    return;
  }

  const session = readSession();

  if (!session || session.email !== ADMIN_EMAIL) {
    window.location.href = "login.html";
  }
}

function setupAdminForms() {
  if (adminNewsForm) {
    adminNewsForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(adminNewsForm);
      const items = readCollection(MANUAL_NEWS_KEY);
      items.push(createRecord({
        title: formData.get("title"),
        source: formData.get("source"),
        pubDate: new Date(formData.get("date")).toISOString(),
        link: formData.get("link"),
        description: formData.get("description"),
      }));
      saveCollection(MANUAL_NEWS_KEY, items);
      adminNewsForm.reset();
      renderAdminLists();
      renderManualNews();
    });
  }

  if (adminContestForm) {
    adminContestForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(adminContestForm);
      const items = readCollection(MANUAL_CONTESTS_KEY);
      items.push(createRecord({
        title: formData.get("title"),
        badge: formData.get("badge"),
        format: formData.get("format"),
        meta: formData.get("meta"),
        link: formData.get("link"),
        description: formData.get("description"),
      }));
      saveCollection(MANUAL_CONTESTS_KEY, items);
      adminContestForm.reset();
      renderAdminLists();
      renderManualContests();
    });
  }

  if (adminScoreForm) {
    adminScoreForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(adminScoreForm);
      const items = readCollection(MANUAL_SCORES_KEY);
      items.push(createRecord({
        badge: formData.get("badge"),
        title: formData.get("title"),
        direction: formData.get("direction"),
        grant: formData.get("grant"),
        contract: formData.get("contract"),
        link: formData.get("link"),
        description: formData.get("description"),
      }));
      saveCollection(MANUAL_SCORES_KEY, items);
      adminScoreForm.reset();
      renderAdminLists();
      renderManualScores();
    });
  }

  [adminNewsList, adminContestsList, adminScoresList].forEach((container) => {
    if (!container) {
      return;
    }

    container.addEventListener("click", (event) => {
      const trigger = event.target.closest(".admin-delete-btn");
      if (!trigger) {
        return;
      }

      deleteRecord(trigger.dataset.key, trigger.dataset.id);
    });
  });
}

async function fetchSingleFeed(feed) {
  const endpoint = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feed.source)}`;
  const response = await fetch(endpoint);

  if (!response.ok) {
    throw new Error(`${feed.label} feed olinmadi`);
  }

  const data = await response.json();
  const items = Array.isArray(data.items) ? data.items : [];

  return items.map((item) => ({
    ...item,
    sourceLabel: feed.label,
  }));
}

async function loadScienceNews() {
  if (!newsFeed) {
    return;
  }

  newsStatusLabel.textContent = "Yangiliklar yuklanmoqda...";

  const results = await Promise.allSettled(UNIVERSITY_NEWS_FEEDS.map(fetchSingleFeed));
  const successfulItems = results
    .filter((result) => result.status === "fulfilled")
    .flatMap((result) => result.value);

  const uniqueItems = successfulItems.filter((item, index, array) => {
    const key = (item.link || item.title || "").trim().toLowerCase();
    return array.findIndex((candidate) => ((candidate.link || candidate.title || "").trim().toLowerCase() === key)) === index;
  });

  uniqueItems.sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate));

  renderNewsCards(uniqueItems.slice(0, 12));

  if (uniqueItems.length) {
    newsStatusLabel.textContent = "So'nggi universitet va qabul yangiliklari yuklandi";
    newsUpdatedAt.textContent = `Oxirgi yangilanish: ${formatNewsDate(new Date().toISOString())}`;
  } else {
    newsStatusLabel.textContent = "Yangiliklarni olishda muammo bo'ldi";
    newsUpdatedAt.textContent = "Feed manbalari bilan ulanishni tekshiring";
  }
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = body.classList.contains("dark") ? "light" : "dark";
    applyTheme(nextTheme);
  });
}

authTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    setActiveTab(tab.dataset.tab);
  });
});

if (signupForm) {
  signupForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("signup-name").value.trim();
    const email = document.getElementById("signup-email").value.trim().toLowerCase();
    const password = document.getElementById("signup-password").value.trim();

    if (password.length < 6) {
      authStatus.textContent = "Parol kamida 6 belgidan iborat bo'lishi kerak.";
      return;
    }

    const users = readUsers();
    const exists = users.some((user) => user.email === email);

    if (exists) {
      authStatus.textContent = "Bu email bilan account allaqachon mavjud.";
      setActiveTab("login");
      return;
    }

    users.push({ name, email, password });
    saveUsers(users);
    saveSession({ name, email });
    signupForm.reset();
    updateAuthUi();
    authStatus.textContent = `${name}, account yaratildi va tizimga kirildi.`;
    window.location.href = "index.html";
  });
}

if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = document.getElementById("login-email").value.trim().toLowerCase();
    const password = document.getElementById("login-password").value.trim();
    const users = readUsers();
    const foundUser = users.find((user) => user.email === email && user.password === password);

    if (!foundUser) {
      authStatus.textContent = "Email yoki parol noto'g'ri.";
      return;
    }

    saveSession({ name: foundUser.name, email: foundUser.email });
    loginForm.reset();
    updateAuthUi();
    authStatus.textContent = `${foundUser.name}, xush kelibsiz.`;
    window.location.href = "index.html";
  });
}

if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem(SESSION_KEY);
    updateAuthUi();
    if (authStatus) {
      authStatus.textContent = "Tizimdan chiqildi.";
    }
    window.location.href = "login.html";
  });
}

typeTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    typeTabs.forEach((item) => item.classList.remove("is-active"));
    tab.classList.add("is-active");
    filterUniversities();
  });
});

regionChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    regionChips.forEach((item) => item.classList.remove("is-active"));
    chip.classList.add("is-active");
    filterUniversities();
  });
});

detailsButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".uni-card");

    if (card) {
      openUniversityModal(card);
    }
  });
});

if (modalClose) {
  modalClose.addEventListener("click", closeUniversityModal);
}

if (detailsModal) {
  detailsModal.addEventListener("click", (event) => {
    if (event.target === detailsModal) {
      closeUniversityModal();
    }
  });
}

if (registryGrid) {
  registryGrid.addEventListener("click", (event) => {
    const trigger = event.target.closest(".registry-details-btn");

    if (!trigger) {
      return;
    }

    const universityId = Number(trigger.dataset.universityId);
    const selectedUniversity = registryUniversities.find((item) => item.id === universityId);

    if (selectedUniversity) {
      openRegistryUniversityModal(selectedUniversity);
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeUniversityModal();
  }
});

if (searchButton) {
  searchButton.addEventListener("click", () => {
    if (registryGrid) {
      renderRegistryUniversities();
      return;
    }

    if (!uniCards.length) {
      submitHomeSearch();
      return;
    }

    filterUniversities();
  });
}

if (searchInput) {
  searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      if (!uniCards.length) {
        submitHomeSearch();
        return;
      }

      filterUniversities();
    }
  });
}

if (refreshNewsButton) {
  refreshNewsButton.addEventListener("click", () => {
    loadScienceNews();
  });
}

if (registrySearchButton) {
  registrySearchButton.addEventListener("click", renderRegistryUniversities);
}

if (registrySearchInput) {
  registrySearchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      renderRegistryUniversities();
    }
  });
}

heroQuickQueries.forEach((button) => {
  button.addEventListener("click", () => {
    if (!searchInput) {
      return;
    }

    searchInput.value = button.dataset.homeQuery || "";
    submitHomeSearch();
  });
});

applyTheme(localStorage.getItem(THEME_KEY) || "light");
enforceAuthGate();
ensureAdminAccess();
updateAuthUi();
filterUniversities();
setupRevealAnimations();
setupTopbarScrollBehavior();
setupAdminForms();
renderAdminLists();
renderManualNews();
renderManualContests();
renderManualScores();

if (newsFeed) {
  loadScienceNews();
  window.setInterval(loadScienceNews, NEWS_REFRESH_MS);
}

if (registryGrid) {
  loadRegistryUniversities();
}
