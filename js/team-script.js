// ===== КОНФИГУРАЦИЯ GOOGLE SHEETS ДЛЯ КОМАНДЫ (АДМИНЫ И АССИСТЕНТЫ) =====
const TEAM_GOOGLE_SHEETS_CONFIG = {
  API_KEY: "AIzaSyAPNoe4hXwejLxnUr04bqEeWZRE7VqJYP4",
  // Вставьте ID вашей новой Google Таблицы (часть ссылки между /d/ и /edit)
  SPREADSHEET_ID: "YOUR_TEAM_SPREADSHEET_ID",
  CACHE_DURATION: 5 * 60 * 1000, // 5 минут кеширования
}

// ===== УТИЛИТЫ ДЛЯ КОНВЕРТАЦИИ GOOGLE DRIVE ССЫЛОК =====
class TeamGoogleDriveConverter {
  static extractFileId(url) {
    if (!url || typeof url !== "string") return null

    const patterns = [
      /\/file\/d\/([a-zA-Z0-9-_]+)/,
      /id=([a-zA-Z0-9-_]+)/,
      /\/d\/([a-zA-Z0-9-_]+)/,
      /drive\.google\.com\/open\?id=([a-zA-Z0-9-_]+)/,
      /drive\.google\.com\/file\/d\/([a-zA-Z0-9-_]+)\/view/,
      /drive\.google\.com\/uc\?id=([a-zA-Z0-9-_]+)/,
    ]

    for (const pattern of patterns) {
      const match = url.match(pattern)
      if (match) return match[1]
    }
    return null
  }

  static convertToThumbnail(url, size = "w800") {
    const fileId = this.extractFileId(url)
    if (!fileId) return url
    return `https://drive.google.com/thumbnail?id=${fileId}&sz=${size}`
  }

  static convertToDirectUrl(url) {
    const fileId = this.extractFileId(url)
    if (!fileId) return url
    return `https://drive.google.com/uc?export=view&id=${fileId}`
  }
}

