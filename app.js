// ROADMAP DATA STRUCTURE (С русскими ресурсами)
const roadmapData = [
    {
        stageNumber: 1,
        title: "Java Core & Основы ООП",
        duration: "⏱️ 2 месяца (15-20 час/нед)",
        guidance: {
            title: "📖 Стратегия и книги:",
            items: [
                "Head First Java (2-е изд): Читай главы 1–11 для базового понимания ООП. Игнорируй Swing и старый интерфейс.",
                "Инструменты: Установи IntelliJ IDEA Community Edition и JDK 17/21 с первого же дня.",
                "Учебники на русском: Используй Metanit и видеокурс Неймара Алишева на YouTube."
            ]
        },
        tasks: [
            { id: "task-1", title: "1.1 Установка JDK 17/21 и IntelliJ IDEA", desc: "Настройка рабочей среды, написание первой программы 'Hello World'.", links: [{ text: "Скачать JDK 21", url: "https://www.oracle.com/java/technologies/downloads/" }] },
            { id: "task-2", title: "1.2 Переменные, Типы данных и Операторы", desc: "Примитивные типы, ссылочные типы, ветвления (if/else, switch) и циклы (for, while).", links: [{ text: "Metanit: Основы Java", url: "https://metanit.com/java/tutorial/1.1.php" }, { text: "Курс Алишева (YouTube)", url: "https://www.youtube.com/playlist?list=PLAma_mKtxP8KJI3apBZNVM26e-X2JIs2p" }] },
            { id: "task-3", title: "1.3 ООП: Инкапсуляция, Наследование, Полиморфизм", desc: "Создание классов, методология ООП, гетеры/сетеры, модификаторы доступа.", links: [{ text: "Metanit: ООП в Java", url: "https://metanit.com/java/tutorial/2.1.php" }] },
            { id: "task-4", title: "1.4 Коллекции (Collections Framework)", desc: "ArrayList, LinkedList, HashMap, HashSet. Понимание разницы и производительности.", links: [{ text: "Metanit: Коллекции", url: "https://metanit.com/java/tutorial/5.1.php" }] },
            { id: "task-5", title: "1.5 Исключения (Exceptions) & Stream API", desc: "Обработка ошибок try-catch, лямбда-выражения, Stream API (filter, map, collect).", links: [{ text: "Metanit: Stream API", url: "https://metanit.com/java/tutorial/10.1.php" }] },
            { id: "task-6", title: "💻 Практика: Консольный менеджер задач", desc: "Напиши консольное приложение без фреймворков для управления задачами.", links: [] }
        ],
        skills: [
            "Уверенное понимание базового синтаксиса Java",
            "Умение проектировать классы и объекты",
            "Работа с массивами и коллекциями в памяти",
            "Готовность к сессии и лабораторам в УжНУ"
        ]
    },
    {
        stageNumber: 2,
        title: "Git, Базы данных (SQL) & JDBC",
        duration: "⏱️ 1 – 1.5 месяца",
        guidance: {
            title: "📖 Инструменты и БД:",
            items: [
                "Git: Изучи основы ведения версий кода. Заведи аккаунт на GitHub.",
                "База данных: Установи PostgreSQL и удобную утилиту DBeaver.",
                "SQL: Практикуй простые и сложные SELECT запросы с JOIN."
            ]
        },
        tasks: [
            { id: "task-7", title: "2.1 Git & GitHub", desc: "Освой git init, commit, push, pull, работу с ветками и Pull Request.", links: [{ text: "Уроки Git (YouTube)", url: "https://www.youtube.com/results?search_query=git+уроки+для+начинающих" }] },
            { id: "task-8", title: "2.2 SQL Основы & PostgreSQL", desc: "SELECT, INSERT, UPDATE, DELETE, GROUP BY, INNER/LEFT JOIN.", links: [{ text: "Metanit: PostgreSQL", url: "https://metanit.com/sql/postgresql/" }] },
            { id: "task-9", title: "2.3 JDBC & Hibernate (JPA Основы)", desc: "Подключение Java к базе данных, получение и запись данных через код.", links: [{ text: "Metanit: Hibernate", url: "https://metanit.com/java/hibernate/" }] },
            { id: "task-10", title: "💻 Практика: Интеграция проекта с БД", desc: "Перепиши консольный проект так, чтобы данные сохранялись в PostgreSQL.", links: [] }
        ],
        skills: [
            "Хранение кода на GitHub",
            "Проектирование таблиц и связей в БД",
            "Написание сложных SQL запросов"
        ]
    },
    {
        stageNumber: 3,
        title: "Сборщики (Maven/Gradle) & Web / REST API",
        duration: "⏱️ 1 месяц",
        guidance: {
            title: "📖 Сетевые протоколы:",
            items: [
                "Сборщики: Забудь про ручное добавление jar-файлов, освой Maven (pom.xml).",
                "HTTP: Разберись в методах GET, POST, PUT, DELETE и структуре JSON.",
                "Инструменты: Установи Postman для тестирования API."
            ]
        },
        tasks: [
            { id: "task-11", title: "3.1 Maven / Gradle Сборщики", desc: "Управление зависимостями, структура проекта, pom.xml.", links: [{ text: "Metanit: Maven", url: "https://metanit.com/java/tutorial/1.1.php" }] },
            { id: "task-12", title: "3.2 HTTP Протокол, REST API & JSON", desc: "Структурные веб-запросы, статус-коды (200, 404, 500), JSON форматирование.", links: [{ text: "Уроки REST API (YouTube)", url: "https://www.youtube.com/results?search_query=rest+api+java+уроки" }] },
            { id: "task-13", title: "3.3 Тестирование запросов в Postman", desc: "Создание коллекций запросов, отправка JSON тел на сервер.", links: [] }
        ],
        skills: [
            "Управление сторонними библиотеками",
            "Понимание принципов веб-коммуникации"
        ]
    },
    {
        stageNumber: 4,
        title: "Spring Boot — Стандарт Индустрии",
        duration: "⏱️ 2 – 2.5 месяца",
        guidance: {
            title: "📖 Главный Фреймворк:",
            items: [
                "Spring Core: Пойми концепцию Dependency Injection (DI) и Инверсию управления (IoC).",
                "Spring Boot: Изучи быстрый старт приложений и аннотации @RestController, @Service, @Repository.",
                "Spring Data JPA: Автоматическая работа с БД без ручного SQL."
            ]
        },
        tasks: [
            { id: "task-14", title: "4.1 Spring Core: IoC и DI", desc: "Аннотации @Component, @Autowired, жизненный цикл бинов.", links: [{ text: "Metanit: Spring Boot", url: "https://metanit.com/java/spring/" }] },
            { id: "task-15", title: "4.2 Spring Web (REST Controllers)", desc: "Создание эндпоинтов, обработка параметров запроса и JSON.", links: [] },
            { id: "task-16", title: "4.3 Spring Data JPA", desc: "Интерфейс JpaRepository, сущности @Entity, автоматические запросы.", links: [] },
            { id: "task-17", title: "4.4 Spring Security & JWT Авторизация", desc: "Защита API, хэширование паролей, регистрация и вход по токену.", links: [] }
        ],
        skills: [
            "Разработка полноценных бэкенд-сервисов",
            "Защита данных и авторизация пользователей",
            "Коммерческий стек большинства компаний"
        ]
    },
    {
        stageNumber: 5,
        title: "Пет-проекты, Моддинг & Устройство на работу",
        duration: "⏱️ 1.5 – 2 месяца",
        guidance: {
            title: "📖 Финишная прямая:",
            items: [
                "Моддинг (для себя): Напиши мод для Minecraft через Fabric/Forge API для практики.",
                "Пет-проект (для резюме): Напиши коммерческий REST API сервис на Spring Boot + Docker + PostgreSQL.",
                "Поиск работы: Подготовь резюме, профиль LinkedIn и откликайся на Junior/Trainee."
            ]
        },
        tasks: [
            { id: "task-18", title: "🎮 Хобби-проект: Minecraft Mod / Telegram Bot", desc: "Практика ООП и архитектуры на реальном игровом движке или боте.", links: [] },
            { id: "task-19", title: "💼 Главный Пет-проект: Spring Boot REST API", desc: "Разработка сервиса с авторизацией, документацией Swagger и базой данных.", links: [] },
            { id: "task-20", title: "🧩 Алгоритмы & LeetCode", desc: "Решение 30-50 Easy задач для прохождения собеседований.", links: [{ text: "LeetCode", url: "https://leetcode.com/" }] },
            { id: "task-21", title: "📄 Резюме & Отклики на вакансии", desc: "Оформление LinkedIn, GitHub и рассылка резюме на DOU, Robota.ua.", links: [] }
        ],
        skills: [
            "Готовое портфолио на GitHub",
            "Уверенность на технических собеседованиях",
            "Готовый специалист уровня Trainee / Junior"
        ]
    }
];

