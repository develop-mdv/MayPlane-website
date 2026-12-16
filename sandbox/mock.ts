/** Browser-only demo transport; never forwards a request or writes to storage. */
export function installDemoTransport(lang: 'en' | 'ru') {
  const t = (en: string, ru: string) => lang === 'ru' ? ru : en;
  const disabled = t('Unavailable in the sandbox. No real accounts or servers are connected.', 'Недоступно в песочнице. Реальные аккаунты и серверы не подключены.');
  const at = (delta = 0) => new Date(Date.parse('2026-12-15T11:24:00.000Z') + delta).toISOString();
  const cpu = [18, 19, 20, 23, 24, 21, 29, 34, 30, 42, 43, 41];
  const gib = 1024 ** 3;
  const machine = {
    id: 'edge-west', name: 'Edge West', hostname: 'edge-west.demo.invalid', host: 'edge-west.demo.invalid',
    port: 22, username: 'demo', transport: 'local', platform: 'linux', homePath: '/home/demo',
    region: t('Demo lab','Демо-стенд'), status: 'online', specs: '4 vCPU · 8 GB RAM · 80 GB',
    cpu: 41, memory: 54, disk: 33, cpuCores: 4, uptime: 92_000,
    memoryUsedBytes: 4.32 * gib, memoryTotalBytes: 8 * gib, memoryAvailableBytes: 3.68 * gib,
    diskUsedBytes: 26.4 * gib, diskTotalBytes: 80 * gib, diskAvailableBytes: 53.6 * gib,
    networkRx: 1_131_000, networkTx: 389_000, checkedAt: at(),
    notes: t('Sample service host. Metrics are generated fixtures.', 'Демонстрационный хост. Метрики заданы для примера.'),
    history: cpu.map((value, i) => ({
      at: at((i - 11) * 60_000), cpu: value, memory: 47 + Math.round(i * .6), disk: 33,
      cpuCores: 4, memoryUsedBytes: (47 + i * .6) / 100 * 8 * gib, memoryTotalBytes: 8 * gib,
      diskUsedBytes: 26.4 * gib, diskTotalBytes: 80 * gib,
      networkRx: 850_000 + i * 31_000, networkTx: 305_000 + i * 7_000,
    })),
  };
  const path = '/home/demo/orbit-store';
  const project = { id: 'orbit-store', name: 'Orbit Store', machineId: machine.id, path, repo: '', createdAt: at(-3_600_000) };
  const base = { projectId: project.id, machineId: machine.id, environment: 'demo', url: '', healthUrl: '', notes: '',
    status: 'running', checkedAt: at(), startedAt: at(-86_400_000), restarts: 0, instances: { running: 1, found: 1 } };
  const services = [
    { ...base, id: 'checkout', name: 'Checkout API',
      description: t('Checkout backend for the fictional Orbit Store.', 'Сервис оформления заказов вымышленного Orbit Store.'),
      directory: path + '/checkout', source: { type: 'compose', stack: 'orbit-store', component: 'checkout' },
      health: 'unhealthy', http: { status: 'failed', code: 503 }, cpuCores: 0.42, memoryBytes: 370 * 1024 ** 2,
      customization: {
        fields: [{ label: t('Runtime', 'Среда'), value: 'Docker Compose', type: 'badge' }],
        metrics: [{ label: t('Container CPU', 'CPU контейнера'), source: 'runtime', path: 'runtime:cpuCores', unit: 'vCPU' }], metricsUrl: '',
      },
    },
    { ...base, id: 'storefront', name: 'Storefront', description: t('Sample storefront frontend.', 'Витрина демонстрационного магазина.'),
      directory: path + '/storefront', source: { type: 'compose', stack: 'orbit-store', component: 'storefront' },
      health: 'healthy', http: { status: 'ok', code: 200 }, cpuCores: 0.12, memoryBytes: 104 * 1024 ** 2,
    },
  ];
  const providers = ['codex', 'claude', 'opencode'] as const;
  type Provider = (typeof providers)[number];
  const names: Record<Provider, string> = { codex: 'Codex', claude: 'Claude Code', opencode: 'OpenCode' };
  const models: Record<Provider, [string, string][]> = {
    codex: [['demo-codex-balanced', 'Codex · Balanced (demo)'], ['demo-codex-fast', 'Codex · Fast (demo)']],
    claude: [['demo-claude-balanced', 'Claude Code · Balanced (demo)'], ['demo-claude-deep', 'Claude Code · Deep (demo)']],
    opencode: [['demo-opencode-default', 'OpenCode · Default (demo)'], ['demo-opencode-local', 'OpenCode · Local (demo)']],
  };
  const accounts = providers.map(provider => ({
    id: 'demo-' + provider, provider, vendor: provider, name: names[provider] + ' · Demo',
    status: 'connected', createdAt: at(), updatedAt: at(),
  }));
  function catalog(provider: Provider) {
    return { defaultModelId: models[provider][0][0], updatedAt: at(),
      models: models[provider].map(([id, name], i) => ({ id, name, isDefault: i === 0, reasoning: [], defaultReasoning: '' })),
    };
  }
  type Message = { id: string; role: 'user' | 'assistant'; content: string; createdAt: string };
  type Session = { id: string; projectId: string | null; serviceId?: string; machineId: string; provider: Provider;
    title: string; model: string; mode: string; status: 'idle'; archived: boolean; createdAt: string; updatedAt: string;
    accountId?: string | null; messages: Message[]; approvals: [] };
  let sequence = 2;
  const sessions: Session[] = [{
    id: 'checkout-chat', projectId: project.id, serviceId: 'checkout', machineId: machine.id, provider: 'codex',
    title: t('Checkout 503 investigation', 'Разбор ошибки 503 в Checkout'), model: models.codex[0][0],
    mode: 'default', status: 'idle', archived: false, createdAt: at(-300_000), updatedAt: at(-120_000),
    accountId: 'demo-codex',
    messages: [
      { id: 'message-1', role: 'user', content: t('Why is Checkout API returning 503?', 'Почему Checkout API возвращает 503?'), createdAt: at(-300_000) },
      { id: 'message-2', role: 'assistant',
        content: t('**Demo diagnosis:** the container is running, but it returns HTTP 503 after a database connection-pool timeout. Compare the timeout with pool saturation in the sample logs before changing anything.',
          '**Демо-разбор:** контейнер запущен, но отдаёт HTTP 503 после тайм-аута подключения к базе. Сначала сопоставь время ошибки с заполнением пула в демонстрационных логах.'),
        createdAt: at(-120_000) },
    ],
    approvals: [],
  }];
  const summary = ({ messages: _messages, approvals: _approvals, ...session }: Session) => session;
  const snapshot = () => ({
    projects: [project], services, sessions: sessions.map(summary), accounts, localMachineId: machine.id,
    host: { name: machine.name, platform: 'linux', username: 'demo' },
    connection: { connectorUrl: null },
    capabilities: { replyPush: false, chatExecution: false, chatAttachments: false, chatAgentModes: false,
      chatEditing: false, serviceChat: true, serviceWorkspace: true, hostSsh: false },
  });
  const reply = (prompt: string) => {
    if (/next|check|verify|следующ|проверь|что даль/i.test(prompt))
      return t('**Demo reply:** compare active and waiting connections, then correlate them with readiness failures. This is a read-only suggestion. The sandbox did not run anything.',
        '**Демо-ответ:** сравни количество активных и ожидающих соединений со временем ошибок readiness. Это подсказка для проверки без изменений: песочница ничего не запускала.');
    if (/log|503|pool|пул|лог/i.test(prompt))
      return t('**Demo reply:** the fixture shows 20 active connections and 17 waiting. The readiness check returns HTTP 503 while liveness still returns 200. This points to a saturated database pool, not a stopped container.',
        '**Демо-ответ:** в примере 20 активных соединений и 17 ожидающих. Проверка готовности отдаёт HTTP 503, хотя проверка состояния всё ещё отвечает 200. Похоже на заполненный пул, а не на остановку контейнера.');
    return t('**Demo reply:** this is a canned response, not a live model. Try asking about the **503**, sample **logs**, or the next **check**.',
      '**Демо-ответ:** это заготовленный сценарий, а не живая модель. Попробуй спросить про **503**, **логи** или следующую **проверку**.');
  };
  const respond = (value: unknown, status = 200) =>
    new Response(JSON.stringify(value), { status, headers: { 'Content-Type': 'application/json' } });
  const reject = () => respond({ error: disabled }, 403);
  const object = (body: unknown): Record<string, unknown> =>
    (typeof body === 'object' && body !== null && !Array.isArray(body) ? body : {}) as Record<string, unknown>;

  window.fetch = async (input, init) => {
    const source = input instanceof Request ? input.url : String(input);
    let route: URL;
    try { route = new URL(source, location.href); } catch { return reject(); }
    if (route.origin !== new URL(location.href).origin || !route.pathname.startsWith('/api/')) return reject();
    const method = String(init?.method || (input instanceof Request ? input.method : 'GET')).toUpperCase();
    const key = route.pathname.slice(4);
    let data: Record<string, unknown> = {};
    if (typeof init?.body === 'string') {
      try { data = object(JSON.parse(init.body)); } catch { return reject(); }
    } else if (init?.body != null) return reject();
    if (method === 'GET') {
      if (key === '/auth/session') return respond({ authenticated: true, configured: true, user: { username: 'Demo' }, csrf: 'local-demo' });
      if (key === '/state') return respond({ servers: [machine], projects: [], jobs: [], gitConnections: [] });
      if (key === '/hub') return respond(snapshot());
      if (services.some(item => key === '/hub/services/' + item.id + '/input-fields')) return respond({ fields: [] });
      const service = key.match(/^\/hub\/services\/([a-z-]+)(\/logs\/0)?$/);
      if (service) {
        const selected = services.find(item => item.id === service[1]);
        if (!selected) return reject();
        if (service[2]) {
          const logs = selected.id === 'checkout' ? [
            'GET /live 200 4ms',
            'WARN database pool: active=20 idle=0 waiting=17 max=20',
            'ERROR timeout while waiting for a database connection',
            'GET /ready 503 5001ms',
            'GET /api/checkout 503 5002ms',
          ] : ['Storefront started on port 3000', 'GET /health 200 5ms', 'GET / 200 17ms'];
          return respond({ lines: logs.map((line, i) => ({ at: at((i - logs.length) * 1400), source: selected.id, text: line })), warning: '' });
        }
        return respond({ ...selected, history: [{ at: at(-180_000), status: 'running', health: 'healthy', http: 'ok' },
          { at: at(), status: 'running', health: selected.health, http: selected.http.status }] });
      }
      const chat = sessions.find(item => key === '/hub/sessions/' + item.id);
      if (chat) return respond(chat);
      if (/^\/hub\/sessions\/[a-z\d-]+\/notice-preview$/.test(key)) return respond({ reply: null, request: null });
    }
    const agent = key.match(/^\/hub\/machines\/edge-west\/agents\/(codex|claude|opencode)(?:\/(models|limits))?$/);
    if (agent) {
      const provider = agent[1] as Provider;
      if (agent[2] === 'models' && ['GET', 'POST'].includes(method)) return respond(catalog(provider));
      if (agent[2] === 'limits' && ['GET', 'POST'].includes(method)) return respond({ machineId: machine.id, provider, accountId: null,
        status: 'unsupported', fetchedAt: at(), availableResets: null, buckets: [] });
      if (!agent[2] && method === 'GET') return respond({ installed: true, ready: true, account: { type: 'demo' }, models: catalog(provider).models });
    }
    if (method === 'POST' && key === '/hub/services/refresh' && data.machineId === machine.id) return respond({ ok: true });
    if (method === 'POST' && key === '/hub/machines/edge-west/metrics') return respond(machine);
    if (method === 'POST' && key === '/hub/local') return respond(machine);
    if (method === 'PATCH' && /^\/hub\/sessions\/[a-z\d-]+$/.test(key)) {
      const session = sessions.find(item => key === '/hub/sessions/' + item.id);
      if (!session || !models[session.provider].some(([id]) => id === data.model)
        || data.reasoning || ('accountId' in data) || Object.keys(data).some(key => key !== 'model' && key !== 'reasoning')) return reject();
      session.model = data.model as string;
      return respond(summary(session));
    }
    if (method === 'POST' && key === '/hub/sessions' && sessions.length < 12) {
      if (data.machineId !== machine.id) return reject();
      const p = providers.find(p => p === data.provider);
      if (!p) return reject();
      const service = services.find(service => service.id === data.serviceId);
      const model = models[p].find(([id]) => id === data.model)?.[0] ?? models[p][0][0];
      const id = 'demo-chat-' + ++sequence;
      const chat: Session = { id, machineId: machine.id, provider: p, model, mode: 'default',
        projectId: service || data.projectId === project.id ? project.id : null,
        ...(service ? { serviceId: service.id } : {}),
        title: service?.name || t('New demo chat', 'Новый демо-чат'), status: 'idle', archived: false,
        createdAt: at(sequence * 1000), updatedAt: at(sequence * 1000), messages: [], approvals: [],
      };
      sessions.unshift(chat);
      return respond(summary(chat), 201);
    }
    if (method === 'POST' && key.endsWith('/message')) {
      const chat = sessions.find(item => key === '/hub/sessions/' + item.id + '/message');
      const message = typeof data.message === 'string' ? data.message.trim().slice(0, 1000) : '';
      if (!chat || !message || chat.messages.length >= 30) return reject();
      const when = at(++sequence * 1000);
      chat.messages.push({ id: 'message-' + sequence, role: 'user', content: message, createdAt: when });
      chat.messages.push({ id: 'message-' + ++sequence, role: 'assistant', content: reply(message), createdAt: at(sequence * 1000) });
      chat.updatedAt = at(sequence * 1000);
      return respond({ ok: true });
    }
    return reject();
  };
}