// ===== ПЕРЕВОДЫ ДЛЯ СТРАНИЦЫ КОМАНДЫ =====
window.translations_team = {
  ru: {
    team_page_title: "Команда - Nelly dental clinic",
    address: "Улы Дала, 35, Город Астана",
    schedule: "Пн-Пт 10:00-19:00  Сб, Вс 10:00-16:00",
    nav_home: "ГЛАВНАЯ",
    nav_prices: "ЦЕНЫ",
    nav_cases: "КЕЙСЫ",
    nav_doctors: "ВРАЧИ",
    nav_team: "КОМАНДА",
    nav_contacts: "КОНТАКТЫ",
    nav_reviews: "ОТЗЫВЫ",
    nav_media: "МЕДИА",
    team_hero_title_part1: "НАША",
    team_hero_title_part2: "КОМАНДА",
    team_hero_title_accent: "администраторы и ассистенты",
    team_hero_subtitle:
      "Внимательные администраторы и опытные ассистенты стоматологов, которые заботятся о вашем комфорте с первой минуты визита.",
    team_stat_members: "Сотрудников",
    team_stat_roles: "Направлений",
    team_stat_care: "Забота о пациентах",
    team_scroll_btn: "Познакомиться с командой",
    team_showcase_title: "Наша команда",
    team_showcase_subtitle: "Забота и внимание к каждому пациенту",
    team_feature_admins_title: "Администраторы",
    team_feature_admins_desc: "Удобная запись и сопровождение",
    team_feature_assistants_title: "Ассистенты",
    team_feature_assistants_desc: "Слаженная работа в 4 руки",
    team_feature_comfort_title: "Комфорт",
    team_feature_comfort_desc: "Дружелюбная атмосфера",
    team_status_loading: "Загрузка информации о команде...",
    team_status_success: "Информация о команде актуальна",
    team_status_error: "Ошибка загрузки информации о команде",
    team_status_not_configured: "Ожидается подключение Google Таблицы для команды",
    team_last_update_label: "Обновлено:",
    team_filter_title: "Администраторы и ассистенты",
    team_filter_subtitle: "Выберите категорию, чтобы познакомиться с сотрудниками клиники",
    team_filter_all: "Вся команда",
    team_loading_text: "Загружаем информацию о команде...",
    role_default: "Сотрудник клиники",
    card_view_details: "Подробнее",
    card_contact_btn: "Написать",
    card_default_description: "Заботливый сотрудник Nelly dental clinic, всегда готовый помочь пациентам.",
    card_stat_experience: "опыта",
    card_stat_care: "Забота и сервис",
    team_modal_contact_btn: "Написать в WhatsApp",
    team_modal_about: "О сотруднике",
    modal_experience_label: "Стаж:",
    empty_title: "Сотрудники не найдены",
    empty_text: "В этой категории пока нет сотрудников.",
    not_configured_title: "Скоро здесь появится наша команда",
    not_configured_text: "Мы скоро добавим информацию о наших администраторах и ассистентах.",
    error_title: "Ошибка загрузки данных",
    error_retry: "Попробовать снова",
    whatsapp_message: "Здравствуйте! Хочу записаться на приём в Nelly dental clinic.",
    footer_description: "Стоматология 5 звезд",
    footer_navigation: "Навигация",
    footer_social: "Мы в соцсетях",
    copyright: "© 2025 Nelly dental clinic. Все права защищены.",
  },
  kz: {
    team_page_title: "Команда - Nelly dental clinic",
    address: "Ұлы Дала, 35, Астана қаласы",
    schedule: "Дс-Жм 10:00-19:00  Сб, Жс 10:00-16:00",
    nav_home: "БАСТЫ БЕТ",
    nav_prices: "БАҒАЛАР",
    nav_cases: "КЕЙСТЕР",
    nav_doctors: "ДӘРІГЕРЛЕР",
    nav_team: "КОМАНДА",
    nav_contacts: "БАЙЛАНЫС",
    nav_reviews: "ПІКІРЛЕР",
    nav_media: "МЕДИА",
    team_hero_title_part1: "БІЗДІҢ",
    team_hero_title_part2: "КОМАНДА",
    team_hero_title_accent: "әкімшілер мен ассистенттер",
    team_hero_subtitle:
      "Алғашқы минуттан бастап сіздің жайлылығыңызға қамқорлық жасайтын мұқият әкімшілер мен тәжірибелі стоматолог ассистенттері.",
    team_stat_members: "Қызметкерлер",
    team_stat_roles: "Бағыттар",
    team_stat_care: "Пациенттерге қамқорлық",
    team_scroll_btn: "Командамен танысу",
    team_showcase_title: "Біздің команда",
    team_showcase_subtitle: "Әрбір пациентке қамқорлық пен ілтипат",
    team_feature_admins_title: "Әкімшілер",
    team_feature_admins_desc: "Ыңғайлы жазылу және сүйемелдеу",
    team_feature_assistants_title: "Ассистенттер",
    team_feature_assistants_desc: "4 қолмен үйлесімді жұмыс",
    team_feature_comfort_title: "Жайлылық",
    team_feature_comfort_desc: "Достық атмосфера",
    team_status_loading: "Команда туралы ақпарат жүктелуде...",
    team_status_success: "Команда туралы ақпарат өзекті",
    team_status_error: "Команда туралы ақпаратты жүктеу қатесі",
    team_status_not_configured: "Команда үшін Google Кестесін қосу күтілуде",
    team_last_update_label: "Жаңартылды:",
    team_filter_title: "Әкімшілер мен ассистенттер",
    team_filter_subtitle: "Клиника қызметкерлерімен танысу үшін санатты таңдаңыз",
    team_filter_all: "Барлық команда",
    team_loading_text: "Команда туралы ақпарат жүктелуде...",
    role_default: "Клиника қызметкері",
    card_view_details: "Толығырақ",
    card_contact_btn: "Жазу",
    card_default_description: "Пациенттерге әрқашан көмектесуге дайын Nelly dental clinic қызметкері.",
    card_stat_experience: "тәжірибе",
    card_stat_care: "Қамқорлық және сервис",
    team_modal_contact_btn: "WhatsApp-қа жазу",
    team_modal_about: "Қызметкер туралы",
    modal_experience_label: "Өтілі:",
    empty_title: "Қызметкерлер табылмады",
    empty_text: "Бұл санатта әзірге қызметкерлер жоқ.",
    not_configured_title: "Жақында біздің команда осында пайда болады",
    not_configured_text: "Біз жақында әкімшілеріміз бен ассистенттеріміз туралы ақпаратты қосамыз.",
    error_title: "Деректерді жүктеу қатесі",
    error_retry: "Қайталау",
    whatsapp_message: "Сәлеметсіз бе! Nelly dental clinic-ке қабылдауға жазылғым келеді.",
    footer_description: "5 жұлдызды стоматология",
    footer_navigation: "Навигация",
    footer_social: "Біз әлеуметтік желілерде",
    copyright: "© 2025 Nelly dental clinic. Барлық құқықтар қорғалған.",
  },
  en: {
    team_page_title: "Team - Nelly dental clinic",
    address: "Uly Dala, 35, Astana City",
    schedule: "Mon-Fri 10:00-19:00  Sat, Sun 10:00-16:00",
    nav_home: "HOME",
    nav_prices: "PRICES",
    nav_cases: "CASES",
    nav_doctors: "DOCTORS",
    nav_team: "TEAM",
    nav_contacts: "CONTACTS",
    nav_reviews: "REVIEWS",
    nav_media: "MEDIA",
    team_hero_title_part1: "OUR",
    team_hero_title_part2: "TEAM",
    team_hero_title_accent: "administrators and assistants",
    team_hero_subtitle:
      "Attentive administrators and experienced dental assistants who care about your comfort from the very first minute of your visit.",
    team_stat_members: "Team members",
    team_stat_roles: "Roles",
    team_stat_care: "Patient care",
    team_scroll_btn: "Meet the team",
    team_showcase_title: "Our Team",
    team_showcase_subtitle: "Care and attention for every patient",
    team_feature_admins_title: "Administrators",
    team_feature_admins_desc: "Convenient booking and guidance",
    team_feature_assistants_title: "Assistants",
    team_feature_assistants_desc: "Seamless four-handed dentistry",
    team_feature_comfort_title: "Comfort",
    team_feature_comfort_desc: "Welcoming atmosphere",
    team_status_loading: "Loading team information...",
    team_status_success: "Team information is up to date",
    team_status_error: "Error loading team information",
    team_status_not_configured: "Waiting for Google Sheet connection",
    team_last_update_label: "Updated:",
    team_filter_title: "Administrators & Assistants",
    team_filter_subtitle: "Select a category to meet our clinic staff",
    team_filter_all: "All Team",
    team_loading_text: "Loading team information...",
    role_default: "Clinic Staff",
    card_view_details: "Details",
    card_contact_btn: "Contact",
    card_default_description: "Dedicated Nelly dental clinic team member always ready to help our patients.",
    card_stat_experience: "experience",
    card_stat_care: "Care & service",
    team_modal_contact_btn: "Message on WhatsApp",
    team_modal_about: "About",
    modal_experience_label: "Experience:",
    empty_title: "No team members found",
    empty_text: "There are no team members in this category yet.",
    not_configured_title: "Our team is coming soon",
    not_configured_text: "We will soon add information about our administrators and assistants.",
    error_title: "Error loading data",
    error_retry: "Try again",
    whatsapp_message: "Hello! I would like to book an appointment at Nelly dental clinic.",
    footer_description: "5-star dentistry",
    footer_navigation: "Navigation",
    footer_social: "Follow us",
    copyright: "© 2025 Nelly dental clinic. All rights reserved.",
  },
}

