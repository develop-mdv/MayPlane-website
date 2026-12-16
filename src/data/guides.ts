type Section = { title: string; body: string; code?: string };
type LocaleGuide = { title: string; description: string; sections: Section[] };
type Guide = { slug: string; en: LocaleGuide; ru: LocaleGuide };

const sourceInstall = [
  'git clone --branch v0.2.0 --depth 1 https://github.com/develop-mdv/MayPlane.git',
  'cd MayPlane',
  'npm ci --include=dev',
  'npm run runner:setup',
  'npm run build',
  'npm start',
].join('\n');
const systemInstall = [
  'git clone --branch v0.2.0 --depth 1 https://github.com/develop-mdv/MayPlane.git',
  'cd MayPlane',
  'bash scripts/install.sh --help',
  'bash scripts/install.sh --mode local --plan',
  'sudo bash scripts/install.sh',
].join('\n');
const update = 'sudo bash /opt/mayplane/panel/current/scripts/install.sh --update';
const tunnel = 'ssh -N -L 8788:127.0.0.1:8788 admin@panel.example.com';

function guide(slug: string, en: LocaleGuide, ru: LocaleGuide): Guide {
  return { slug, en, ru };
}
const s = (title: string, body: string, code?: string): Section =>
  code ? { title, body, code } : { title, body };