// STATE MANAGEMENT
let currentFilter = 'all';

// DOM ELEMENTS
const stagesContainer = document.getElementById('stages-container');
const overallPercentageEl = document.getElementById('overall-percentage');
const tasksCountEl = document.getElementById('tasks-count');
const remainingCountEl = document.getElementById('remaining-count');
const progressFillEl = document.getElementById('progress-fill');
const currentStageTitleEl = document.getElementById('current-stage-title');

// INITIALIZE APP
document.addEventListener('DOMContentLoaded', () => {
    renderRoadmap();
    loadProgress();
    setupEventListeners();
});

// RENDER ROADMAP STAGES
function renderRoadmap() {
    stagesContainer.innerHTML = '';

    roadmapData.forEach(stage => {
        const stageCard = document.createElement('div');
        stageCard.className = 'stage-card';
        stageCard.dataset.stageId = stage.stageNumber;

        const tasksHtml = stage.tasks.map(task => `
            <li class="task-item" data-task-id="${task.id}">
                <input type="checkbox" class="custom-checkbox" id="${task.id}" onchange="toggleTask('${task.id}')">
                <div class="task-content">
                    <div class="task-title">${task.title}</div>
                    <div class="task-desc">${task.desc}</div>
                    ${task.links.length > 0 ? `
                        <div class="task-links">
                            ${task.links.map(l => `<a href="${l.url}" target="_blank" class="task-link">${l.text}</a>`).join('')}
                        </div>
                    ` : ''}
                </div>
            </li>
        `).join('');

        const skillsHtml = stage.skills.map(skill => `
            <li class="skill-item"><span>✦</span> ${skill}</li>
        `).join('');

        const guidanceHtml = `
            <div class="guidance-box">
                <h4>${stage.guidance.title}</h4>
                <ul>
                    ${stage.guidance.items.map(item => `<li>${item}</li>`).join('')}
                </ul>
            </div>
        `;

        stageCard.innerHTML = `
            <div class="stage-header">
                <div class="stage-title-group">
                    <div class="stage-badge">${stage.stageNumber}</div>
                    <div class="stage-title">
                        <h2>${stage.title}</h2>
                        <div class="stage-meta">${stage.duration}</div>
                    </div>
                </div>
            </div>
            <div class="stage-body">
                <div>
                    ${guidanceHtml}
                    <ul class="task-list">
                        ${tasksHtml}
                    </ul>
                </div>
                <div class="skills-card">
                    <h3>Результат Этапа</h3>
                    <ul class="skills-list">
                        ${skillsHtml}
                    </ul>
                </div>
            </div>
        `;

        stagesContainer.appendChild(stageCard);
    });
}