// ===== ОСНОВНОЙ КЛАСС ДЛЯ УПРАВЛЕНИЯ СТРАНИЦЕЙ КОМАНДЫ =====
class TeamPageManager {
  constructor() {
    this.teamData = []
    this.roles = new Set()
    this.currentFilter = "all"
    this.lastUpdateTime = null
    this.isLoading = false
    this.imageSize = "w800"
    this.currentLanguage = localStorage.getItem("selectedLanguage") || "ru"
    this.translations = window.translations_team

    this.init()
  }

  async init() {
    this.initLanguageSwitcher()
    this.applyTranslations(this.currentLanguage)
    this.initMobileMenu()
    this.initFilters()
    this.initModal()
    await this.loadTeamData()
  }

  // ===== ПЕРЕКЛЮЧАТЕЛЬ ЯЗЫКОВ =====
  initLanguageSwitcher() {
    const langBtns = document.querySelectorAll(".lang-btn, .mobile-lang-btn")
    const updateActiveBtns = (lang) => {
      langBtns.forEach((btn) => {
        btn.classList.toggle("active", btn.getAttribute("data-lang") === lang)
      })
    }

    updateActiveBtns(this.currentLanguage)

    langBtns.forEach((btn) => {
      btn.addEventListener("click", async () => {
        const newLang = btn.getAttribute("data-lang")
        if (newLang && newLang !== this.currentLanguage) {
          this.currentLanguage = newLang
          localStorage.setItem("selectedLanguage", newLang)
          updateActiveBtns(newLang)
          this.applyTranslations(newLang)
          await this.loadTeamData()
        }
      })
    })
  }

