type Section = { title: string; body: string; code?: string };
type LocaleGuide = { title: string; description: string; sections: Section[] };
type Guide = { slug: string; en: LocaleGuide; ru: LocaleGuide };

const sourceInstall = [
  'git clone --branch v0.3.0 --depth 1 https://github.com/develop-mdv/MayPlane.git',
  'cd MayPlane',
  'npm ci --include=dev',
  'npm run runner:setup',
  'npm run build',
  'npm start',
].join('\n');
const update = `( installer=$(mktemp) && trap 'rm -f -- "$installer"' EXIT && curl -fsSL https://raw.githubusercontent.com/develop-mdv/MayPlane/main/scripts/install.sh -o "$installer" && sudo bash "$installer" --update --version latest )`;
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
    title: 'Web UI for Codex, Claude Code and OpenCode',
    description: 'Use three AI coding agents from one self-hosted dashboard. Run each agent on your own machine and choose its account and working directory.',
    sections: [
      s('Codex', 'Connect the native Codex app-server flow. Use a device sign-in, API key, or the machine’s profile according to the agent guide.'),
      s('Claude Code', 'Run through the Claude Code ACP adapter, with an Anthropic API key or the native sign-in on the selected machine.'),
      s('OpenCode', 'Run through ACP. The installed CLI and its profile determine the model list and provider sign-in options.'),
      s('No bundled model subscription', 'MayPlane is MIT-licensed. Model use depends on your own account, provider terms and configuration.'),
    ],
  }, {
    title: 'Веб-панель для Codex, Claude Code и OpenCode',
    description: 'Запускайте ИИ-агентов для разработки в одной панели на своём сервере. Для каждого чата можно выбрать агента, рабочую папку и аккаунт.',
    sections: [
      s('Codex', 'Нативная интеграция через Codex app-server. Используйте вход по коду устройства, API-ключ или профиль Codex на машине.'),
      s('Claude Code', 'Подключение через ACP-адаптер Claude Code. Используйте ключ Anthropic API или штатный вход на этой машине.'),
      s('OpenCode', 'Подключение через ACP. Список моделей и способы входа зависят от установленного CLI и его профиля.'),
      s('Без встроенной подписки', 'MayPlane распространяется под MIT. Доступ к моделям зависит от вашего аккаунта, настроек и условий провайдера.'),
    ],
  }),
  guide('integrations/codex', {
    title: 'Codex web UI on your own server',
    description: 'Use Codex CLI from a desktop or mobile browser. MayPlane runs Codex on your connected machine and lets you review files, Git changes and approvals.',
    sections: [
      s('Connect Codex on a machine', 'Open the machine in Servers, check the installed CLI, and select the account in Settings → Agent accounts. The v0.2.0 agent guide lists ChatGPT device sign-in, an OpenAI API key, and the machine’s Codex profile.'),
      s('Verify the project and access mode', 'Create a chat from the project, choose Codex and an available model, and start with read-only when the task does not need edits. Ask for the entry point of a test in a sample repository. Compare the answer with the file tree.'),
      s('Use Codex from a phone', 'Open your own MayPlane URL in your phone’s browser. Select the same project and chat you use on desktop to read the response or review an approval request. The Codex process stays on the project machine, which needs to remain reachable. No mobile app is required.'),
      s('Review approval requests', 'If an action needs approval, review the exact request and its target independently of the model’s explanation. Review Git changes after an edit. Changing the panel’s machine default does not change the account of an existing chat.'),
    ],
  }, {
    title: 'Веб-интерфейс Codex на своём сервере',
    description: 'Откройте Codex CLI из браузера компьютера или телефона. Код остаётся в рабочей папке, а файлы, изменения Git и разрешения видны рядом с чатом.',
    sections: [
      s('Подключите Codex на машине', 'Проверьте CLI в разделе «Серверы» и выберите аккаунт в «Настройки → Аккаунты агентов». В v0.2.0 описаны вход по коду устройства ChatGPT, ключ OpenAI API и существующий профиль Codex.'),
      s('Проверьте проект и режим доступа', 'Создайте чат в проекте, выберите Codex и доступную модель. Если правки не нужны, начните с чтения: попросите найти точку входа теста в демонстрационном репозитории и сверьте ответ с деревом файлов.'),
      s('Войдите с телефона', 'Откройте свою панель MayPlane в браузере телефона. Выберите тот же проект и чат, что на компьютере: можно прочитать ответ Codex или проверить запрос на разрешение. Агент продолжает работать на машине проекта; она должна оставаться доступной. Отдельное приложение не нужно.'),
      s('Разрешайте только нужные действия', 'Смотрите точное действие и цель запроса, а не только объяснение модели. После правок проверьте Git. Смена аккаунта по умолчанию для машины не переключает аккаунт уже созданного чата.'),
    ],
  }),
  guide('integrations/claude-code', {
    title: 'Claude Code web UI on your own server',
    description: 'Run Claude Code from a browser on the machine that holds your repository. Review files and approvals without moving your checkout into a cloud IDE.',
    sections: [
      s('Choose the machine’s sign-in or an API key', 'Check Claude Code in the machine card. The v0.2.0 guide documents Anthropic API keys and native Claude Code sign-in. Native sign-in stays in that operating-system profile; another machine does not inherit it.'),
      s('Confirm the working folder', 'Add the existing checkout as a project, start a Claude Code chat there, and select an available model. Ask the agent to list the planned files before changing anything.'),
      s('Keep provider and OS permissions in view', 'ACP is not an operating-system sandbox. Review tool requests and keep the working account’s OS access narrow. MayPlane does not include Anthropic usage.'),
    ],
  }, {
    title: 'Веб-интерфейс Claude Code на своём сервере',
    description: 'Работайте с Claude Code в браузере, в том числе с телефона. Агент запускается на машине, где лежит ваша рабочая копия проекта.',
    sections: [
      s('Выберите вход на машине или API-ключ', 'Проверьте Claude Code в карточке машины. Для v0.2.0 описаны ключ Anthropic API и штатный вход. Штатный вход остаётся в профиле пользователя ОС и не переносится на другие машины.'),
      s('Проверьте рабочую папку', 'Добавьте папку проекта, создайте в ней чат Claude Code и выберите доступную модель. Перед правками попросите перечислить файлы, которые планируется менять.'),
      s('Учитывайте права пользователя ОС', 'ACP не является системной песочницей. Проверяйте запросы инструментов и ограничивайте права рабочего пользователя. MayPlane не включает доступ к моделям Anthropic.'),
    ],
  }),
  guide('integrations/opencode', {
    title: 'Self-hosted OpenCode web UI',
    description: 'Use OpenCode CLI from your browser on a connected machine. Choose the models available in your OpenCode profile and review changes beside the chat.',
    sections: [
      s('Start with a working OpenCode profile', 'Check the CLI on the machine owning the project. Use its existing profile or a provider sign-in available in the installed OpenCode version.'),
      s('Select a model in a new project chat', 'The model list follows the CLI, folder and account. A local model may be usable if your installed agent and provider configuration support it; MayPlane does not host model inference.'),
      s('Keep a first task read-only', 'Ask for the project’s documented test command without running it. Review any ACP permission request and do not assume that the protocol itself isolates operating-system access.'),
    ],
  }, {
    title: 'Веб-интерфейс OpenCode на своём сервере',
    description: 'Запускайте OpenCode из браузера на подключённой машине. Используйте модели из своего профиля CLI и проверяйте изменения в Git рядом с чатом.',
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
    title: 'Remote AI coding from your phone or browser',
    description: 'Use Codex, Claude Code or OpenCode from a mobile or desktop browser. The agent runs in the project folder on your own VPS or computer.',
    sections: [
      s('Use the connection that matches the machine', 'For a Linux VPS you administer, add it over SSH with an account that has only the required access. For your own Windows, macOS or Linux computer behind NAT, pair the outbound connector.'),
      s('Add your existing project folder', 'Confirm which machine and folder hold the work. Start a chat with that machine’s CLI and selected account. Ask it to read the README before granting edit access.'),
      s('Open an existing chat from your phone', 'Open the securely reachable HTTPS panel in a mobile browser and sign in as the owner. Pick your project and resume its chat. To check that you have the right machine and working folder, ask the agent to read the repository README and name the documented test command without running it.'),
      s('Review before leaving the desk', 'Check Git changes and pending tool requests. The mobile browser shows the workspace but does not make an offline machine reachable or turn MayPlane into a native mobile IDE.'),
    ],
  }, {
    title: 'Codex, Claude Code и OpenCode с телефона',
    description: 'Запускайте ИИ-агентов с телефона через браузер. Код и рабочие инструменты остаются на вашем VPS или компьютере.',
    sections: [
      s('Подключите машину подходящим способом', 'Добавьте свой Linux VPS по SSH под пользователем с необходимыми правами. Для Windows, macOS или Linux за NAT используйте исходящий коннектор.'),
      s('Добавьте существующую папку', 'Сверьте машину и путь. Начните чат с CLI и аккаунтом этой машины. Прежде чем разрешать правки, попросите прочитать README.'),
      s('Откройте чат с телефона', 'Откройте защищённый HTTPS-адрес своей панели и войдите как владелец. Выберите проект и продолжите чат. Чтобы проверить, что выбраны правильная машина и папка, попросите агента найти в README команду тестов, но не выполнять её.'),
      s('Проверьте изменения перед уходом', 'Посмотрите Git и ожидающие запросы инструментов. Интерфейс работает в мобильном браузере, но не делает выключенную машину доступной и не заменяет нативную IDE.'),
    ],
  }),
  guide('use-cases/self-hosted-ai', {
    title: 'Self-hosted dashboard for AI coding agents',
    description: 'Run Codex, Claude Code and OpenCode on your own machines. Learn what MayPlane hosts, where the agent runs, and what your AI provider may receive.',
    sections: [
      s('Keep the panel under your control', 'Install MayPlane on your own machine and add the project host. The selected CLI runs on the machine that owns the project or chat.'),
      s('Choose the model path explicitly', 'Use an existing provider account or CLI profile. There is no bundled subscription. Local inference depends on whether the selected agent and its provider setup support a local backend; MayPlane is not a model server.'),
      s('Decide what can leave the machine', 'A hosted provider may receive prompts and relevant context. Review your provider terms and do not share real secrets for a first test. Operations are bounded by the chosen account, machine and access mode.'),
    ],
  }, {
    title: 'Панель для ИИ-агентов на своём сервере',
    description: 'Разместите панель для Codex, Claude Code и OpenCode у себя. Узнайте, где запускается агент, где лежат файлы и куда отправляются запросы к моделям.',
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
    title: 'Self-hosted VPS monitoring for developers',
    description: 'Monitor CPU, memory and disk usage on a VPS. Check the affected service, inspect Docker or systemd logs and investigate from the linked project chat.',
    sections: [
      s('Collect a baseline', 'Connect a Linux server over SSH or pair a supported connector computer. Record what normal CPU, RAM and disk usage look like while your service is healthy. Available metrics depend on the machine and transport.'),
      s('Correlate time, not just peaks', 'When users report errors, compare timestamps against available machine metrics and service checks, then read the component logs. A coincident peak is a clue, not proof.'),
      s('Distinguish a host problem from a service problem', 'A reachable VPS can still serve HTTP 503. If one service fails while resource graphs stay near baseline, open its status and component logs before changing the host. Distinguish a successful machine connection from an application health check.'),
      s('Keep specialized monitoring where you need it', 'MayPlane brings working context into a single-owner workspace. Keep your existing alerts, long-term retention or observability stack if you rely on them.'),
    ],
  }, {
    title: 'Мониторинг VPS: нагрузка и логи сервисов',
    description: 'Смотрите загрузку CPU, память и диск, проверяйте состояние сервисов и читайте логи Docker или systemd в панели на своём сервере.',
    sections: [
      s('Посмотрите обычную нагрузку', 'Подключите Linux-сервер по SSH или компьютер через коннектор. Зафиксируйте нормальные значения CPU, RAM и диска: позже будет с чем сравнить. Набор метрик зависит от машины и способа подключения.'),
      s('Сопоставьте время событий', 'При ошибках пользователей сверьте время с метриками машины и состоянием сервиса, затем откройте журнал компонента. Одновременный рост нагрузки сам по себе не доказывает причину.'),
      s('Отделите сбой сервиса от сбоя сервера', 'Доступный VPS может при этом возвращать HTTP 503 для одного приложения. Если сбой затронул только сервис, а графики близки к обычным, сначала откройте статус и логи его компонента. Доступность сервера и состояние приложения показывают разные вещи.'),
      s('Не отказывайтесь от нужных инструментов', 'MayPlane собирает рабочий контекст владельца. Если у вас настроены оповещения, долгое хранение метрик или отдельная система наблюдаемости, сохраняйте её там, где она нужна.'),
    ],
  }),
  guide('use-cases/docker-management', {
    title: 'Docker monitoring and log analysis with AI',
    description: 'Check a Docker Compose service, read its logs and use a linked AI agent to investigate an HTTP 503. Try the MayPlane example before installing.',
    sections: [
      s('Discover an existing workload', 'In Services, add a card from an existing Docker container or Compose component on the machine you administer. Add a check only if the service has an endpoint the machine can reach.'),
      s('Inspect the relevant component', 'Use the card’s logs and status. For a multi-component service, start with the component that produced the error instead of assuming something visible in a neighboring container caused it.'),
      s('Practice with an HTTP 503', 'Open the interactive demo and select Services → Checkout API → Logs. The sample service reports HTTP 503 and its Compose logs show connection-pool timeouts. Open the linked chat to see how to formulate the next check. These are sample data and a scripted demo response, not an actual incident or a live AI call.'),
      s('Start a bounded investigation', 'Link the card to its project and start a chat. Ask the agent to separate evidence from hypotheses and suggest one read-only next check. Review the exact command and target before approving actions. MayPlane does not replace a container deployment platform.'),
    ],
  }, {
    title: 'Мониторинг Docker и разбор логов с ИИ',
    description: 'Проверьте сервис Docker Compose, откройте логи и разберите HTTP 503 с ИИ-агентом в чате проекта. Сценарий можно пройти в интерактивном демо.',
    sections: [
      s('Найдите запущенный компонент', 'В разделе «Сервисы» добавьте карточку существующего контейнера Docker или компонента Compose на своей машине. HTTP-проверку указывайте только для адреса, доступного с неё.'),
      s('Выберите нужный журнал', 'Проверьте статус и логи карточки. Если у сервиса несколько компонентов, начните с того, который выдал ошибку, а не с первого заметного сообщения в соседнем контейнере.'),
      s('Попробуйте на примере HTTP 503', 'В интерактивном демо откройте «Сервисы → Checkout API → Логи». Учебный сервис возвращает HTTP 503, а в логах Compose видны тайм-ауты пула соединений. Откройте связанный чат и посмотрите, как сформулировать следующую проверку. В демо используются тестовые данные и заранее подготовленный ответ, без запроса к модели.'),
      s('Ограничьте первый запрос к агенту', 'Свяжите карточку с проектом и откройте чат. Попросите отделить факты от догадок и предложить одну проверку без изменений. Перед разрешением действия сверьте команду и цель. MayPlane не заменяет платформу развёртывания контейнеров.'),
    ],
  }),
  guide('docs', {
    title: 'Install and run MayPlane',
    description: 'Recommended one-command VPS setup, pinned release, first sign-in and updates.',
    sections: [
      s('Open the panel locally or through SSH', 'Open http://127.0.0.1:8788 in your browser. For local-only mode on a remote VPS, run the tunnel below on your workstation and replace the example SSH destination. For a public IP or domain, follow the upstream HTTPS requirements.', tunnel),
      s('Run the pinned checkout yourself', 'Install Node.js 24 LTS and Git first. Open http://127.0.0.1:8788 after setup and sign in with the generated owner credentials.', sourceInstall),
      s('Understand what the update command installs', 'For Ubuntu or Debian with systemd. Back up the database and encryption key, finish active agent tasks and close terminals first: restarting interrupts active processes. This command switches the saved update channel to stable (latest). To pin v0.3.0, substitute --version v0.3.0 for --version latest. Installations from Git have a separate guide.', update),
      s('Storage and safe operation', 'The system install normally stores data in /var/lib/mayplane and configuration and encryption key in /etc/mayplane/mayplane.env. Source defaults are .runner-data/ and .env.runner. Keep backups private and retain the original key if you need to restore encrypted data. Provider requests can contain prompts and relevant context.'),
    ],
  }, {
    title: 'Установка и запуск MayPlane',
    description: 'Рекомендуемая установка на VPS одной командой, фиксированный релиз, первый вход и обновление.',
    sections: [
      s('Откройте панель локально или через SSH', 'Откройте http://127.0.0.1:8788. Если панель в локальном режиме стоит на VPS, выполните команду ниже на своём компьютере и подставьте имя SSH-пользователя и адрес. Для публичного IP или домена соблюдайте требования к HTTPS из руководства проекта.', tunnel),
      s('Запустите закреплённую версию из исходников', 'Установите Node.js 24 LTS и Git. После запуска откройте http://127.0.0.1:8788 и войдите по выданным данным владельца.', sourceInstall),
      s('Проверьте, на какую версию обновляет команда', 'Для Ubuntu и Debian с systemd. Сначала сохраните резервную копию базы и ключа, завершите активные задачи агентов и закройте терминалы: перезапуск прерывает активные процессы. Команда переключает канал на стабильный (latest). Чтобы закрепиться на v0.3.0, вместо --version latest укажите --version v0.3.0. Для установки из Git существует отдельная инструкция.', update),
      s('Данные и безопасная эксплуатация', 'При системной установке база обычно хранится в /var/lib/mayplane, а конфигурация и ключ в /etc/mayplane/mayplane.env. При запуске из исходников это .runner-data/ и .env.runner. Храните резервные копии закрыто: для восстановления зашифрованных данных нужен исходный ключ. Запросы к моделям могут передавать текст и контекст провайдеру.'),
    ],
  }),
  guide('docs/mcp', {
    title: 'MCP: manage your servers from an AI chat',
    description: 'Connect ChatGPT, Claude or another compatible MCP client to MayPlane. Check services, inspect logs and delegate tasks to your own agents. Learn how to connect with direct HTTPS or free Relay, with access and approvals under your control.',
    sections: [],
  }, {
    title: 'MCP: управление серверами прямо из AI-чата',
    description: 'Подключите ChatGPT, Claude или другой совместимый MCP-клиент к MayPlane. Проверяйте сервисы, читайте логи и поручайте задачи своим агентам. Узнайте, как подключиться напрямую или через бесплатный Relay и управлять правами доступа.',
    sections: [],
  }),
  guide('changelog', {
    title: 'MayPlane changelog: v0.3.0 MCP and Relay',
    description: 'Published release notes and clear separation between stable releases and upstream changes.',
    sections: [
      s('v0.3.0 · 29 December 2026', 'Since v0.2.2: scoped MCP connections with machine selection, expiry and independent rules for logs, chats, projects, services, commands and tasks. Revoke a connection in Settings. Native and external requests appear together in Approvals. Delegating to a configured Codex, Claude Code or OpenCode agent and direct SSH commands require explicit owner approval when enabled. Optional free MayPlane Relay gives local installations an individual MCP URL without inbound ports. Create or edit service cards from chats, open service pages, and access private web interfaces on SSH machines after configuring an HTTPS zone; Relay does not expose those pages. The installer preserves the selected update channel and shows the installed version.'),
      s('v0.2.0 · 11 December 2026', 'The first public release includes a self-hosted, single-owner workspace, resource monitoring for SSH and connector machines, Docker/Compose/systemd status and logs, and project chats with Codex, OpenCode, and Claude Code.'),
      s('Project and browser experience', 'This release documents project file and Git diff views, approval prompts, English and Russian UI, a mobile browser layout, and example desktop and mobile walkthroughs.'),
      s('Installation and upgrades', 'Starting with v0.2.2, the one-command installer defaults to the latest stable release. Set --version main to opt into development, or specify an exact tag to pin a release. The new updater reuses that choice; legacy installs without a saved choice still follow main.'),
    ],
  }, {
    title: 'История выпусков MayPlane: MCP и Relay в v0.3.0',
    description: 'Что вошло в опубликованные релизы и чем они отличаются от изменений в main.',
    sections: [
      s('v0.3.0 · 29 декабря 2026', 'Со времени v0.2.2: подключения MCP с выбором машин, сроком доступа и отдельными правилами для логов, чатов, проектов, сервисов, команд и задач. Владелец может отозвать подключение в настройках. В едином разделе «Подтверждения» видны запросы внешних клиентов и нативных агентов. Делегирование настроенному Codex, Claude Code или OpenCode и прямые SSH-команды требуют явного согласия владельца, если разрешены. Бесплатный опциональный Relay выдаёт локальной панели индивидуальный MCP-адрес без входящих портов. Карточки сервисов можно создавать и редактировать из чатов, открывать страницы сервисов и приватные веб-интерфейсы SSH-машин после настройки HTTPS-зоны. Relay эти страницы не публикует. Установщик сохраняет канал обновления, панель показывает установленную версию.'),
      s('v0.2.0 · 11 декабря 2026', 'Первый публичный релиз: self-hosted панель для одного владельца, метрики SSH-машин и компьютеров с коннектором, состояние и логи Docker, Compose и systemd, чаты проектов с Codex, OpenCode и Claude Code.'),
      s('Работа в проекте и браузере', 'В релизе описаны просмотр файлов и изменений Git, запросы разрешений, английский и русский интерфейс, мобильная компоновка и демонстрации для компьютера и телефона.'),
      s('Установка и обновление', 'С v0.2.2 установка одной командой по умолчанию ставит последний стабильный релиз. Для ветки разработки укажите --version main, для фиксированной версии — точный тег. Новый установщик учитывает этот выбор при обновлении. Старые установки без сохранённого выбора продолжают обновляться из main.'),
    ],
  }),
];
