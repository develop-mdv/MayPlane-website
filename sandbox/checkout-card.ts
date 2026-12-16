/** Real MayPlane HTML/CSS card; all values belong to the Orbit Store demo. */
export function checkoutCard(lang: 'en' | 'ru', machineId: string) {
  const t = (en: string, ru: string) => lang === 'ru' ? ru : en;
  return {
    metricsMachineId: machineId,
    metricsUrl: '',
    fields: [{ label: t('Environment', 'Среда'), value: t('Demo data', 'Демоданные'), type: 'badge' }],
    metrics: [
      { label: t('Readiness status', 'Статус проверки готовности'), path: 'http.readiness', unit: '', warningAt: 400, criticalAt: 500 },
      { label: t('Waiting for a connection', 'Ожидают соединения'), path: 'queue.waiting', unit: '', warningAt: 10, criticalAt: 25 },
      { label: t('Container CPU', 'CPU контейнера'), source: 'runtime', path: 'cpuCores', unit: 'vCPU' },
    ],
    design: {
      html: `<section class="mp-board" aria-label="${t('Checkout incident overview','Обзор сбоя Checkout')}">
        <header class="mp-top"><div><p class="mp-kicker">ORBIT STORE <span aria-hidden="true">/</span> ${t('OPERATIONS','ЭКСПЛУАТАЦИЯ')}</p>
        <h2 data-mayplane-service="name">Checkout API</h2><p class="mp-caption">${t('Readiness check failed · Docker Compose','Проверка готовности не прошла · Docker Compose')}</p></div>
        <div class="mp-http"><span>HTTP</span><strong data-mayplane-metric="http.readiness">503</strong></div></header>
        <div class="mp-grid">
          <article><p class="mp-label">${t('Waiting for a connection','Ожидают соединения')}</p><strong class="mp-number" data-mayplane-metric="queue.waiting">17</strong>
          <meter min="0" max="25" low="10" high="24" optimum="0" data-mayplane-metric="queue.waiting" aria-label="${t('Database queue pressure','Очередь соединений с базой')}"></meter>
          <small>${t('Warning at 10 · critical at 25','Предупреждение от 10 · критично от 25')}</small></article>
          <article><p class="mp-label">${t('Container CPU','CPU контейнера')}</p><strong class="mp-number" data-mayplane-metric="runtime:cpuCores">0.42 vCPU</strong>
          <small>${t('Container running. Database connection times out.','Контейнер работает. Сбой при подключении к базе.')}</small></article>
        </div>
        <aside class="mp-next"><span class="mp-chevron" aria-hidden="true">›</span><div><b>${t('Next check','Что проверить')}</b>
          <p>${t('Open Logs and compare the 503 timestamp with the connection pool timeouts.','Открой логи и сопоставь время 503 с тайм-аутами пула соединений.')}</p></div></aside>
        <footer><span>${t('Custom service card · Edge West','Кастомная карточка · Edge West')}</span><span class="mp-tag" data-mayplane-field="${t('Environment','Среда')}">${t('Demo data','Демоданные')}</span></footer>
      </section>`,
      css: `
        .mp-board{box-sizing:border-box;color:#eaf1ee;background:#141e22;border:1px solid #3b5558;border-radius:14px;padding:clamp(13px,3vw,26px);font:500 14px/1.45 system-ui,sans-serif}
        .mp-board p,.mp-board h2{margin:0}.mp-top{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap}
        .mp-kicker{font:650 clamp(9px,2.4vw,11px)/1.35 ui-monospace,monospace;letter-spacing:.085em;color:#a6d7c5}
        .mp-kicker span{color:#7d9e93}.mp-board h2{font-size:clamp(24px,6vw,36px);line-height:1.04;letter-spacing:-.043em;margin:8px 0}
        .mp-caption,.mp-board small,.mp-board footer{color:#b4c6c7}.mp-caption{font-size:12px}
        .mp-http{display:inline-flex;align-items:center;gap:6px;border:1px solid #b27869;border-radius:7px;background:#322325;color:#ffd9c8;padding:5px 8px;white-space:nowrap;font:650 11px ui-monospace,monospace}
        .mp-http strong{font-size:17px}.mp-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,225px),1fr));gap:9px;margin:17px 0 11px}
        .mp-grid article{min-width:0;background:#1e2d32;border:1px solid #365053;border-radius:10px;padding:12px;display:grid;align-content:start;gap:6px}
        .mp-label{font-size:12px;color:#d0dfde}.mp-number{font:700 clamp(20px,5vw,27px)/1.16 ui-monospace,monospace;color:#bce6ce;font-variant-numeric:tabular-nums}
        .mp-number[data-tone=warning]{color:#ffcf91}.mp-number[data-tone=danger]{color:#ffb1a3}
        .mp-board meter{width:100%;height:10px;display:block;accent-color:#e7ad69}
        .mp-board meter::-webkit-meter-bar{background:#121c21;border:0;border-radius:4px}
        .mp-board meter::-webkit-meter-suboptimum-value{background:#e7ad69;border-radius:4px}
        .mp-board small{font-size:11px}
        .mp-next{display:flex;gap:9px;padding:10px 11px;border:1px solid #35564a;border-radius:8px;background:#182923;color:#deeee3}
        .mp-chevron{color:#a7e1be;font:700 19px/1 ui-monospace,monospace}.mp-next b{font-size:12px}
        .mp-next p{font-size:12px;color:#c2d5cb;margin-top:3px}
        .mp-board footer{display:flex;gap:6px 12px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin-top:11px;font-size:10px}
        .mp-tag{border:1px solid #526b61;border-radius:20px;padding:1px 5px}
        @media(max-width:430px){
          .mp-top{position:relative;display:block}
          .mp-kicker{padding-right:74px;letter-spacing:.045em}
          .mp-http{position:absolute;top:0;right:0}
          .mp-grid{margin:12px 0 9px}
          .mp-grid article{padding:10px}
        }
      `,
    },
  };
}