  applyTranslations(lang) {
    const dict = this.translations[lang] || this.translations.ru
    document.documentElement.lang = lang
    document.querySelectorAll("[data-translate]").forEach((el) => {
      const key = el.getAttribute("data-translate")
      if (dict[key]) {
        el.textContent = dict[key]
      }
    })
  }

  getSheetName(lang) {
    switch (lang) {
      case "kz":
        return "Команда_kz"
      case "en":
        return "Команда_en"
      case "ru":
      default:
        return "Команда"
    }
  }

  // ===== ЗАГРУЗКА ДАННЫХ ИЗ GOOGLE SHEETS =====
  async loadTeamData() {
    if (this.isLoading) return

    if (
      !TEAM_GOOGLE_SHEETS_CONFIG.SPREADSHEET_ID ||
      TEAM_GOOGLE_SHEETS_CONFIG.SPREADSHEET_ID === "YOUR_TEAM_SPREADSHEET_ID"
    ) {
      this.updateLoadingStatus("not_configured")
      this.renderNotConfigured()
      return
    }

    this.isLoading = true
    this.updateLoadingStatus("loading")

    try {
      const sheetName = this.getSheetName(this.currentLanguage)
      let values = await this.fetchSheetValues(sheetName)

      // Если листа для KZ/EN пока нет — пробуем основной лист «Команда»
      if (!values && sheetName !== "Команда") {
        values = await this.fetchSheetValues("Команда")
      }

      if (values && values.length > 0) {
        this.processTeamData(values)
        this.lastUpdateTime = new Date()
        this.updateLoadingStatus("success")
        this.renderTeam()
        this.updateFilters()
        this.updateStats()
      } else {
        this.teamData = []
        this.roles.clear()
        this.updateLoadingStatus("success")
        this.renderTeam()
        this.updateFilters()
        this.updateStats()
      }
    } catch (error) {
      console.error("Ошибка загрузки данных команды:", error)
      this.updateLoadingStatus("error")
      this.renderError(error.message)
    } finally {
      this.isLoading = false
    }
  }

