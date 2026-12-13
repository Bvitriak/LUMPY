export const languages = ["en", "ru"] as const;
export type Language = (typeof languages)[number];

export const content = {
  en: {
    language: "en",
    metadata: {
      title: "LUMPY | Architectural Lighting Studio",
      description:
        "We design lighting for apartments, homes and studios. We specify fixtures and optics, calculate light levels and program scenes around your day.",
    },
    navigation: {
      links: ["Scenes", "Estimate", "Cases", "Process"],
      estimate: "Estimate in 48 hours",
      estimateAction: "Get estimate",
      menu: "Menu",
      label: "Main navigation",
      skip: "Skip to content",
      intro: "Play intro",
      skipIntro: "Skip intro",
      language: "Русский",
      languageLabel: "Русская версия",
    },
    hero: {
      label: "ARCHITECTURAL LIGHTING STUDIO",
      title: "Light reshapes a room faster than any remodel",
      description:
        "We design lighting for apartments, homes and studios. We specify fixtures and optics, calculate light levels and program scenes around your day.",
      primaryAction: "Estimate your lighting project",
      secondaryAction: "Explore scenes",
      caption: ["BEAM STUDY", "LIME PLASTER"],
      specifications: [
        "2400–4000 K Tunable",
        "CRI 97+",
        "Flicker-Free",
        "DALI / Scene Control",
      ],
      imageDescription: "A shaft of daylight crosses a lime-plaster wall.",
    },
    diagnosis: {
      label: "DIAGNOSIS",
      title: "Why one ceiling light falls short",
      items: [
        [
          "One light for the whole day",
          "Bright overhead light causes glare in the evening and flattens the room. Work and evening areas need separate lighting groups.",
        ],
        [
          "Materials change colour",
          "A mix of warm and cool sources shifts the appearance of wood, stone and paint. We test the light against finish samples.",
        ],
        [
          "Controls need instructions",
          "When a scene takes several commands, people stop using it. Put everyday actions on a single physical button.",
        ],
      ],
    },
    scenes: {
      label: "LIGHT SCENES",
      title: "Lighting scenes and zones",
      description:
        "Three modes for one room. Each changes the lighting groups, light levels and colour temperature.",
      note: "Illuminance values are illustrative. We calculate the exact levels for each space.",
      labels: ["Focus / work", "Evening / unwind", "Accent / display"],
      descriptions: [
        "The work surface is lit by a narrow beam from overhead.",
        "Soft bounced light reveals the sofa and walkway.",
        "A grazing beam picks out textured plaster.",
      ],
      states: [
        {
          label: "Focus",
          temperatureLabel: "COLOUR TEMPERATURE",
          temperature: "4000 K",
          illuminance: "500 lx · at the desk",
          zonesLabel: "ZONES",
          zones: "Desk · ambient light · walkway",
          description:
            "Light is focused on the work surface. Shielded optics keep glare out of sight, and soft ambient light reduces contrast with the screen.",
        },
        {
          label: "Evening",
          temperatureLabel: "COLOUR TEMPERATURE",
          temperature: "2400 K",
          illuminance: "75 lx · by the sofa",
          zonesLabel: "ZONES",
          zones: "Sofa · bounced light · night route",
          description:
            "The ceiling lights dim out. Bounced light keeps faces and walls visible, while low-level lighting marks the route at night.",
        },
        {
          label: "Accent",
          temperatureLabel: "COLOUR TEMPERATURE",
          temperature: "2700–3000 K",
          illuminance: "200 lx · on the wall",
          zonesLabel: "ZONES",
          zones: "Textured wall · niche · objects",
          description:
            "Grazing light reveals the finish. Narrow beams pick out objects while the background stays in shadow.",
        },
      ],
    },
    calculator: {
      label: "ESTIMATE",
      title: "What does lighting design cost?",
      description:
        "Choose a property, floor area and controls to see an indicative range for design and commissioning.",
      propertyLabel: "Property type",
      properties: ["Apartment", "Private home", "Studio"],
      areaLabel: "Floor area",
      controlsLabel: "Scenes and controls",
      controls: [
        "Basic scenes",
        "Dimming and scenes",
        "Full scene and keypad automation",
      ],
      priceLabel: "ESTIMATED FEE",
      timelineLabel: "DESIGN AND COMMISSIONING",
      scope:
        "Covers lighting design and commissioning. Fixtures and installation are quoted separately.",
      action: "Get an estimate in 48 hours",
      note: "The 180+ m² preset uses 180 m².",
    },
    cases: {
      label: "CASE STUDIES",
      title: "Light in the built space",
      description: "Three illustrative projects with visualisations.",
      detailsLabel: "ILLUSTRATIVE CASE STUDY",
      action: "View case study",
      entries: [
        {
          specifications: "78 m² · 8 groups / 4 scenes",
          title: "Apartment with a study",
          description:
            "The desk is evenly lit, and the screen stays free of reflections from the usual seated position.",
          details:
            "Shielded task lighting, a separate light behind the monitor and an evening scene for the walkway.",
          imageDescription: "A desk and bench in a warmly lit room.",
        },
        {
          specifications: "164 m² · 16 groups / 6 scenes",
          title: "A home after dark",
          description:
            "The stairs and circulation routes stay visible in the evening with the ceiling lights off.",
          details:
            "Concealed stair lights and warm bounced light on the stone wall. A bedroom keypad activates the night scene.",
          imageDescription: "A timber staircase lit from below.",
        },
        {
          specifications: "52 m² · 6 groups / 3 scenes",
          title: "Materials studio",
          description:
            "Sample colours read clearly on the worktop, and grazing light brings out the wall texture.",
          details:
            "Separate controls for task, wall and accent lighting. The optics sit inside a recessed ceiling profile.",
          imageDescription:
            "A shared worktable with light falling along a textured wall.",
        },
      ],
    },
    process: {
      label: "PROCESS",
      title: "Process and warranty",
      steps: [
        [
          "Lighting calculations",
          "We review the plan and finishes, model illuminance, map lighting groups and check for direct glare.",
        ],
        [
          "Specification",
          "We specify optics, sources, drivers and keypads, then coordinate positions with ceilings, furniture and services.",
        ],
        [
          "Installation",
          "We share drawings with the installers and check recesses, mounting provisions and driver access.",
        ],
        [
          "Commissioning",
          "We aim the fixtures, set scene levels, label keypads and hand over a control map.",
        ],
      ],
      warranty: [
        "WARRANTY",
        "The agreement sets the hardware and programming warranty terms. Before handover, we check every lighting group and provide a control map.",
      ],
    },
    footer: {
      label: "CONTACT",
      title: "Let’s talk about your space",
      description:
        "Tell us where you are in the project. We’ll confirm which plans we need to prepare an estimate.",
      action: "Contact the studio",
      questionsLabel: "FAQ",
      questions: [
        [
          "How long does a project take?",
          "We prepare an initial estimate within 48 hours of receiving the project details. The plan determines the design and commissioning schedule.",
        ],
        [
          "When should I get in touch during a renovation?",
          "Before the electrical work and ceiling installation. For finished rooms, we check clearance and suggest surface-mounted or track fixtures.",
        ],
        [
          "Can I control the lights without a phone?",
          "Yes. Put everyday scenes on physical buttons at the entrance and where you use them. An app can provide additional control.",
        ],
        [
          "What does the warranty cover?",
          "Hardware terms depend on the supplier. The agreement sets the length and scope of the programming warranty.",
        ],
      ],
      caption: ["© LUMPY · ARCHITECTURAL LIGHTING STUDIO", "WEBSITE PROTOTYPE"],
    },
    request: {
      label: "PROJECT ENQUIRY",
      close: "Close",
      title: "Get an estimate in 48 hours",
      description:
        "Leave your contact details. We’ll confirm the layout and scope with you.",
      name: "Name",
      namePlaceholder: "Your name",
      contact: "Phone or Telegram",
      contactPlaceholder: "How can we reach you?",
      demo: "Fill with demo details",
      submit: "Send enquiry",
      notice: "Demo form. Contact details stay in the prototype.",
      confirmation: "Enquiry received",
      confirmationDescription:
        "This prototype shows the confirmation state. The 48-hour estimate window starts once we have the project details.",
      nameError: "Enter your name.",
      contactError: "Enter a phone number or a Telegram username.",
    },
  },
  ru: {
    language: "ru",
    metadata: {
      title: "LUMPY | Студия архитектурного освещения",
      description:
        "Проектируем свет для квартир, домов и студий. Подбираем оптику и светильники, рассчитываем освещённость и настраиваем сцены под ваш день.",
    },
    navigation: {
      links: ["Сценарии", "Калькулятор", "Кейсы", "Процесс"],
      estimate: "Расчёт сметы за 48 ч",
      estimateAction: "К смете",
      menu: "Меню",
      label: "Основная навигация",
      skip: "Перейти к содержанию",
      intro: "Смотреть заставку",
      skipIntro: "Пропустить заставку",
      language: "English",
      languageLabel: "English version",
    },
    hero: {
      label: "СТУДИЯ АРХИТЕКТУРНОГО ОСВЕЩЕНИЯ",
      title: "Свет меняет геометрию комнаты быстрее любой перепланировки",
      description:
        "Проектируем свет для квартир, домов и студий. Подбираем оптику и светильники, рассчитываем освещённость и настраиваем сцены под ваш день.",
      primaryAction: "Рассчитать проект освещения",
      secondaryAction: "Посмотреть сценарии",
      caption: ["СВЕТОВОЙ СРЕЗ", "ИЗВЕСТКОВАЯ ШТУКАТУРКА"],
      specifications: [
        "2400–4000 K Tunable",
        "CRI 97+",
        "Flicker-Free",
        "DALI / Scene Control",
      ],
      imageDescription:
        "Полоса света пересекает стену с известковой штукатуркой.",
    },
    diagnosis: {
      label: "ДИАГНОСТИКА",
      title: "Почему «просто повесить люстры» не работает",
      items: [
        [
          "Один свет на весь день",
          "Яркий верхний свет вечером слепит и делает комнату плоской. Рабочим и вечерним зонам нужны разные группы.",
        ],
        [
          "Материалы меняют цвет",
          "Случайная смесь тёплого и холодного света меняет оттенки дерева, камня и краски. Сверяем источники на образцах отделки.",
        ],
        [
          "Управление требует инструкции",
          "Когда нужна цепочка команд, сценариями перестают пользоваться. Частые действия выносим на одну физическую кнопку.",
        ],
      ],
    },
    scenes: {
      label: "СВЕТОВЫЕ СЦЕНЫ",
      title: "Сценарии и зоны света",
      description:
        "Три режима для одной комнаты. Меняются группы света, освещённость и температура.",
      note: "Значения освещённости приведены для примера. Точный расчёт зависит от объекта.",
      labels: ["Фокус / работа", "Вечер / отдых", "Акценты / интерьер"],
      descriptions: [
        "Узкий верхний луч освещает рабочую плоскость.",
        "Мягкий отражённый свет выделяет диван и проход.",
        "Скользящий луч подчёркивает фактуру штукатурки.",
      ],
      states: [
        {
          label: "Фокус",
          temperatureLabel: "ЦВЕТОВАЯ ТЕМПЕРАТУРА",
          temperature: "4000 K",
          illuminance: "500 лк · на столе",
          zonesLabel: "ЗОНЫ",
          zones: "Стол · фоновый свет · проход",
          description:
            "Свет концентрируется на рабочей плоскости. Оптика убирает прямой блеск из поля зрения, мягкий фон снижает контраст с экраном.",
        },
        {
          label: "Вечер",
          temperatureLabel: "ЦВЕТОВАЯ ТЕМПЕРАТУРА",
          temperature: "2400 K",
          illuminance: "75 лк · у дивана",
          zonesLabel: "ЗОНЫ",
          zones: "Диван · отражённый свет · ночной проход",
          description:
            "Верхний свет гаснет. Отражённый свет оставляет видимыми лица и стены, а нижняя подсветка обозначает маршрут ночью.",
        },
        {
          label: "Акценты",
          temperatureLabel: "ЦВЕТОВАЯ ТЕМПЕРАТУРА",
          temperature: "2700–3000 K",
          illuminance: "200 лк · на стене",
          zonesLabel: "ЗОНЫ",
          zones: "Фактурная стена · ниша · предметы",
          description:
            "Скользящий свет выявляет рельеф отделки. Узкая оптика выделяет предметы, фон остаётся в полутени.",
        },
      ],
    },
    calculator: {
      label: "КАЛЬКУЛЯТОР",
      title: "Сколько стоит проект света",
      description:
        "Укажите объект, площадь и управление. Калькулятор покажет демонстрационный диапазон для проекта и наладки.",
      propertyLabel: "Тип объекта",
      properties: ["Квартира", "Частный дом", "Студия"],
      areaLabel: "Площадь",
      controlsLabel: "Сценарии и управление",
      controls: [
        "Базовые сцены",
        "Диммирование + сцены",
        "Полная автоматизация сцен и кнопок",
      ],
      priceLabel: "ОРИЕНТИР ПО СТОИМОСТИ",
      timelineLabel: "ПРОЕКТ И НАЛАДКА",
      scope:
        "Ориентир за проект и пусконаладку. Светильники и монтаж рассчитываются отдельно.",
      action: "Получить расчёт и смету за 48 часов",
      note: "Для 180+ м² ориентир рассчитан на 180 м².",
    },
    cases: {
      label: "КЕЙСЫ",
      title: "Свет в интерьере",
      description: "Три демонстрационных проекта с визуализациями.",
      detailsLabel: "ДЕМОНСТРАЦИОННЫЙ КЕЙС",
      action: "Смотреть кейс",
      entries: [
        {
          specifications: "78 м² · 8 групп / 4 сцены",
          title: "Квартира с кабинетом",
          description:
            "Стол освещён равномерно, экран остаётся без отражений при обычном положении кресла.",
          details:
            "Рабочая оптика с отсечкой прямого света, отдельный фон за монитором и вечерний режим для прохода.",
          imageDescription: "Стол и скамья в комнате с тёплым освещением.",
        },
        {
          specifications: "164 м² · 16 групп / 6 сцен",
          title: "Дом с тихим вечером",
          description:
            "Вечером лестница и проходы читаются при выключенном верхнем свете.",
          details:
            "Скрытое освещение ступеней и тёплый отражённый свет у каменной стены. Сцена «Ночь» включается у спальни.",
          imageDescription: "Деревянная лестница с подсветкой ступеней.",
        },
        {
          specifications: "52 м² · 6 групп / 3 сцены",
          title: "Студия материалов",
          description:
            "На рабочем столе видно оттенки образцов, фактура на стене читается при боковом свете.",
          details:
            "Раздельное управление рабочим светом, подсветкой стен и акцентами. Оптика спрятана в потолочном профиле.",
          imageDescription: "Рабочий стол и боковой свет на фактурной стене.",
        },
      ],
    },
    process: {
      label: "ПРОЦЕСС",
      title: "Этапы работы и гарантии",
      steps: [
        [
          "Расчёт",
          "Изучаем план и отделку. Моделируем освещённость, распределяем группы и проверяем прямой блеск.",
        ],
        [
          "Спецификация",
          "Фиксируем оптику, источники, драйверы и кнопки. Координируем привязки с потолком, мебелью и инженерией.",
        ],
        [
          "Монтаж",
          "Передаём монтажникам чертежи и проверяем, где нужны ниши, закладные и доступ к драйверам.",
        ],
        [
          "Пусконаладка",
          "Наводим оптику, выставляем уровни сцен, подписываем кнопки и передаём схему управления.",
        ],
      ],
      warranty: [
        "ГАРАНТИЯ",
        "Гарантийные условия на оборудование и программирование фиксируем в договоре. Перед сдачей проверяем каждую световую группу и передаём схему кнопок.",
      ],
    },
    footer: {
      label: "КОНТАКТ",
      title: "Обсудим ваш объект",
      description:
        "Расскажите, на каком этапе проект. Уточним, какие планы нужны для расчёта.",
      action: "Написать студии",
      questionsLabel: "ЧАСТЫЕ ВОПРОСЫ",
      questions: [
        [
          "Сколько занимает проект?",
          "Предварительный расчёт – за 48 часов после получения исходных данных. График проекта и наладки уточняем по плану объекта.",
        ],
        [
          "На каком этапе ремонта обращаться?",
          "До разводки электрики и монтажа потолка. Если отделка готова, проверим доступную высоту и предложим накладные или трековые решения.",
        ],
        [
          "Можно управлять светом без телефона?",
          "Да. Частые сцены выносим на мануальные кнопки у входа и в нужных зонах. Приложение может быть дополнительным способом управления.",
        ],
        [
          "Какая гарантия на оборудование и настройки?",
          "Условия по оборудованию зависят от поставщика. Срок и объём гарантии на программирование фиксируем в договоре.",
        ],
      ],
      caption: ["© LUMPY · СТУДИЯ АРХИТЕКТУРНОГО ОСВЕЩЕНИЯ", "ЭСКИЗ САЙТА"],
    },
    request: {
      label: "ЗАЯВКА НА ПРОЕКТ",
      close: "Закрыть",
      title: "Получить расчёт и смету за 48 часов",
      description: "Оставьте контакт. Уточним планировку и состав работ.",
      name: "Имя",
      namePlaceholder: "Как к вам обращаться",
      contact: "Телефон или Telegram",
      contactPlaceholder: "Укажите способ связи",
      demo: "Подставить тестовые данные",
      submit: "Отправить заявку",
      notice: "Демонстрация формы. Контакт никуда не отправляется.",
      confirmation: "Заявка принята",
      confirmationDescription:
        "В рабочей версии здесь появится подтверждение после отправки. Отсчёт 48 часов начинается с момента получения исходных данных.",
      nameError: "Введите имя.",
      contactError: "Укажите телефон или имя пользователя в Telegram.",
    },
  },
} as const;

export type LandingContent = (typeof content)[Language];

export const navigationSections = [
  "scenes",
  "estimate",
  "cases",
  "process",
] as const;
export const casePhotos = [
  "case-apartment",
  "case-residence",
  "case-studio",
] as const;