// TOGGLE TASK STATE
function toggleTask(taskId) {
    const checkbox = document.getElementById(taskId);
    const taskItem = checkbox.closest('.task-item');
    
    if (checkbox.checked) {
        taskItem.classList.add('completed');
    } else {
        taskItem.classList.remove('completed');
    }

    saveProgress();
    updateMetrics();
    applyFilter();
}

// UPDATE DASHBOARD METRICS
function updateMetrics() {
    const allCheckboxes = document.querySelectorAll('.custom-checkbox');
    const totalTasks = allCheckboxes.length;
    let completedCount = 0;

    allCheckboxes.forEach(cb => {
        if (cb.checked) completedCount++;
    });

    const percentage = totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;

    overallPercentageEl.innerText = `${percentage}%`;
    tasksCountEl.innerText = `${completedCount} / ${totalTasks}`;
    remainingCountEl.innerText = `Осталось: ${totalTasks - completedCount} шагов`;
    progressFillEl.style.width = `${percentage}%`;

    // Determine current active stage
    let activeStageName = "Все этапы пройдены! 🎉";
    for (const stage of roadmapData) {
        const stageTasks = stage.tasks.map(t => document.getElementById(t.id));
        const isStageComplete = stageTasks.every(cb => cb && cb.checked);
        if (!isStageComplete) {
            activeStageName = `Этап ${stage.stageNumber}: ${stage.title}`;
            break;
        }
    }
    currentStageTitleEl.innerText = activeStageName;
}