  async fetchSheetValues(sheetName) {
    const range = encodeURIComponent(`${sheetName}!A:E`)
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${TEAM_GOOGLE_SHEETS_CONFIG.SPREADSHEET_ID}/values/${range}?key=${TEAM_GOOGLE_SHEETS_CONFIG.API_KEY}`
    const response = await fetch(url)

    if (!response.ok) {
      if (sheetName !== "Команда" && response.status === 400) {
        return null
      }
      const errorText = await response.text()
      throw new Error(`HTTP ${response.status}: ${errorText}`)
    }

    const data = await response.json()
    return data.values || []
  }

  // ===== ОБРАБОТКА ДАННЫХ =====
  // A: ФИО, B: Стаж (необяз.), C: Должность (Администратор / Ассистент), D: Фото (URL / Google Drive), E: Описание (необяз.)
  processTeamData(values) {
    this.teamData = []
    this.roles.clear()

    for (let i = 1; i < values.length; i++) {
      const row = values[i]
      if (!row || !row.some((cell) => cell && cell.toString().trim())) continue

      const name = this.cleanText(row[0])
      if (!name) continue

      const experience = this.cleanText(row[1])
      const role = this.cleanText(row[2]) || this.translations[this.currentLanguage].role_default
      const originalPhotoUrl = this.cleanText(row[3]) || "../img/avatar.jpg"
      const photoUrl = TeamGoogleDriveConverter.convertToThumbnail(originalPhotoUrl, this.imageSize)
      const description = this.cleanText(row[4])

      this.teamData.push({
        id: `team_${i + 1}`,
        name,
        experience,
        role,
        photoUrl,
        originalPhotoUrl,
        description,
      })

      this.roles.add(role)
    }
  }

  cleanText(text) {
    return text ? text.toString().trim() : ""
  }

  // ===== РЕНДЕРИНГ КАРТОЧЕК =====
  renderTeam() {
    const container = document.getElementById("teamList")
    if (!container) return

    const dict = this.translations[this.currentLanguage] || this.translations.ru
    const filtered =
      this.currentFilter === "all"
        ? this.teamData
        : this.teamData.filter((m) => m.role.toLowerCase() === this.currentFilter)

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="loading-doctors">
          <i class="fa-solid fa-users" style="font-size: 48px; color: #b589c6; margin-bottom: 16px;"></i>
          <h3>${dict.empty_title}</h3>
          <p>${dict.empty_text}</p>
        </div>
      `
      return
    }

    container.innerHTML = filtered
      .map(
        (member) => `
      <div class="doctor-card-beautiful" data-role="${member.role.toLowerCase()}" data-member-id="${member.id}">
        <div class="doctor-image-beautiful">
          <img src="${member.photoUrl}" alt="${member.name}" loading="lazy" onerror="this.src='../img/avatar.jpg'">
          <div class="doctor-overlay-beautiful">
            <div class="overlay-content-doctors">
              <button class="view-doctor-btn" data-member-id="${member.id}">
                <i class="fa-solid fa-info-circle"></i>
                <span>${dict.card_view_details}</span>
              </button>
              <button class="book-doctor-btn" data-member-name="${member.name}">
                <i class="fa-brands fa-whatsapp"></i>
                <span>${dict.card_contact_btn}</span>
              </button>
            </div>
          </div>
        </div>

        <div class="doctor-content-beautiful">
          <div class="doctor-header-beautiful">
            <h3>${member.name}</h3>
          </div>

          <p class="doctor-position-beautiful">${member.role}</p>

          <p class="doctor-description-beautiful">
            ${member.description || dict.card_default_description}
          </p>

          <div class="doctor-stats-beautiful">
            ${
              member.experience
                ? `
              <div class="stat-item">
                <i class="fa-solid fa-calendar-check"></i>
                <span>${member.experience} ${dict.card_stat_experience}</span>
              </div>
            `
                : ""
            }
            <div class="stat-item">
              <i class="fa-solid fa-heart"></i>
              <span>${dict.card_stat_care}</span>
            </div>
          </div>

          <div class="doctor-actions-beautiful">
            <button class="secondary-btn-doctors view-details-btn" data-member-id="${member.id}">
              <i class="fa-solid fa-info-circle"></i>
              <span>${dict.card_view_details}</span>
            </button>
            <button class="primary-btn-doctors" data-member-name="${member.name}">
              <i class="fa-brands fa-whatsapp"></i>
              <span>${dict.card_contact_btn}</span>
            </button>
          </div>
        </div>
      </div>
    `
      )
      .join("")