export const guides: Guide[] = [
  guide('features', {
    title: 'Build and run software in the same workspace',
    description: 'Explore how MayPlane connects coding agents, working folders, machines and running services.',
    sections: [
      s('One project, one working directory', 'A project is an existing folder on one connected machine. Run Codex, Claude Code, or OpenCode there. Start a chat, browse files, and review Git changes before accepting an edit. A second checkout of the same repository is a separate project.'),
      s('A route from machine to service to chat', 'Start with CPU, memory, disk and available network charts. Open the affected Docker, Compose or systemd service, review its HTTP check and recent logs, then start a chat in the linked project when you need an explanation.'),
      s('Custom views for the metrics you care about', 'Current upstream service-card docs show responsive HTML/CSS, fields and thresholds; live JSON and runtime values are documented for the panel host and SSH machines. You supply the data source and decide which drafts to apply.'),
      s('Access from your browser', 'Open the self-hosted panel from desktop or mobile. Use a securely configured origin for remote access. The panel is designed for a single owner, not for managing a team’s roles.'),
    ],
  }, {
    title: 'Разработка и эксплуатация в одном пространстве',
    description: 'Как MayPlane связывает AI-агентов, рабочие папки, машины и запущенные сервисы.',
    sections: [
      s('Проект привязан к рабочей папке', 'Проект указывает на существующую папку на подключённой машине. Запускайте там Codex, Claude Code или OpenCode, открывайте файлы и проверяйте изменения в Git. Вторая копия того же репозитория может быть отдельным проектом.'),
      s('От машины к сервису, от сервиса к чату', 'Начните с CPU, RAM, диска и доступных графиков сети. Затем откройте нужную службу Docker, Compose или systemd, проверьте HTTP-статус и свежие логи, а для разбора перейдите в чат связанного проекта.'),
      s('Карточки под свои метрики', 'В документации ветки main есть адаптивные карточки с HTML/CSS, полями и порогами. Живые JSON- и runtime-метрики описаны для хоста панели и SSH-машин. Вы настраиваете источник данных и решаете, какой черновик применить.'),
      s('Доступ через браузер', 'Панель работает на компьютере и в мобильном браузере. Для доступа извне настройте защищённый адрес. MayPlane рассчитан на одного владельца, а не на распределение ролей команды.'),
    ],
  }),
  guide('integrations', {
    title: 'Use the agent you already work with',
    description: 'Select Codex, Claude Code, or OpenCode based on your machine, project and provider account.',
    sections: [
      s('Codex', 'Connect the native Codex app-server flow. Use a device sign-in, API key, or the machine’s profile according to the agent guide.'),
      s('Claude Code', 'Run through the Claude Code ACP adapter, with an Anthropic API key or the native sign-in on the selected machine.'),
      s('OpenCode', 'Run through ACP. The installed CLI and its profile determine the model list and provider sign-in options.'),
      s('No bundled model subscription', 'MayPlane is MIT-licensed. Model use depends on your own account, provider terms and configuration.'),
    ],
  }, {
    title: 'Работайте с агентом, которого уже используете',
    description: 'Codex, Claude Code и OpenCode: как выбрать агент под нужную машину, проект и аккаунт.',
    sections: [
      s('Codex', 'Нативная интеграция через Codex app-server. Используйте вход по коду устройства, API-ключ или профиль Codex на машине.'),
      s('Claude Code', 'Подключение через ACP-адаптер Claude Code. Используйте ключ Anthropic API или штатный вход на этой машине.'),
      s('OpenCode', 'Подключение через ACP. Список моделей и способы входа зависят от установленного CLI и его профиля.'),
      s('Без встроенной подписки', 'MayPlane распространяется под MIT. Доступ к моделям зависит от вашего аккаунта, настроек и условий провайдера.'),
    ],
  }),
  guide('integrations/codex', {
    title: 'Self-hosted Codex web interface',
    description: 'Use the Codex CLI app-server from a browser and keep the work in your chosen project folder.',
    sections: [
      s('Connect Codex on a machine', 'Open the machine in Servers, check the installed CLI, and select the account in Settings → Agent accounts. The v0.2.0 agent guide lists ChatGPT device sign-in, an OpenAI API key, and the machine’s Codex profile.'),
      s('Verify the project and access mode', 'Create a chat from the project, choose Codex and an available model, and start with read-only when the task does not need edits. Ask for the entry point of a test in a sample repository. Compare the answer with the file tree.'),
      s('Review approval requests', 'If an action needs approval, review the exact request and its target independently of the model’s explanation. Review Git changes after an edit. Changing the panel’s machine default does not change the account of an existing chat.'),
    ],
  }, {
    title: 'Веб-интерфейс Codex на своём сервере',
    description: 'Запустите Codex через app-server на нужной машине и работайте с проектом из браузера.',
    sections: [
      s('Подключите Codex на машине', 'Проверьте CLI в разделе «Серверы» и выберите аккаунт в «Настройки → Аккаунты агентов». В v0.2.0 описаны вход по коду устройства ChatGPT, ключ OpenAI API и существующий профиль Codex.'),
      s('Проверьте проект и режим доступа', 'Создайте чат в проекте, выберите Codex и доступную модель. Если правки не нужны, начните с чтения: попросите найти точку входа теста в демонстрационном репозитории и сверьте ответ с деревом файлов.'),
      s('Разрешайте только нужные действия', 'Смотрите точное действие и цель запроса, а не только объяснение модели. После правок проверьте Git. Смена аккаунта по умолчанию для машины не переключает аккаунт уже созданного чата.'),
    ],
  }),
  guide('integrations/claude-code', {
    title: 'Claude Code web interface on your server',
    description: 'Use Claude Code on the machine that holds your checkout, through MayPlane’s ACP integration.',
    sections: [
      s('Choose the machine’s sign-in or an API key', 'Check Claude Code in the machine card. The v0.2.0 guide documents Anthropic API keys and native Claude Code sign-in. Native sign-in stays in that operating-system profile; another machine does not inherit it.'),
      s('Confirm the working folder', 'Add the existing checkout as a project, start a Claude Code chat there, and select an available model. Ask the agent to list the planned files before changing anything.'),
      s('Keep provider and OS permissions in view', 'ACP is not an operating-system sandbox. Review tool requests and keep the working account’s OS access narrow. MayPlane does not include Anthropic usage.'),
    ],
  }, {
    title: 'Claude Code в браузере',
    description: 'Запускайте Claude Code через ACP на машине, где лежит рабочая копия проекта.',
    sections: [
      s('Выберите вход на машине или API-ключ', 'Проверьте Claude Code в карточке машины. Для v0.2.0 описаны ключ Anthropic API и штатный вход. Штатный вход остаётся в профиле пользователя ОС и не переносится на другие машины.'),
      s('Проверьте рабочую папку', 'Добавьте папку проекта, создайте в ней чат Claude Code и выберите доступную модель. Перед правками попросите перечислить файлы, которые планируется менять.'),
      s('Учитывайте права пользователя ОС', 'ACP не является системной песочницей. Проверяйте запросы инструментов и ограничивайте права рабочего пользователя. MayPlane не включает доступ к моделям Anthropic.'),
    ],
  }),
  guide('integrations/opencode', {
    title: 'Self-hosted OpenCode web interface',
    description: 'Connect the OpenCode CLI via ACP and use the models your chosen profile actually exposes.',
    sections: [
      s('Start with a working OpenCode profile', 'Check the CLI on the machine owning the project. Use its existing profile or a provider sign-in available in the installed OpenCode version.'),
      s('Select a model in a new project chat', 'The model list follows the CLI, folder and account. A local model may be usable if your installed agent and provider configuration support it; MayPlane does not host model inference.'),
      s('Keep a first task read-only', 'Ask for the project’s documented test command without running it. Review any ACP permission request and do not assume that the protocol itself isolates operating-system access.'),
    ],
  }, {
    title: 'Веб-интерфейс OpenCode на своём сервере',
    description: 'Подключите CLI через ACP и используйте модели, которые доступны вашему профилю.',
    sections: [
      s('Начните с рабочего профиля OpenCode', 'Проверьте CLI на машине проекта. Используйте существующий профиль или вход у провайдера, доступный в вашей версии OpenCode.'),
      s('Выберите модель в новом чате', 'Список моделей зависит от CLI, папки и аккаунта. Локальная модель возможна, если её поддерживает настроенный агент или провайдер. MayPlane сам не запускает инференс.'),
      s('Первую задачу ограничьте чтением', 'Попросите найти в документации проекта команду запуска тестов, но пока не выполнять её. Проверяйте запрашиваемые разрешения: ACP не ограничивает права пользователя ОС сам по себе.'),
    ],
  }),
  guide('use-cases', {
    title: 'Workflows for your own infrastructure',
    description: 'Start with a real device, checkout or service, and verify one useful workflow before adding the rest.',
    sections: [
      s('Remote development', 'Run a coding agent where the files actually live and review its changes from your browser.'),
      s('Self-hosted AI', 'Keep the panel under your control; choose CLI profiles and providers that fit your own model and data requirements.'),
      s('Homelab', 'Pair a computer behind NAT with an outbound connector. Open a project or check an available service from a mobile browser.'),
      s('Monitoring and Docker operations', 'Use server metrics to find a symptom, then narrow it down in one service’s logs. Open a linked chat when you need help interpreting evidence.'),
    ],
  }, {
    title: 'Сценарии для своей инфраструктуры',
    description: 'Начните с одной машины, рабочей папки или службы и проверьте один полезный сценарий.',
    sections: [
      s('Удалённая разработка', 'Запустите агента там, где лежит код, и проверяйте изменения через браузер.'),
      s('Self-hosted AI', 'Разместите панель у себя, а профили CLI и провайдеров выберите под требования к моделям и данным.'),
      s('Домашняя лаборатория', 'Подключите компьютер за NAT через исходящий коннектор. Откройте проект или доступную карточку сервиса с телефона.'),
      s('Мониторинг и эксплуатация Docker', 'Заметьте проблему на графиках, найдите детали в логах нужного сервиса и при необходимости разберите их в связанном чате.'),
    ],
  }),
  guide('use-cases/remote-development', {
    title: 'Remote development without moving your checkout',
    description: 'Connect a VPS or computer and run your coding agent in the project’s actual working directory.',
    sections: [
      s('Use the connection that matches the machine', 'For a Linux VPS you administer, add it over SSH with an account that has only the required access. For your own Windows, macOS or Linux computer behind NAT, pair the outbound connector.'),
      s('Add your existing project folder', 'Confirm which machine and folder hold the work. Start a chat with that machine’s CLI and selected account. Ask it to read the README before granting edit access.'),
      s('Review before leaving the desk', 'Check Git changes and pending tool requests. The mobile browser shows the workspace but does not make an offline machine reachable or turn MayPlane into a native mobile IDE.'),
    ],
  }, {
    title: 'Удалённая разработка без копирования проекта',
    description: 'Подключите VPS или компьютер и запускайте агента именно там, где лежит рабочая копия.',
    sections: [
      s('Подключите машину подходящим способом', 'Добавьте свой Linux VPS по SSH под пользователем с необходимыми правами. Для Windows, macOS или Linux за NAT используйте исходящий коннектор.'),
      s('Добавьте существующую папку', 'Сверьте машину и путь. Начните чат с CLI и аккаунтом этой машины. Прежде чем разрешать правки, попросите прочитать README.'),
      s('Проверьте изменения перед уходом', 'Посмотрите Git и ожидающие запросы инструментов. Интерфейс работает в мобильном браузере, но не делает выключенную машину доступной и не заменяет нативную IDE.'),
    ],
  }),
  guide('use-cases/self-hosted-ai', {
    title: 'Self-host the workspace around your AI agents',
    description: 'Separate where the panel runs, where the CLI executes and where model requests are processed.',
    sections: [
      s('Keep the panel under your control', 'Install MayPlane on your own machine and add the project host. The selected CLI runs on the machine that owns the project or chat.'),
      s('Choose the model path explicitly', 'Use an existing provider account or CLI profile. There is no bundled subscription. Local inference depends on whether the selected agent and its provider setup support a local backend; MayPlane is not a model server.'),
      s('Decide what can leave the machine', 'A hosted provider may receive prompts and relevant context. Review your provider terms and do not share real secrets for a first test. Operations are bounded by the chosen account, machine and access mode.'),
    ],
  }, {
    title: 'Self-hosted пространство для AI-агентов',
    description: 'Разделите три вещи: где работает панель, где запускается CLI и где модель обрабатывает запрос.',
    sections: [
      s('Разместите панель у себя', 'Установите MayPlane на своей машине и подключите хост проекта. CLI выполняется на машине, которой принадлежит проект или чат.'),
      s('Выберите модель и провайдера', 'Используйте свой аккаунт или профиль CLI. Подписка в MayPlane не входит. Локальная модель возможна, если её умеет использовать выбранный агент; сама панель не сервер инференса.'),
      s('Решите, какими данными можно делиться', 'Облачный провайдер может получить запрос и часть контекста. Перед пробой изучите правила провайдера и не используйте секреты. Учитывайте права аккаунта на машине и режим доступа.'),
    ],
  }),
  guide('use-cases/homelab', {
    title: 'A browser workspace for your homelab',
    description: 'Pair a computer behind NAT, check it from your phone and link the projects you actually use.',
    sections: [
      s('Pair instead of forwarding a home port', 'Use Servers → Connect a computer to get an OS-specific command. Run it on the target while the five-minute code is valid. For internet access use a trusted HTTPS panel; the local LAN workflow has its own generated TLS endpoint.'),
      s('Make a first phone check useful', 'Sign in from a mobile browser and check that the machine is online. Open a project chat or a service card. If the machine is asleep, restore its connectivity rather than expecting the panel to control it offline.'),
      s('Treat access as owner-only', 'MayPlane is a single-owner panel. Use a strong owner credential, back up the panel key securely, and revoke pairing when retiring a machine.'),
    ],
  }, {
    title: 'Панель для домашней лаборатории',
    description: 'Подключите компьютер за NAT, проверяйте его с телефона и добавляйте нужные рабочие папки.',
    sections: [
      s('Подключите компьютер без проброса порта дома', 'В «Серверы → Подключить компьютер» получите команду для своей ОС. Выполните её на целевой машине, пока действует пятиминутный код. Для публичной панели используйте доверенный HTTPS; для локальной сети есть сгенерированный адрес TLS.'),
      s('Проверьте доступ с телефона', 'Войдите через мобильный браузер, проверьте статус машины и откройте чат или карточку сервиса. Если компьютер спит, сначала восстановите связь: управлять им офлайн панель не может.'),
      s('Не превращайте панель в общий аккаунт', 'MayPlane рассчитан на одного владельца. Защитите логин, храните резервную копию ключа отдельно и отзывайте привязку компьютера, которым больше не пользуетесь.'),
    ],
  }),
  guide('use-cases/server-monitoring', {
    title: 'Check the machine before investigating the app',
    description: 'Use real resource measurements for context, then verify the affected service and its logs.',
    sections: [
      s('Collect a baseline', 'Connect a Linux server over SSH or pair a supported connector computer. Record what normal CPU, RAM and disk usage look like while your service is healthy. Available metrics depend on the machine and transport.'),
      s('Correlate time, not just peaks', 'When users report errors, compare timestamps against available machine metrics and service checks, then read the component logs. A coincident peak is a clue, not proof.'),
      s('Keep specialized monitoring where you need it', 'MayPlane brings working context into a single-owner workspace. Keep your existing alerts, long-term retention or observability stack if you rely on them.'),
    ],
  }, {
    title: 'От графиков машины к журналу сервиса',
    description: 'Используйте реальные метрики для контекста, а причину ищите в состоянии и логах нужного компонента.',
    sections: [
      s('Посмотрите обычную нагрузку', 'Подключите Linux-сервер по SSH или компьютер через коннектор. Зафиксируйте нормальные значения CPU, RAM и диска: позже будет с чем сравнить. Набор метрик зависит от машины и способа подключения.'),
      s('Сопоставьте время событий', 'При ошибках пользователей сверьте время с метриками машины и состоянием сервиса, затем откройте журнал компонента. Одновременный рост нагрузки сам по себе не доказывает причину.'),
      s('Не отказывайтесь от нужных инструментов', 'MayPlane собирает рабочий контекст владельца. Если у вас настроены оповещения, долгое хранение метрик или отдельная система наблюдаемости, сохраняйте её там, где она нужна.'),
    ],
  }),
  guide('use-cases/docker-management', {
    title: 'Investigate Docker and Compose services in context',
    description: 'Link a running container or Compose component to its code and move from an error to an evidence-based next step.',
    sections: [
      s('Discover an existing workload', 'In Services, add a card from an existing Docker container or Compose component on the machine you administer. Add a check only if the service has an endpoint the machine can reach.'),
      s('Inspect the relevant component', 'Use the card’s logs and status. For a multi-component service, start with the component that produced the error instead of assuming something visible in a neighboring container caused it.'),
      s('Start a bounded investigation', 'Link the card to its project and start a chat. Ask the agent to separate evidence from hypotheses and suggest one read-only next check. Review the exact command and target before approving actions. MayPlane does not replace a container deployment platform.'),
    ],
  }, {
    title: 'Диагностика Docker и Compose рядом с кодом',
    description: 'Свяжите существующий контейнер или компонент Compose с проектом и переходите от ошибки к проверке по фактам.',
    sections: [
      s('Найдите запущенный компонент', 'В разделе «Сервисы» добавьте карточку существующего контейнера Docker или компонента Compose на своей машине. HTTP-проверку указывайте только для адреса, доступного с неё.'),
      s('Выберите нужный журнал', 'Проверьте статус и логи карточки. Если у сервиса несколько компонентов, начните с того, который выдал ошибку, а не с первого заметного сообщения в соседнем контейнере.'),
      s('Ограничьте первый запрос к агенту', 'Свяжите карточку с проектом и откройте чат. Попросите отделить факты от догадок и предложить одну проверку без изменений. Перед разрешением действия сверьте команду и цель. MayPlane не заменяет платформу развёртывания контейнеров.'),
    ],
  }),
  guide('docs', {
    title: 'Install and run MayPlane',
    description: 'Recommended stable install, source checkout, first sign-in and update guidance.',
    sections: [
      s('Install the recommended stable release', 'Start with v0.2.0 on Ubuntu or Debian with systemd (amd64 or arm64). Git and sudo are required for these steps. Review the local-only plan before launching the installer, then choose your actual access mode. Keep the printed owner credentials private.', systemInstall),
      s('Open the panel locally or through SSH', 'Open http://127.0.0.1:8788 in your browser. For local-only mode on a remote VPS, run the tunnel below on your workstation and replace the example SSH destination. For a public IP or domain, follow the upstream HTTPS requirements.', tunnel),
      s('Run the pinned checkout yourself', 'Install Node.js 24 LTS and Git first. Open http://127.0.0.1:8788 after setup and sign in with the generated owner credentials.', sourceInstall),
      s('Understand what the update command installs', 'This system updater tracks upstream main and restarts MayPlane; it is not a pinned-release updater. Back up the database and configuration key and check release notes first. To update a source install, back up your data, check out a desired version and rebuild.', update),
      s('Storage and safe operation', 'The system install normally stores data in /var/lib/mayplane and configuration and encryption key in /etc/mayplane/mayplane.env. Source defaults are .runner-data/ and .env.runner. Keep backups private and retain the original key if you need to restore encrypted data. Provider requests can contain prompts and relevant context.'),
    ],
  }, {
    title: 'Установка и запуск MayPlane',
    description: 'Закреплённая стабильная версия, запуск из исходников, первый вход и обновление.',
    sections: [
      s('Установите рекомендуемую стабильную версию', 'Начните с v0.2.0 на Ubuntu или Debian с systemd (amd64/arm64). Нужны Git и sudo. Сначала посмотрите план локальной установки, затем в установщике выберите способ доступа. Сохраните выданный пароль владельца в безопасном месте.', systemInstall),
      s('Откройте панель локально или через SSH', 'Откройте http://127.0.0.1:8788. Если панель в локальном режиме стоит на VPS, выполните команду ниже на своём компьютере и подставьте имя SSH-пользователя и адрес. Для публичного IP или домена соблюдайте требования к HTTPS из руководства проекта.', tunnel),
      s('Запустите закреплённую версию из исходников', 'Установите Node.js 24 LTS и Git. После запуска откройте http://127.0.0.1:8788 и войдите по выданным данным владельца.', sourceInstall),
      s('Проверьте, на какую версию обновляет команда', 'Системная команда обновляет до текущей ветки main и перезапускает MayPlane. Перед запуском сохраните базу и ключ из конфигурации, прочитайте заметки к выпуску. При запуске из исходников можно выбрать нужный тег и пересобрать проект.', update),
      s('Данные и безопасная эксплуатация', 'При системной установке база обычно хранится в /var/lib/mayplane, а конфигурация и ключ в /etc/mayplane/mayplane.env. При запуске из исходников это .runner-data/ и .env.runner. Храните резервные копии закрыто: для восстановления зашифрованных данных нужен исходный ключ. Запросы к моделям могут передавать текст и контекст провайдеру.'),
    ],
  }),
  guide('changelog', {
    title: 'MayPlane changelog',
    description: 'Published release notes and clear separation between stable releases and upstream changes.',
    sections: [
      s('v0.2.0 · 11 December 2026', 'The first public release includes a self-hosted, single-owner workspace, resource monitoring for SSH and connector machines, Docker/Compose/systemd status and logs, and project chats with Codex, OpenCode, and Claude Code.'),
      s('Project and browser experience', 'This release documents project file and Git diff views, approval prompts, English and Russian UI, a mobile browser layout, and example desktop and mobile walkthroughs.'),
      s('Installation and upgrades', 'The stable install is pinned to the v0.2.0 Git tag. The upstream one-command installer and system updater track main. A tag or commit is not the same thing as a published GitHub Release. Use GitHub Releases to check actual publication and assets.'),
    ],
  }, {
    title: 'История выпусков MayPlane',
    description: 'Что вошло в опубликованные релизы и чем они отличаются от изменений в main.',
    sections: [
      s('v0.2.0 · 11 декабря 2026', 'Первый публичный релиз: self-hosted панель для одного владельца, метрики SSH-машин и компьютеров с коннектором, состояние и логи Docker, Compose и systemd, чаты проектов с Codex, OpenCode и Claude Code.'),
      s('Работа в проекте и браузере', 'В релизе описаны просмотр файлов и изменений Git, запросы разрешений, английский и русский интерфейс, мобильная компоновка и демонстрации для компьютера и телефона.'),
      s('Установка и обновление', 'Стабильная установка закреплена на теге v0.2.0. Установка одной командой и системное обновление следуют за main. Тег или коммит не равнозначен опубликованному релизу: факт публикации и файлы проверяйте в GitHub Releases.'),
    ],
  }),
];