// SAVE & LOAD STORAGE
function saveProgress() {
    const savedState = {};
    document.querySelectorAll('.custom-checkbox').forEach(cb => {
        savedState[cb.id] = cb.checked;
    });
    localStorage.setItem('java_orange_roadmap_progress', JSON.stringify(savedState));
}

function loadProgress() {
    const savedState = JSON.parse(localStorage.getItem('java_orange_roadmap_progress') || '{}');
    
    for (const [id, isChecked] of Object.entries(savedState)) {
        const cb = document.getElementById(id);
        if (cb) {
            cb.checked = isChecked;
            const taskItem = cb.closest('.task-item');
            if (isChecked && taskItem) {
                taskItem.classList.add('completed');
            }
        }
    }
    updateMetrics();
}

// SETUP EVENT LISTENERS & FILTERS
function setupEventListeners() {
    // Filter Buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentFilter = e.target.dataset.filter;
            applyFilter();
        });
    });

    // Control Actions
    document.getElementById('btn-reset').addEventListener('click', () => {
        if (confirm("Вы точно хотите сбросить весь сохраненный прогресс?")) {
            localStorage.removeItem('java_orange_roadmap_progress');
            document.querySelectorAll('.custom-checkbox').forEach(cb => {
                cb.checked = false;
                cb.closest('.task-item').classList.remove('completed');
            });
            updateMetrics();
            applyFilter();
        }
    });

    document.getElementById('btn-export').addEventListener('click', () => {
        const data = localStorage.getItem('java_orange_roadmap_progress') || '{}';
        const blob = new Blob([data], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'java_roadmap_orange_backup.json';
        a.click();
        URL.revokeObjectURL(url);
    });

    document.getElementById('btn-import').addEventListener('click', () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        input.onchange = e => {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onload = event => {
                try {
                    const parsed = JSON.parse(event.target.result);
                    localStorage.setItem('java_orange_roadmap_progress', JSON.stringify(parsed));
                    loadProgress();
                    alert("Прогресс успешно импортирован!");
                } catch (err) {
                    alert("Ошибка формата файла!");
                }
            };
            reader.readAsText(file);
        };
        input.click();
    });
}

// APPLY FILTERS (ALL, PENDING, COMPLETED)
function applyFilter() {
    document.querySelectorAll('.task-item').forEach(item => {
        const isCompleted = item.classList.contains('completed');
        
        if (currentFilter === 'all') {
            item.style.display = 'flex';
        } else if (currentFilter === 'completed') {
            item.style.display = isCompleted ? 'flex' : 'none';
        } else if (currentFilter === 'pending') {
            item.style.display = !isCompleted ? 'flex' : 'none';
        }
    });
}