    this.initCardListeners()
  }

  initCardListeners() {
    document.querySelectorAll(".view-doctor-btn, .view-details-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation()
        const id = btn.getAttribute("data-member-id")
        if (id) this.showMemberDetails(id)
      })
    })

    document.querySelectorAll(".book-doctor-btn, .primary-btn-doctors").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation()
        this.openWhatsApp()
      })
    })
  }

  // ===== ФИЛЬТРЫ =====
  initFilters() {
    const filterContainer = document.getElementById("teamFilterButtons")
    if (!filterContainer) return

    filterContainer.addEventListener("click", (e) => {
      const btn = e.target.closest(".doctors-filter-btn")
      if (!btn) return

      filterContainer.querySelectorAll(".doctors-filter-btn").forEach((b) => b.classList.remove("active"))
      btn.classList.add("active")

      this.currentFilter = btn.getAttribute("data-filter") || "all"
      this.renderTeam()
    })
  }

  updateFilters() {
    const filterContainer = document.getElementById("teamFilterButtons")
    if (!filterContainer) return

    const dict = this.translations[this.currentLanguage] || this.translations.ru
    const roleCounts = new Map()

    this.teamData.forEach((m) => {
      const key = m.role.toLowerCase()
      if (!roleCounts.has(key)) {
        roleCounts.set(key, { label: m.role, count: 0 })
      }
      roleCounts.get(key).count++
    })

    let html = `
      <button class="doctors-filter-btn ${this.currentFilter === "all" ? "active" : ""}" data-filter="all">
        <i class="fa-solid fa-users"></i>
        <span>${dict.team_filter_all}</span>
        <div class="filter-count" id="allTeamCount">${this.teamData.length}</div>
      </button>
    `

    roleCounts.forEach(({ label, count }, key) => {
      const icon = key.includes("админ") || key.includes("admin") || key.includes("әкімші")
        ? "fa-headset"
        : "fa-user-nurse"
      html += `
        <button class="doctors-filter-btn ${this.currentFilter === key ? "active" : ""}" data-filter="${key}">
          <i class="fa-solid ${icon}"></i>
          <span>${label}</span>
          <div class="filter-count">${count}</div>
        </button>
      `
    })

    filterContainer.innerHTML = html
  }

  updateStats() {
    const countEl = document.getElementById("teamCount")
    const rolesEl = document.getElementById("teamRolesCount")
    if (countEl) countEl.textContent = this.teamData.length
    if (rolesEl) rolesEl.textContent = this.roles.size
  }

  // ===== МОДАЛЬНОЕ ОКНО =====
  initModal() {
    const overlay = document.getElementById("teamModalOverlay")
    const closeBtn = document.getElementById("teamModalClose")
    const contactBtn = document.getElementById("modalContactBtn")

    const closeModal = () => {
      overlay?.classList.remove("active")
      document.body.style.overflow = ""
    }

    closeBtn?.addEventListener("click", closeModal)
    overlay?.addEventListener("click", (e) => {
      if (e.target === overlay) closeModal()
    })
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal()
    })
    contactBtn?.addEventListener("click", () => this.openWhatsApp())
  }

  showMemberDetails(memberId) {
    const member = this.teamData.find((m) => m.id === memberId)
    if (!member) return

    const dict = this.translations[this.currentLanguage] || this.translations.ru

    const photo = document.getElementById("modalMemberPhoto")
    photo.src = member.photoUrl
    photo.alt = member.name
    photo.onerror = () => {
      photo.src = "../img/avatar.jpg"
    }

    document.getElementById("modalMemberName").textContent = member.name
    document.getElementById("modalMemberRole").textContent = member.role
    document.getElementById("modalMemberExperience").textContent = member.experience
      ? `${dict.modal_experience_label} ${member.experience}`
      : ""
    document.getElementById("modalMemberDescription").textContent =
      member.description || dict.card_default_description

    document.getElementById("teamModalOverlay").classList.add("active")
    document.body.style.overflow = "hidden"
  }

  openWhatsApp() {
    const dict = this.translations[this.currentLanguage] || this.translations.ru
    const encodedMessage = encodeURIComponent(dict.whatsapp_message)
    window.open(`https://wa.me/77054026181?text=${encodedMessage}`, "_blank")
  }

  // ===== СТАТУСЫ И ОШИБКИ =====
  updateLoadingStatus(status) {
    const statusEl = document.getElementById("teamDataStatus")
    const updateEl = document.getElementById("teamLastUpdate")
    if (!statusEl) return

    const dict = this.translations[this.currentLanguage] || this.translations.ru

    if (status === "loading") {
      statusEl.className = "status-loading"
      statusEl.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> <span>${dict.team_status_loading}</span>`
    } else if (status === "success") {
      statusEl.className = "status-success"
      statusEl.innerHTML = `<i class="fa-solid fa-check-circle"></i> <span>${dict.team_status_success}</span>`
      if (updateEl && this.lastUpdateTime) {
        updateEl.textContent = `${dict.team_last_update_label} ${this.lastUpdateTime.toLocaleTimeString()}`
      }
    } else if (status === "not_configured") {
      const statusSection = statusEl.closest(".doctors-status-section")
      if (statusSection) statusSection.style.display = "none"
    } else {
      statusEl.className = "status-error"
      statusEl.innerHTML = `<i class="fa-solid fa-exclamation-triangle"></i> <span>${dict.team_status_error}</span>`
    }
  }

  renderNotConfigured() {
    const container = document.getElementById("teamList")
    if (!container) return
    const dict = this.translations[this.currentLanguage] || this.translations.ru

    container.innerHTML = `
      <div class="loading-doctors">
        <i class="fa-solid fa-users" style="font-size: 48px; color: #b589c6; margin-bottom: 16px;"></i>
        <h3>${dict.not_configured_title}</h3>
        <p>${dict.not_configured_text}</p>
      </div>
    `
  }

  renderError(message) {
    const container = document.getElementById("teamList")
    if (!container) return
    const dict = this.translations[this.currentLanguage] || this.translations.ru

    container.innerHTML = `
      <div class="loading-doctors">
        <i class="fa-solid fa-exclamation-triangle" style="font-size: 48px; color: #e74c3c; margin-bottom: 16px;"></i>
        <h3>${dict.error_title}</h3>
        <p>${message}</p>
        <button class="primary-btn-doctors" style="margin-top: 16px;" onclick="window.teamManager.loadTeamData()">
          <i class="fa-solid fa-rotate-right"></i>
          <span>${dict.error_retry}</span>
        </button>
      </div>
    `
  }

  // ===== МОБИЛЬНОЕ МЕНЮ =====
  initMobileMenu() {
    const burger = document.getElementById("burger")
    const mobileNav = document.getElementById("mobileNav")
    const menuOverlay = document.getElementById("menuOverlay")
    const closeMenu = document.getElementById("closeMenu")

    const openMenu = () => {
      burger?.classList.add("active")
      mobileNav?.classList.add("active")
      menuOverlay?.classList.add("active")
      document.body.style.overflow = "hidden"
    }

    const closeMenuFn = () => {
      burger?.classList.remove("active")
      mobileNav?.classList.remove("active")
      menuOverlay?.classList.remove("active")
      document.body.style.overflow = ""
    }

    burger?.addEventListener("click", openMenu)
    closeMenu?.addEventListener("click", closeMenuFn)
    menuOverlay?.addEventListener("click", closeMenuFn)
    document.querySelectorAll(".mobile-nav a").forEach((link) => {
      link.addEventListener("click", closeMenuFn)
    })
  }
}

const TeamPageUtils = {
  scrollToTeam() {
    const section = document.querySelector(".doctors-filter-section")
    if (section) {
      section.scrollIntoView({ behavior: "smooth" })
    }
  },
}

document.addEventListener("DOMContentLoaded", () => {
  window.teamManager = new TeamPageManager()
})
