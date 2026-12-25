import { COUNTRIES, CLUB_TEMPLATES, FORMATIONS, POS_GROUPS, POS_LABELS_CZ } from '../data/leagues.js';
import {
  createCareerWorld,
  autoPickLineup,
  getClubRatings,
  EURO_SCHEDULE_MAP,
  DOMESTIC_CUP_MAP
} from '../engine/world.js?v=24';
import {
  MENTALITIES,
  simulateMatchInstant,
  createLiveMatch,
  stepLiveMatchMinute,
  performLiveSub
} from '../engine/match.js?v=21';
import {
  SEASON_MONTHS,
  getMonthIndexForRound,
  getRoundDateInfo,
  getTransferWindowStatus,
  computeStandings,
  getNextUserMatch,
  completeEuroStage,
  completeDomesticCupStage,
  completeLeagueRound,
  awardMatchRevenue,
  evaluateManagerAfterMatch,
  acceptNewManagerJob,
  processEndOfSeason
} from '../engine/season.js?v=21';
import {
  ROLE_LABELS,
  DEV_PLANS,
  getEgoLabel,
  getMaxContractYears,
  getClubWageSummary,
  calcWageOverflow,
  formatMoney,
  formatWage,
  searchTransferMarket,
  assignScout,
  tickScoutsAndOffers,
  promoteYouthPlayer,
  evaluateClubBid,
  evaluateLoanOffer,
  evaluatePlayerContract,
  completeIncomingTransfer,
  completeIncomingLoan,
  exerciseLoanOption,
  completeContractRenewal,
  evaluateOutgoingCounter,
  respondIncomingOffer
} from '../engine/transfers.js?v=20';
import { listSaves, saveWorld, loadWorld, deleteSave } from '../engine/storage.js';
import {
  escapeHtml,
  renderCrest,
  renderOvrBadge,
  renderPosTag,
  renderStaminaBar,
  showToast,
  openModal,
  closeModal
} from './components.js';

// Global UI state
const IS_LOCAL_TEST = ['localhost', '127.0.0.1'].includes(window.location.hostname);
const state = {
  world: null,
  tab: 'home', // 'home' | 'squad' | 'transfers' | 'competitions' | 'club'
  squadSub: 'lineup', // 'lineup' | 'table' | 'roles' | 'academy'
  transferSub: 'search', // 'search' | 'scouts' | 'youth' | 'offers'
  compSub: 'leagues', // 'leagues' | 'euro' | 'scorers'
  compCountry: 'CZ',
  compTier: 1,
  compEuro: 'UCL',
  swapSelectedId: null,
  setup: {
    mode: 'classic', // 'classic' | 'rtg'
    managerName: 'Trenér',
    country: 'CZ',
    tier: 1,
    clubId: 'cz_sla',
    rtgName: 'FC Praha United',
    rtgShort: 'PRU',
    rtgPrimary: '#10b981',
    rtgSecondary: '#ffffff'
  },
  filters: {
    query: '',
    pos: 'ALL',
    leagueId: 'ALL',
    minOvr: 60,
    maxAge: 35,
    maxPrice: 500_000_000,
    preset: 'all',
    sortBy: 'ovr_desc'
  },
  live: null,
  liveMatchRef: null,
  liveTimer: null,
  liveSpeed: 2,
  livePaused: false,
  deferredInstallPrompt: null
};

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  state.deferredInstallPrompt = e;
});

function getUserClub() {
  return state.world?.clubs.find(c => c.id === state.world.userClubId) || null;
}

function getClub(id) {
  return state.world?.clubs.find(c => c.id === id) || null;
}

function persist() {
  if (state.world) saveWorld(state.world);
}

// ============================================================
// MAIN RENDER ROUTER
// ============================================================
function render() {
  const app = document.getElementById('app');
  if (!state.world) {
    app.innerHTML = renderSetupScreen();
    bindSetupEvents();
    return;
  }

  const userClub = getUserClub();
  const userLeague = state.world.leagues[userClub.leagueId];
  const totalRounds = userLeague?.rounds?.length || 30;
  const offerCount = state.world.incomingOffers.length;
  const winStatus = getTransferWindowStatus(state.world);
  const curDateInfo = getRoundDateInfo(state.world.round, state.world.season, totalRounds);

  app.innerHTML = `
    <header class="topbar">
      <div class="topbar-club">
        ${renderCrest(userClub, 34)}
        <div style="min-width:0;">
          <div class="topbar-title">${escapeHtml(userClub.name)}</div>
          <div class="topbar-sub">${escapeHtml(userLeague.name)} · ${curDateInfo.monthShort} ${curDateInfo.year} · Kolo ${Math.min(totalRounds, state.world.round + 1)}/${totalRounds}${winStatus.isOpen ? ` · <span style="color:${winStatus.type === 'winter' ? 'var(--blue)' : 'var(--gold)'};font-weight:700;">${winStatus.shortLabel}</span>` : ''}</div>
        </div>
      </div>
      <div class="budget-pill">💰 ${formatMoney(userClub.budget)}</div>
    </header>

    <main class="main-content" id="main-content">
      ${state.tab === 'home' ? renderHomeTab() : ''}
      ${state.tab === 'squad' ? renderSquadTab() : ''}
      ${state.tab === 'transfers' ? renderTransfersTab() : ''}
      ${state.tab === 'competitions' ? renderCompetitionsTab() : ''}
      ${state.tab === 'club' ? renderClubTab() : ''}
    </main>

    <nav class="bottom-nav">
      <button class="nav-btn ${state.tab === 'home' ? 'active' : ''}" data-nav="home">
        <span class="nav-ico">🏠</span><span>Domov</span>
      </button>
      <button class="nav-btn ${state.tab === 'squad' ? 'active' : ''}" data-nav="squad">
        <span class="nav-ico">👕</span><span>Kádr</span>
      </button>
      <button class="nav-btn ${state.tab === 'transfers' ? 'active' : ''}" data-nav="transfers">
        <span class="nav-ico">🔍</span><span>Posily</span>
        ${offerCount > 0 ? `<span class="nav-badge">${offerCount}</span>` : ''}
      </button>
      <button class="nav-btn ${state.tab === 'competitions' ? 'active' : ''}" data-nav="competitions">
        <span class="nav-ico">🏆</span><span>Soutěže</span>
      </button>
      <button class="nav-btn ${state.tab === 'club' ? 'active' : ''}" data-nav="club">
        <span class="nav-ico">⚙️</span><span>Klub</span>
      </button>
    </nav>

    ${state.live ? renderLiveMatchOverlay() : ''}
  `;

  bindAppEvents();
}

// ============================================================
// 0. SETUP / START SCREEN
// ============================================================
function renderSetupScreen() {
  const saves = listSaves();
  const s = state.setup;
  const leagueKey = `${s.country}_${s.tier}`;
  const clubs = CLUB_TEMPLATES[leagueKey] || [];
  if (!clubs.some(c => c[0] === s.clubId) && clubs.length) {
    s.clubId = clubs[0][0];
  }

  return `
    <div class="main-content" style="padding-bottom:32px;">
      <div class="setup-hero">
        <img src="./icons/icon.svg" alt="Kariéra FC" width="68" height="68" style="border-radius:16px;box-shadow:0 8px 24px rgba(16,185,129,0.28);" />
        <h1>Fotbalová Kariéra FC</h1>
        <p>15 evropských zemí · 30 lig + Poháry · Liga národů · Road to Glory od 9. ligy</p>
      </div>

      ${saves.length > 0 ? `
        <div class="card">
          <div class="section-title"><span>Pokračovat v kariéře</span><span>${saves.length} uložení</span></div>
          <div class="col">
            ${saves.map(sv => `
              <div class="player-row" data-load-save="${sv.id}">
                ${renderCrest({ primary: sv.clubPrimary, secondary: '#ffffff', short: sv.clubShort }, 34)}
                <div class="player-info">
                  <div class="player-name">${escapeHtml(sv.clubName)}</div>
                  <div class="player-meta">
                    <span>${escapeHtml(sv.managerName)}</span>
                    <span>· Sezóna ${sv.season} (Kolo ${Math.min(30, sv.round + 1)})</span>
                    ${sv.mode === 'rtg' ? '<span>· 🌟 RTG</span>' : ''}
                  </div>
                </div>
                <button class="btn btn-primary btn-sm" data-load-save="${sv.id}">Hrát</button>
                <button class="btn btn-danger btn-sm" data-del-save="${sv.id}" title="Smazat">🗑️</button>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <div class="card">
        <div class="section-title">Nová kariéra</div>
        <div class="tabs">
          <button class="tab-btn ${s.mode === 'classic' ? 'active' : ''}" data-setup-mode="classic">🏟️ Klasická kariéra</button>
          <button class="tab-btn ${s.mode === 'rtg' ? 'active' : ''}" data-setup-mode="rtg">🚀 Road to Glory</button>
        </div>

        <div class="col mt-12">
          <label class="text-xs muted fw-bold">JMÉNO TRENÉRA</label>
          <input type="text" id="setup-manager" value="${escapeHtml(s.managerName)}" placeholder="Tvoje jméno" />
        </div>

        <div class="col mt-12">
          <label class="text-xs muted fw-bold">ZEMĚ</label>
          <div class="chips">
            ${COUNTRIES.map(c => `
              <button class="chip ${s.country === c.code ? 'active' : ''}" data-setup-country="${c.code}">${c.flag} ${c.name}</button>
            `).join('')}
          </div>
        </div>

        ${s.mode === 'classic' ? `
          <div class="col mt-12">
            <label class="text-xs muted fw-bold">LIGA (1. NEBO 2. LIGA)</label>
            <div class="grid-2">
              ${COUNTRIES.find(c => c.code === s.country).tiers.map(t => `
                <button class="btn btn-sm ${s.tier === t.tier ? 'btn-primary' : 'btn-secondary'}" data-setup-tier="${t.tier}">
                  ${t.tier}. liga – ${t.name}
                </button>
              `).join('')}
            </div>
          </div>

          <div class="col mt-12">
            <label class="text-xs muted fw-bold">VYBER KLUB (${clubs.length})</label>
            <div class="club-pick-grid">
              ${clubs.map(c => `
                <button class="club-pick-card ${s.clubId === c[0] ? 'selected' : ''}" data-setup-club="${c[0]}">
                  ${renderCrest({ primary: c[3], secondary: c[4], short: c[2] }, 30)}
                  <div style="min-width:0;">
                    <div class="player-name" style="font-size:12px;">${escapeHtml(c[1])}</div>
                    <div class="text-xs muted">OVR ${c[5]} · ${c[6]}M €</div>
                  </div>
                </button>
              `).join('')}
            </div>
          </div>
        ` : `
          <div class="card mt-12" style="background:var(--bg-elev);">
            <div class="text-xs muted mb-4">Vytvoř si vlastní klub! Začneš úplně dole v <strong>9. lize</strong> (${s.country === 'CZ' ? 'IV. třída – okresní soutěž' : 'Amatérská soutěž'} s vymyšlenými týmy) a musíš postoupit přes 8., 7., 6., 5., 4., 3., 2. až do <strong>1. ligy a Ligy mistrů</strong>!</div>
            <div class="col mt-8">
              <label class="text-xs muted fw-bold">NÁZEV TVÉHO KLUBU</label>
              <input type="text" id="rtg-name" value="${escapeHtml(s.rtgName)}" placeholder="např. FC Moravia" />
            </div>
            <div class="grid-3 mt-8">
              <div class="col">
                <label class="text-xs muted fw-bold">ZKRATKA</label>
                <input type="text" id="rtg-short" maxlength="3" value="${escapeHtml(s.rtgShort)}" />
              </div>
              <div class="col">
                <label class="text-xs muted fw-bold">BARVA 1</label>
                <input type="color" id="rtg-c1" value="${s.rtgPrimary}" style="height:38px;padding:2px;background:var(--bg);border:1px solid var(--border);border-radius:8px;width:100%;" />
              </div>
              <div class="col">
                <label class="text-xs muted fw-bold">BARVA 2</label>
                <input type="color" id="rtg-c2" value="${s.rtgSecondary}" style="height:38px;padding:2px;background:var(--bg);border:1px solid var(--border);border-radius:8px;width:100%;" />
              </div>
            </div>
            <div class="row mt-12" style="justify-content:center;">
              ${renderCrest({ primary: s.rtgPrimary, secondary: s.rtgSecondary, short: s.rtgShort }, 48)}
              <div>
                <div class="fw-bold">${escapeHtml(s.rtgName)}</div>
                <div class="text-xs muted">Start ve 2. lize · Road to Glory</div>
              </div>
            </div>
          </div>
        `}

        <button class="btn btn-primary btn-block mt-12" id="btn-start-career" style="padding:13px;font-size:15px;">
          ⚽ Zahájit kariéru
        </button>
      </div>
    </div>
  `;
}

// ============================================================
// 1. HOME TAB
// ============================================================
function renderHomeTab() {
  const w = state.world;
  const userClub = getUserClub();
  const userLeague = w.leagues[userClub.leagueId];
  const standings = computeStandings(userLeague.clubIds, userLeague.rounds);
  const userPos = standings.findIndex(r => r.clubId === userClub.id) + 1;
  const ratings = getClubRatings(userClub, w.players);
  const nextMatch = getNextUserMatch(w);
  const totalRounds = userLeague?.rounds?.length || 30;
  const seasonFinished = w.round >= totalRounds && !nextMatch;

  let heroHtml = '';
  if (seasonFinished) {
    heroHtml = `
      <div class="card card-hero" style="text-align:center;">
        <div style="font-size:32px;">🏁</div>
        <h2 style="margin:6px 0 4px;">Konec sezóny ${w.season}/${String(w.season + 1).slice(-2)}!</h2>
        <p class="muted text-sm" style="margin:0 0 12px;">
          Skončil jsi na <strong>${userPos}. místě</strong> v soutěži ${escapeHtml(userLeague.name)}.
        </p>
        <button class="btn btn-gold btn-block" id="btn-end-season" style="padding:13px;">
          🏆 Vyhodnotit sezónu, postupy/sestupy a začít další ročník
        </button>
      </div>
    `;
  } else if (nextMatch) {
    const hRatings = getClubRatings(nextMatch.homeClub, w.players);
    const aRatings = getClubRatings(nextMatch.awayClub, w.players);
    heroHtml = `
      <div class="card card-hero">
        <div class="row-between">
          <span class="text-xs fw-bold" style="color:${nextMatch.kind === 'euro' ? 'var(--gold)' : 'var(--accent-bright)'};">
            ${nextMatch.kind === 'euro' ? '🌟 ' : '🏟️ '}${escapeHtml(nextMatch.compLabel)}
          </span>
          <span class="text-xs muted">${nextMatch.homeClub.id === userClub.id ? 'DOMA' : 'VENKU'}</span>
        </div>

        <div class="match-versus">
          <div>
            ${renderCrest(nextMatch.homeClub, 46)}
            <div class="match-team-name">${escapeHtml(nextMatch.homeClub.name)}</div>
            <div class="text-xs muted">OVR ${hRatings.ovr}</div>
          </div>
          <div class="match-vs-pill">VS</div>
          <div>
            ${renderCrest(nextMatch.awayClub, 46)}
            <div class="match-team-name">${escapeHtml(nextMatch.awayClub.name)}</div>
            <div class="text-xs muted">OVR ${aRatings.ovr}</div>
          </div>
        </div>

        <div class="grid-2">
          <button class="btn btn-primary" id="btn-live-match">▶ Živý zápas</button>
          <button class="btn btn-secondary" id="btn-quick-sim">⚡ Rychlá sim.</button>
        </div>
        <div class="grid-2 mt-8">
          <button class="btn btn-secondary btn-sm" id="btn-sim-multi">⏩ Sim 4 kola</button>
          <button class="btn btn-secondary btn-sm" id="btn-open-calendar">📅 Kalendář sezóny</button>
        </div>
      </div>
    `;
  }

  // Mini standings around user
  const miniRows = standings.slice(0, 5);
  if (userPos > 5) {
    miniRows.push(standings[userPos - 1]);
  }

  return `
    ${heroHtml}

    <div class="grid-3">
      <div class="stat-box">
        <div class="stat-val" style="color:var(--accent-bright);">${userPos}.</div>
        <div class="stat-lbl">Pozice v lize</div>
      </div>
      <div class="stat-box">
        <div class="stat-val" style="color:var(--gold);">${ratings.ovr}</div>
        <div class="stat-lbl">OVR (${ratings.att}/${ratings.mid}/${ratings.def})</div>
      </div>
      <div class="stat-box">
        <div class="stat-val" style="color:var(--blue);">${w.managerRating}</div>
        <div class="stat-lbl">Důvěra vedení</div>
      </div>
    </div>

    <div class="card">
      <div class="section-title"><span>🎯 Cíl vedení</span><span>${userClub.tier}. liga</span></div>
      <div class="fw-bold">${escapeHtml(w.objective)}</div>
    </div>

    ${(w.matchReports && w.matchReports.length > 0) ? `
      <div class="card">
        <div class="section-title"><span>📊 Poslední zápasy</span></div>
        <div class="col">
          ${w.matchReports.slice(0, 4).map((rep) => {
            const h = getClub(rep.homeId);
            const a = getClub(rep.awayId);
            return `
              <div class="player-row" style="cursor:default;">
                <div class="row" style="flex:1;min-width:0;">
                  ${renderCrest(h, 22)}
                  <span class="fw-bold text-xs">${escapeHtml(h?.short || '')}</span>
                  <span class="ovr-badge ovr-gold" style="height:22px;font-size:12px;">${rep.homeGoals}:${rep.awayGoals}</span>
                  <span class="fw-bold text-xs">${escapeHtml(a?.short || '')}</span>
                  ${renderCrest(a, 22)}
                </div>
                <span class="text-xs muted">${escapeHtml(rep.compLabel || '')}</span>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    ` : ''}

    ${w.incomingOffers.length > 0 ? `
      <div class="card" style="border-color:rgba(250,204,21,0.4);">
        <div class="section-title"><span style="color:var(--gold);">💰 Nové přestupové nabídky (${w.incomingOffers.length})</span></div>
        <div class="row-between">
          <span class="text-sm">Máš nevyřízené nabídky za své hráče.</span>
          <button class="btn btn-gold btn-sm" id="btn-goto-offers">Zobrazit</button>
        </div>
      </div>
    ` : ''}

    <div class="card">
      <div class="section-title">
        <span>📊 ${escapeHtml(userLeague.name)}</span>
        <button class="btn btn-secondary btn-sm" data-nav="competitions">Celá tabulka</button>
      </div>
      <div class="table-wrap">
        <table class="standings">
          <thead><tr><th>#</th><th>Klub</th><th>Z</th><th>Skóre</th><th>B</th></tr></thead>
          <tbody>
            ${miniRows.map(r => {
              const idx = standings.indexOf(r) + 1;
              const c = getClub(r.clubId);
              return `
                <tr class="${r.clubId === userClub.id ? 'user-row' : ''}">
                  <td>${idx}.</td>
                  <td><div class="row" style="gap:6px;">${renderCrest(c, 18)}<span>${escapeHtml(c.name)}</span></div></td>
                  <td>${r.p}</td>
                  <td>${r.gf}:${r.ga}</td>
                  <td><strong>${r.pts}</strong></td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <div class="card">
      <div class="section-title"><span>📰 Novinky z klubu</span></div>
      <div class="col">
        ${w.news.slice(0, 6).map(n => `
          <div class="news-item ${n.type || 'info'}">
            <div class="news-title">${escapeHtml(n.title)}</div>
            <div class="news-body">${escapeHtml(n.body)}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// ============================================================
// 2. SQUAD HUB (SESTAVA, KÁDR & ROZVOJ, ROLE V TÝMU, AKADEMIE)
// ============================================================
function renderSquadTab() {
  const w = state.world;
  const sub = state.squadSub || 'lineup';

  return `
    <div class="tabs">
      <button class="tab-btn ${sub === 'lineup' ? 'active' : ''}" data-sq-sub="lineup">⚽ Sestava</button>
      <button class="tab-btn ${sub === 'table' ? 'active' : ''}" data-sq-sub="table">📋 Kádr & Rozvoj</button>
      <button class="tab-btn ${sub === 'roles' ? 'active' : ''}" data-sq-sub="roles">👑 Role</button>
      <button class="tab-btn ${sub === 'academy' ? 'active' : ''}" data-sq-sub="academy">🌟 Akademie</button>
    </div>

    ${sub === 'lineup' ? renderSquadLineupView() : ''}
    ${sub === 'table' ? renderSquadTableDevView() : ''}
    ${sub === 'roles' ? renderSquadRolesView() : ''}
    ${sub === 'academy' ? renderYouthPanel() : ''}
  `;
}

function renderSquadLineupView() {
  const w = state.world;
  const userClub = getUserClub();
  const squad = w.players.filter(p => p.clubId === userClub.id);
  const byId = new Map(squad.map(p => [p.id, p]));
  if (userClub.lineup.length < 11) autoPickLineup(userClub, w.players);

  const starters = userClub.lineup.map(id => byId.get(id)).filter(Boolean);
  const starterSet = new Set(starters.map(p => p.id));
  const bench = squad.filter(p => !starterSet.has(p.id)).sort((a, b) => b.ovr - a.ovr);
  const formation = FORMATIONS[userClub.formation] || FORMATIONS['4-3-3'];
  const ratings = getClubRatings(userClub, w.players);

  return `
    <div class="card">
      <div class="row-between">
        <div>
          <div class="fw-bold">Sestava a Taktika (${Object.keys(FORMATIONS).length} formací)</div>
          <div class="text-xs muted">ÚTO ${ratings.att} · ZÁL ${ratings.mid} · OBR ${ratings.def} · Celkem ${ratings.ovr}</div>
        </div>
        <button class="btn btn-secondary btn-sm" id="btn-autopick">✨ Auto-XI</button>
      </div>

      <div class="grid-2 mt-8">
        <select id="sel-formation">
          ${Object.entries(FORMATIONS).map(([k, f]) => `<option value="${k}" ${userClub.formation === k ? 'selected' : ''}>${f.name}</option>`).join('')}
        </select>
        <select id="sel-mentality">
          ${Object.entries(MENTALITIES).map(([k, m]) => `<option value="${k}" ${userClub.mentality === k ? 'selected' : ''}>${m.label}</option>`).join('')}
        </select>
      </div>

      <div class="text-xs muted mt-8" style="text-align:center;">
        ${state.swapSelectedId
          ? '🟡 Vyber druhého hráče na hřišti nebo lavičce pro výměnu (nebo klikni znovu pro detail).'
          : 'Klepni na hráče pro výměnu v sestavě nebo dvakrát pro detail.'}
      </div>

      <div class="pitch mt-8">
        <div class="pitch-line-mid"></div>
        <div class="pitch-circle"></div>
        <div class="pitch-box-top"></div>
        <div class="pitch-box-bot"></div>
        ${formation.slots.map((slot, idx) => {
          const p = starters[idx];
          if (!p) return '';
          const lastName = p.name.split(' ').slice(-1)[0];
          const isSel = state.swapSelectedId === p.id;
          const outOfPos = POS_GROUPS[p.pos] !== POS_GROUPS[slot.role];
          const isCap = userClub.roles?.captainId === p.id;
          return `
            <div class="pitch-node ${isSel ? 'selected' : ''}" style="left:${slot.x}%;top:${slot.y}%;" data-swap-player="${p.id}">
              <div class="node-circle" style="${p.injury ? 'border-color:#ef4444;background:#450a0a;' : outOfPos ? 'border-color:#facc15;' : ''}">${p.injury ? '🏥' : p.ovr}</div>
              <div class="node-name">${isCap ? '© ' : ''}${escapeHtml(lastName)}</div>
              <div class="node-pos">${p.injury ? `${p.injury.roundsLeft}k` : (POS_LABELS_CZ[slot.role] || slot.role)}</div>
            </div>
          `;
        }).join('')}
      </div>
    </div>

    <div class="card">
      <div class="section-title"><span>Lavička a rezerva (${bench.length})</span><span>Celkem ${squad.length} hráčů</span></div>
      <div class="col">
        ${bench.map(p => `
          <div class="player-row ${state.swapSelectedId === p.id ? 'selected' : ''}" data-swap-player="${p.id}">
            ${renderOvrBadge(p.ovr)}
            ${renderPosTag(p.pos)}
            <div class="player-info">
              <div class="player-name">#${p.number || '-'} ${p.flag} ${escapeHtml(p.name)} ${p.loanFromClubId ? '🤝' : ''} ${p.transferListed ? '🏷️' : ''} ${p.injury ? `<span style="color:var(--red);font-size:11px;">🏥 ${p.injury.roundsLeft}k</span>` : ''}</div>
              <div class="player-meta">
                <span>${p.age} let</span>
                <span>POT ${p.pot}</span>
                <span>${p.stats.goals}G ${p.stats.assists}A</span>
                <span>${formatMoney(p.value)}</span>
              </div>
            </div>
            ${renderStaminaBar(p.stamina)}
            <button class="btn btn-secondary btn-sm" data-player-detail="${p.id}">ℹ️</button>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderSquadTableDevView() {
  const w = state.world;
  const userClub = getUserClub();
  const squad = w.players
    .filter(p => p.clubId === userClub.id)
    .sort((a, b) => b.ovr - a.ovr);

  return `
    <div class="card">
      <div class="section-title"><span>📋 Tabulka kádru, čísla dresů & Plán rozvoje</span><span>${squad.length} hráčů</span></div>
      <div class="text-xs muted" style="margin-bottom:10px;">Nastav hráčům <strong>číslo dresu</strong> a <strong>Plán rozvoje</strong> (urychluje růst OVR). Klepnutím na jméno otevřeš smlouvu a detail.</div>
      <div class="col">
        ${squad.map((p, idx) => {
          if (!p.number) p.number = idx + 1;
          return `
            <div class="card" style="background:var(--bg-elev);padding:9px 10px;">
              <div class="row-between">
                <div class="row" style="min-width:0;flex:1;cursor:pointer;" data-player-detail="${p.id}">
                  <button class="btn btn-secondary btn-sm" data-edit-num="${p.id}" style="min-width:34px;padding:4px 6px;font-weight:900;">#${p.number}</button>
                  ${renderOvrBadge(p.ovr)}
                  ${renderPosTag(p.pos)}
                  <div class="player-info">
                    <div class="player-name">${p.flag} ${escapeHtml(p.name)} ${p.loanFromClubId ? '<span style="color:var(--blue);font-size:10px;">(Host.)</span>' : ''} ${p.injury ? `<span style="color:var(--red);font-size:10px;">🏥${p.injury.roundsLeft}k</span>` : ''}</div>
                    <div class="player-meta">
                      <span>${p.age} let · POT ${p.pot}</span>
                      <span>· ${formatMoney(p.value)} ${renderValueTrend(p)}</span>
                      <span>· Sml. ${p.contract}r</span>
                    </div>
                  </div>
                </div>
              </div>
              <div class="row-between mt-8" style="gap:8px;">
                <span class="text-xs muted fw-bold">Plán rozvoje:</span>
                <select data-dev-plan="${p.id}" style="width:auto;flex:1;padding:5px 8px;font-size:11px;">
                  ${Object.entries(DEV_PLANS).map(([k, dp]) => `<option value="${k}" ${(p.devPlan || 'balanced') === k ? 'selected' : ''}>${dp.label}</option>`).join('')}
                </select>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function renderSquadRolesView() {
  const w = state.world;
  const userClub = getUserClub();
  const squad = w.players.filter(p => p.clubId === userClub.id).sort((a, b) => b.ovr - a.ovr);
  if (!userClub.roles) {
    userClub.roles = {
      captainId: squad[0]?.id || null,
      penaltyId: squad[0]?.id || null,
      freeKickId: squad[0]?.id || null,
      cornerLeftId: squad[0]?.id || null,
      cornerRightId: squad[0]?.id || null
    };
  }
  const rolesList = [
    ['captainId', '©️ Kapitán týmu', 'Vede kabinu a zvyšuje morálku v těžkých zápasech.'],
    ['penaltyId', '🎯 Exekutor penalt', 'Kope pokutové kopy.'],
    ['freeKickId', '☄️ Přímé kopy', 'Zahrává přímé volné kopy z nebezpečných pozic.'],
    ['cornerLeftId', '🚩 Rohové kopy (levá strana)', 'Centruje od levého rohového praporku.'],
    ['cornerRightId', '🚩 Rohové kopy (pravá strana)', 'Centruje od pravého rohového praporku.']
  ];

  return `
    <div class="card">
      <div class="section-title"><span>👑 Role v týmu & Standardní situace</span></div>
      <div class="col" style="gap:10px;">
        ${rolesList.map(([key, title, desc]) => `
          <div class="card" style="background:var(--bg-elev);padding:10px;">
            <div class="fw-bold text-sm">${title}</div>
            <div class="text-xs muted" style="margin:2px 0 8px;">${desc}</div>
            <select data-team-role="${key}">
              ${squad.map(p => `
                <option value="${p.id}" ${userClub.roles[key] === p.id ? 'selected' : ''}>
                  #${p.number || '-'} ${escapeHtml(p.name)} (${POS_LABELS_CZ[p.pos] || p.pos}, OVR ${p.ovr})
                </option>
              `).join('')}
            </select>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// ============================================================
// 3. TRANSFERS, SCOUTING & YOUTH ACADEMY TAB
// ============================================================
function renderTransfersTab() {
  const w = state.world;
  const sub = state.transferSub;
  const winStatus = getTransferWindowStatus(w);

  const windowBanner = winStatus.isOpen
    ? `
      <div class="tw-banner ${winStatus.type === 'winter' ? 'tw-winter' : 'tw-summer'}">
        <div class="row-between">
          <strong>${winStatus.label} – OTEVŘENO</strong>
          <span class="text-xs fw-bold">${winStatus.monthName}</span>
        </div>
        <div class="text-xs" style="opacity:0.9;margin-top:2px;">${winStatus.detail}</div>
      </div>
    `
    : `
      <div class="tw-banner tw-closed">
        <div class="row-between">
          <strong>${winStatus.label}</strong>
          <span class="text-xs fw-bold">${winStatus.monthName}</span>
        </div>
        <div class="text-xs" style="opacity:0.9;margin-top:2px;">${winStatus.detail}</div>
      </div>
    `;

  return `
    ${windowBanner}

    <div class="tabs">
      <button class="tab-btn ${sub === 'search' ? 'active' : ''}" data-tr-sub="search">🔍 Hledat</button>
      <button class="tab-btn ${sub === 'scouts' ? 'active' : ''}" data-tr-sub="scouts">🕵️ Skauti</button>
      <button class="tab-btn ${sub === 'youth' ? 'active' : ''}" data-tr-sub="youth">🌟 Akademie</button>
      <button class="tab-btn ${sub === 'offers' ? 'active' : ''}" data-tr-sub="offers">💼 Nabídky${w.incomingOffers.length ? ` (${w.incomingOffers.length})` : ''}</button>
    </div>

    ${sub === 'search' ? renderTransferSearch() : ''}
    ${sub === 'scouts' ? renderScoutsPanel() : ''}
    ${sub === 'youth' ? renderYouthPanel() : ''}
    ${sub === 'offers' ? renderOffersPanel() : ''}
  `;
}

function renderTransferSearch() {
  const w = state.world;
  const f = state.filters;
  const results = searchTransferMarket(w, f);

  const presets = [
    ['all', 'Všichni'],
    ['ext', '🌎 Jiné ligy (ARG, BRA, MLS...)'],
    ['wonderkids', '🌟 Wonderkids U21'],
    ['free', '🆓 Volní hráči'],
    ['bargains', '💎 Výhodné (<5M)'],
    ['expiring', '⏳ Končící smlouva'],
    ['stars', '🔥 Hvězdy 82+']
  ];

  return `
    <div class="card">
      <input type="text" id="tr-query" value="${escapeHtml(f.query)}" placeholder="🔍 Hledej jméno hráče (např. Šulc, Yamal, Haaland...)" />

      <div class="chips mt-8">
        ${presets.map(([k, lbl]) => `
          <button class="chip ${f.preset === k ? 'active' : ''}" data-tr-preset="${k}">${lbl}</button>
        `).join('')}
      </div>

      <div class="grid-2 mt-8">
        <select id="tr-pos">
          <option value="ALL" ${f.pos === 'ALL' ? 'selected' : ''}>Všechny pozice</option>
          <option value="BR" ${f.pos === 'BR' ? 'selected' : ''}>🧤 Brankáři (BR)</option>
          <option value="OB" ${f.pos === 'OB' ? 'selected' : ''}>🛡️ Obránci (OB)</option>
          <option value="ZÁL" ${f.pos === 'ZÁL' ? 'selected' : ''}>⚙️ Záložníci (ZÁL)</option>
          <option value="ÚT" ${f.pos === 'ÚT' ? 'selected' : ''}>⚽ Útočníci (ÚT)</option>
          ${Object.entries(POS_LABELS_CZ).map(([k, lbl]) => `<option value="${k}" ${f.pos === k ? 'selected' : ''}>${lbl} (${k})</option>`).join('')}
        </select>

        <select id="tr-league">
          <option value="ALL" ${f.leagueId === 'ALL' ? 'selected' : ''}>Všechny ligy světa</option>
          <option value="EXT" ${f.leagueId === 'EXT' ? 'selected' : ''}>🌎 Jiné ligy (ARG, BRA, MLS, POR, SAU...)</option>
          <option value="FREE" ${f.leagueId === 'FREE' ? 'selected' : ''}>🆓 Pouze volní hráči</option>
          ${Object.values(w.leagues).map(l => `<option value="${l.id}" ${f.leagueId === l.id ? 'selected' : ''}>${l.flag} ${l.name}</option>`).join('')}
        </select>
      </div>

      <div class="grid-3 mt-8">
        <select id="tr-min-ovr">
          ${[50, 60, 65, 70, 75, 80, 85].map(v => `<option value="${v}" ${Number(f.minOvr) === v ? 'selected' : ''}>OVR ${v}+</option>`).join('')}
        </select>
        <select id="tr-max-age">
          ${[20, 23, 27, 30, 35, 45].map(v => `<option value="${v}" ${Number(f.maxAge) === v ? 'selected' : ''}>Věk ≤ ${v}</option>`).join('')}
        </select>
        <select id="tr-sort">
          <option value="ovr_desc" ${f.sortBy === 'ovr_desc' ? 'selected' : ''}>Řadit: OVR ↓</option>
          <option value="pot_desc" ${f.sortBy === 'pot_desc' ? 'selected' : ''}>Řadit: Potenciál ↓</option>
          <option value="value_asc" ${f.sortBy === 'value_asc' ? 'selected' : ''}>Řadit: Cena ↑</option>
          <option value="age_asc" ${f.sortBy === 'age_asc' ? 'selected' : ''}>Řadit: Věk ↑</option>
        </select>
      </div>
    </div>

    <div class="card">
      <div class="section-title">
        <span>Nalezené posily (${results.length}${results.length === 60 ? '+' : ''})</span>
        ${IS_LOCAL_TEST ? `<a href="https://www.transfermarkt.co.uk" target="_blank" rel="noopener noreferrer" class="text-xs" style="color:var(--blue);text-decoration:none;">🌐 Zdroj: Transfermarkt.co.uk ↗</a>` : ''}
      </div>
      <div class="col">
        ${results.length === 0 ? '<div class="muted text-sm" style="text-align:center;padding:16px;">Žádný hráč neodpovídá filtrům. Zkus upravit OVR nebo ligu.</div>' : ''}
        ${results.map(p => {
          const club = p.clubId && p.clubId !== 'EXT' ? getClub(p.clubId) : null;
          const clubLabel = club ? club.name : (p.externalClub ? `🌎 ${p.externalClub}` : '🆓 Volný hráč');
          const potText = p.scouted ? `POT ${p.pot}` : `POT ${Math.max(p.ovr, p.pot - 4)}–${Math.min(96, p.pot + 3)}`;
          const egoInfo = getEgoLabel(p.ego);
          return `
            <div class="player-row" data-negotiate="${p.id}">
              ${renderOvrBadge(p.ovr)}
              ${renderPosTag(p.pos)}
              <div class="player-info">
                <div class="player-name">${p.flag} ${escapeHtml(p.name)}</div>
                <div class="player-meta">
                  <span>${escapeHtml(clubLabel)}</span>
                  <span>· ${p.age} let</span>
                  <span style="color:var(--blue);">· ${potText}</span>
                  <span style="color:${egoInfo.color};">· Ego ${p.ego ?? 65}</span>
                </div>
              </div>
              <div style="text-align:right;">
                <div class="fw-bold text-xs" style="color:var(--accent-bright);">${p.clubId ? formatMoney(p.value) : 'Zdarma'}</div>
                <div>${renderValueTrend(p)}</div>
                <div class="text-xs muted">${formatWage(p.wage)}</div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function renderScoutsPanel() {
  const w = state.world;
  const focusLabels = {
    wonderkids: '🌟 Mladé talenty (U21)',
    first_team: '⚽ Posily do základu',
    bargains: '💎 Výhodné koupě',
    free_agents: '🆓 Volní hráči'
  };

  return `
    <div class="col">
      ${w.scouts.map(sc => {
        const foundPlayers = (sc.results || []).map(id => w.players.find(p => p.id === id)).filter(Boolean);
        return `
          <div class="card">
            <div class="row-between">
              <div>
                <div class="fw-bold">🕵️ ${escapeHtml(sc.name)}</div>
                <div class="text-xs muted">Kvalita skauta: ${'⭐'.repeat(sc.stars)}</div>
              </div>
              ${sc.roundsLeft > 0
                ? `<span class="chip active">Hledá (${sc.roundsLeft} kola)</span>`
                : `<button class="btn btn-primary btn-sm" data-open-scout="${sc.id}">Vyslat skauta</button>`}
            </div>
            ${sc.region ? `<div class="text-xs muted mt-8">Oblast: <strong>${sc.region === 'ALL' ? 'Celý svět' : sc.region}</strong> · Zaměření: <strong>${focusLabels[sc.focus] || sc.focus}</strong></div>` : ''}
            ${foundPlayers.length > 0 ? `
              <div class="col mt-8">
                ${foundPlayers.map(p => {
                  const c = p.clubId ? getClub(p.clubId) : null;
                  return `
                    <div class="player-row" data-negotiate="${p.id}">
                      ${renderOvrBadge(p.ovr)}
                      ${renderPosTag(p.pos)}
                      <div class="player-info">
                        <div class="player-name">${p.flag} ${escapeHtml(p.name)}</div>
                        <div class="player-meta">
                          <span>${c ? escapeHtml(c.name) : 'Volný hráč'}</span>
                          <span>· ${p.age} let</span>
                          <span style="color:var(--gold);font-weight:700;">· POT ${p.pot}</span>
                        </div>
                      </div>
                      <span class="text-xs fw-bold" style="color:var(--accent-bright);">${c ? formatMoney(p.value) : 'Zdarma'}</span>
                    </div>
                  `;
                }).join('')}
              </div>
            ` : ''}
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function renderYouthPanel() {
  const w = state.world;
  return `
    <div class="card">
      <div class="section-title"><span>🌟 Akademie mládeže (${w.youthAcademy.length})</span><span>Zdarma do A-týmu</span></div>
      <div class="text-xs muted" style="margin-bottom:10px;">Tvoji mládežničtí skauti pravidelně objevují nadějné talenty z regionu.</div>
      <div class="col">
        ${w.youthAcademy.length === 0 ? '<div class="muted text-sm">Akademie je momentálně prázdná. Noví talenti dorazí za pár kol.</div>' : ''}
        ${w.youthAcademy.map(p => `
          <div class="player-row">
            ${renderOvrBadge(p.ovr)}
            ${renderPosTag(p.pos)}
            <div class="player-info">
              <div class="player-name">${p.flag} ${escapeHtml(p.name)}</div>
              <div class="player-meta">
                <span>${p.age} let</span>
                <span style="color:var(--gold);font-weight:700;">POT ${p.pot}</span>
              </div>
            </div>
            <button class="btn btn-primary btn-sm" data-promote-youth="${p.id}">Povýšit</button>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderOffersPanel() {
  const w = state.world;
  return `
    <div class="card">
      <div class="section-title"><span>💼 Příchozí nabídky (${w.incomingOffers.length})</span></div>
      <div class="col">
        ${w.incomingOffers.length === 0 ? '<div class="muted text-sm">Momentálně žádné aktivní nabídky. Můžeš označit hráče v Kádru jako na prodej 🏷️.</div>' : ''}
        ${w.incomingOffers.map(o => {
          const p = w.players.find(x => x.id === o.playerId);
          const buyer = getClub(o.buyerClubId);
          if (!p || !buyer) return '';
          return `
            <div class="card" style="background:var(--bg-elev);padding:10px;">
              <div class="row-between">
                <div class="row">
                  ${renderOvrBadge(p.ovr)}
                  <div>
                    <div class="fw-bold">${escapeHtml(p.name)}</div>
                    <div class="text-xs muted">Zájemce: ${escapeHtml(buyer.name)}</div>
                  </div>
                </div>
                <div style="text-align:right;">
                  <div class="fw-bold" style="color:var(--gold);">${formatMoney(o.amount)}</div>
                  <div class="text-xs muted">Hodnota: ${formatMoney(p.value)}</div>
                </div>
              </div>
              <div class="grid-3 mt-8">
                <button class="btn btn-primary btn-sm" data-offer-accept="${o.id}">✅ Přijmout</button>
                <button class="btn btn-gold btn-sm" data-offer-negotiate="${o.id}">💬 Vyjednávat</button>
                <button class="btn btn-danger btn-sm" data-offer-reject="${o.id}">❌ Odmítnout</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>

    <div class="card">
      <div class="section-title"><span>📜 Historie přestupů</span></div>
      <div class="col">
        ${w.transferHistory.length === 0 ? '<div class="muted text-sm">Zatím neproběhl žádný přestup.</div>' : ''}
        ${w.transferHistory.slice(0, 15).map(t => `
          <div class="row-between" style="padding:6px 0;border-bottom:1px solid var(--border);font-size:12px;">
            <div>
              <span style="color:${t.type === 'IN' ? 'var(--accent-bright)' : 'var(--red)'};font-weight:800;">${t.type === 'IN' ? 'PŘÍCHOD' : 'ODCHOD'}</span>
              <strong>${escapeHtml(t.playerName)}</strong> (${t.ovr})
              <div class="text-xs muted">${escapeHtml(t.from)} → ${escapeHtml(t.to)}</div>
            </div>
            <div class="fw-bold">${formatMoney(t.fee)}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderValueTrend(p) {
  if (!p.prevValue || p.prevValue === p.value) return '';
  const diff = p.value - p.prevValue;
  if (Math.abs(diff) < 25_000) return '';
  const up = diff > 0;
  return `<span style="color:${up ? 'var(--accent-bright)' : 'var(--red)'};font-weight:700;font-size:10px;">${up ? '📈 +' : '📉 −'}${formatMoney(Math.abs(diff))}</span>`;
}

// ============================================================
// 4. COMPETITIONS TAB (30 LEAGUES + DOMESTIC CUPS + EURO + NATIONS LEAGUE + SCORERS)
// ============================================================
function renderCompetitionsTab() {
  const sub = state.compSub;

  return `
    <div class="tabs">
      <button class="tab-btn ${sub === 'leagues' ? 'active' : ''}" data-comp-sub="leagues">🏟️ Ligy</button>
      <button class="tab-btn ${sub === 'cups' ? 'active' : ''}" data-comp-sub="cups">🏅 Poháry</button>
      <button class="tab-btn ${sub === 'euro' ? 'active' : ''}" data-comp-sub="euro">🌟 Evropa</button>
      <button class="tab-btn ${sub === 'nations' ? 'active' : ''}" data-comp-sub="nations">🌍 Liga národů</button>
      <button class="tab-btn ${sub === 'scorers' ? 'active' : ''}" data-comp-sub="scorers">⚽ Střelci</button>
    </div>

    ${sub === 'leagues' ? renderLeaguesView() : ''}
    ${sub === 'cups' ? renderDomesticCupsView() : ''}
    ${sub === 'euro' ? renderEuroView() : ''}
    ${sub === 'nations' ? renderNationsLeagueView() : ''}
    ${sub === 'scorers' ? renderScorersView() : ''}
  `;
}

function renderDomesticCupsView() {
  const w = state.world;
  const country = COUNTRIES.find(c => c.code === state.compCountry) || COUNTRIES[0];
  const cup = w.domesticCups?.[country.code];

  const renderCupRound = (title, matches) => {
    if (!matches || matches.length === 0) return '';
    return `
      <div class="card">
        <div class="section-title"><span>${title}</span></div>
        <div class="col">
          ${matches.map(m => {
            const h = getClub(m.homeId);
            const a = getClub(m.awayId);
            const score = m.played ? `${m.homeGoals}:${m.awayGoals}${m.pens ? ` (${m.pens.home}:${m.pens.away} p)` : ''}` : 'vs';
            return `
              <div class="row-between" style="background:var(--bg-elev);padding:8px 10px;border-radius:8px;font-size:12px;">
                <div class="row" style="flex:1;">${renderCrest(h, 20)}<span style="${m.homeId === w.userClubId ? 'color:var(--accent-bright);font-weight:800;' : ''}">${escapeHtml(h?.name || '')}</span></div>
                <strong style="padding:0 8px;color:var(--accent-bright);">${score}</strong>
                <div class="row" style="flex:1;justify-content:flex-end;"><span style="${m.awayId === w.userClubId ? 'color:var(--accent-bright);font-weight:800;' : ''}">${escapeHtml(a?.name || '')}</span>${renderCrest(a, 20)}</div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  };

  return `
    <div class="chips">
      ${COUNTRIES.map(c => `
        <button class="chip ${state.compCountry === c.code ? 'active' : ''}" data-comp-country="${c.code}">${c.flag} ${c.name}</button>
      `).join('')}
    </div>

    ${!cup ? '<div class="card muted text-sm">Pro starší uloženou kariéru založ novou hru pro národní poháry.</div>' : `
      <div class="card card-hero" style="text-align:center;">
        <div class="text-xs muted">${country.flag} NÁRODNÍ POHÁR</div>
        <h3 style="margin:4px 0;">🏅 ${escapeHtml(cup.name)}</h3>
        ${cup.championId ? `<div class="fw-bold" style="color:var(--gold);">🏆 Vítěz: ${escapeHtml(getClub(cup.championId)?.name || '')}</div>` : '<div class="text-xs muted">Vyřazovací pavouk (16 týmů)</div>'}
      </div>
      ${renderCupRound('🏆 Finále', cup.rounds.final)}
      ${renderCupRound('🔥 Semifinále', cup.rounds.sf)}
      ${renderCupRound('⚔️ Čtvrtfinále', cup.rounds.qf)}
      ${renderCupRound('🏟️ Osmifinále', cup.rounds.r16)}
    `}
  `;
}

function renderNationsLeagueView() {
  const w = state.world;
  const nl = w.nationsLeague;
  if (!nl) {
    return '<div class="card muted text-sm">Pro Ligu národů založ novou kariéru.</div>';
  }
  const teamMap = new Map(nl.teams.map(t => [t.id, t]));
  const renderKo = (title, matches) => {
    if (!matches || !matches.length) return '';
    return `
      <div class="card">
        <div class="section-title"><span>${title}</span></div>
        <div class="col">
          ${matches.map(m => {
            const h = teamMap.get(m.homeId), a = teamMap.get(m.awayId);
            const score = m.played ? `${m.homeGoals}:${m.awayGoals}${m.pens ? ` (${m.pens.home}:${m.pens.away} p)` : ''}` : 'vs';
            return `
              <div class="row-between" style="background:var(--bg-elev);padding:8px 10px;border-radius:8px;font-size:12px;">
                <span>${h?.flag || ''} <strong>${escapeHtml(h?.name || '')}</strong></span>
                <strong style="color:var(--accent-bright);">${score}</strong>
                <span><strong>${escapeHtml(a?.name || '')}</strong> ${a?.flag || ''}</span>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  };

  return `
    <div class="card card-hero" style="text-align:center;">
      <div class="text-xs muted">REPREZENTAČNÍ SOUTĚŽ UEFA</div>
      <h3 style="margin:4px 0;">🌍 Liga národů</h3>
      ${nl.championId ? `<div class="fw-bold" style="color:var(--gold);">🏆 Vítěz: ${teamMap.get(nl.championId)?.flag} ${escapeHtml(teamMap.get(nl.championId)?.name || '')}</div>` : '<div class="text-xs muted">16 evropských reprezentací · 4 skupiny → Final Four</div>'}
    </div>

    ${renderKo('🏆 Finále Ligy národů', nl.knockout.final)}
    ${renderKo('🔥 Semifinále (Final Four)', nl.knockout.sf)}

    <div class="col">
      ${nl.groups.map(g => {
        const st = computeStandings(g.teamIds, g.rounds);
        return `
          <div class="card">
            <div class="section-title"><span>${escapeHtml(g.name)}</span><span>1. postup</span></div>
            <table class="standings">
              <thead><tr><th>#</th><th>Reprezentace</th><th>Z</th><th>Skóre</th><th>B</th></tr></thead>
              <tbody>
                ${st.map((r, i) => {
                  const t = teamMap.get(r.clubId);
                  return `
                    <tr class="${t?.id === 'nt_cz' ? 'user-row' : ''}">
                      <td>${i === 0 ? '<span class="zone-dot zone-prom"></span>' : ''}${i + 1}.</td>
                      <td>${t?.flag || ''} ${escapeHtml(t?.name || '')}</td>
                      <td>${r.p}</td>
                      <td>${r.gf}:${r.ga}</td>
                      <td><strong>${r.pts}</strong></td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function renderLeaguesView() {
  const w = state.world;
  const userClub = getUserClub();
  const country = COUNTRIES.find(c => c.code === state.compCountry) || COUNTRIES[0];
  let leagueId = `${country.code}_${state.compTier}`;
  if (!w.leagues[leagueId]) leagueId = `${country.code}_1`;
  const league = w.leagues[leagueId];
  const standings = computeStandings(league.clubIds, league.rounds);
  const totalRounds = league.rounds?.length || 30;
  const extraRtgTier = (userClub.country === country.code && userClub.tier >= 3) ? w.leagues[userClub.leagueId] : null;

  const getZoneClass = (rank) => {
    if (league.tier === 1) {
      const { ucl, uel, uecl } = country.euroSlots;
      if (rank <= ucl) return 'zone-ucl';
      if (rank <= ucl + uel) return 'zone-uel';
      if (rank <= ucl + uel + uecl) return 'zone-uecl';
      if (rank > standings.length - league.relegate) return 'zone-rel';
    } else {
      if (rank <= league.promote) return 'zone-prom';
    }
    return '';
  };

  return `
    <div class="chips">
      ${COUNTRIES.map(c => `
        <button class="chip ${state.compCountry === c.code ? 'active' : ''}" data-comp-country="${c.code}">${c.flag} ${c.name}</button>
      `).join('')}
    </div>

    <div class="grid-2">
      ${country.tiers.map(t => `
        <button class="btn btn-sm ${state.compTier === t.tier ? 'btn-primary' : 'btn-secondary'}" data-comp-tier="${t.tier}">
          ${t.tier}. liga – ${t.name}
        </button>
      `).join('')}
      ${extraRtgTier ? `
        <button class="btn btn-sm ${state.compTier === extraRtgTier.tier ? 'btn-primary' : 'btn-secondary'}" data-comp-tier="${extraRtgTier.tier}" style="grid-column:span 2;">
          🚀 ${escapeHtml(extraRtgTier.name)} (Tvoje RTG liga)
        </button>
      ` : ''}
    </div>

    <div class="card">
      <div class="section-title"><span>${country.flag} ${escapeHtml(league.name)}</span><span>Kolo ${Math.min(totalRounds, w.round)}/${totalRounds}</span></div>
      <div class="table-wrap">
        <table class="standings">
          <thead>
            <tr><th>#</th><th>Klub</th><th>Z</th><th>V</th><th>R</th><th>P</th><th>Skóre</th><th>B</th></tr>
          </thead>
          <tbody>
            ${standings.map((r, i) => {
              const rank = i + 1;
              const c = getClub(r.clubId);
              const zc = getZoneClass(rank);
              return `
                <tr class="${r.clubId === w.userClubId ? 'user-row' : ''}">
                  <td>${zc ? `<span class="zone-dot ${zc}"></span>` : ''}${rank}.</td>
                  <td><div class="row" style="gap:6px;">${renderCrest(c, 18)}<span>${escapeHtml(c.name)}</span></div></td>
                  <td>${r.p}</td>
                  <td>${r.w}</td>
                  <td>${r.d}</td>
                  <td>${r.l}</td>
                  <td>${r.gf}:${r.ga}</td>
                  <td><strong>${r.pts}</strong></td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
      <div class="row mt-12" style="flex-wrap:wrap;font-size:11px;color:var(--muted);">
        ${league.tier === 1 ? `
          <span><span class="zone-dot zone-ucl"></span>Liga mistrů</span>
          <span><span class="zone-dot zone-uel"></span>Evropská liga</span>
          <span><span class="zone-dot zone-uecl"></span>Konferenční liga</span>
          <span><span class="zone-dot zone-rel"></span>Sestup do 2. ligy</span>
        ` : `
          <span><span class="zone-dot zone-prom"></span>Postup do 1. ligy</span>
        `}
      </div>
    </div>
  `;
}

function renderEuroView() {
  const w = state.world;
  const cup = w.euroCups[state.compEuro];

  const renderKnockoutRound = (title, matches) => {
    if (!matches || matches.length === 0) return '';
    const hasTwoLegs = matches.some(m => m.leg === 2);
    if (hasTwoLegs) {
      const ties = new Map();
      for (const m of matches) {
        const key = m.tieIdx ?? m.id;
        if (!ties.has(key)) ties.set(key, {});
        ties.get(key)[m.leg === 2 ? 'leg2' : 'leg1'] = m;
      }
      return `
        <div class="card">
          <div class="section-title"><span>${title}</span><span class="text-xs muted">Dvojzápas</span></div>
          <div class="col">
            ${[...ties.values()].map(({ leg1, leg2 }) => {
              const first = leg1 || leg2;
              const cA = getClub(first.homeId); // Home in leg 1, Away in leg 2
              const cB = getClub(first.awayId); // Away in leg 1, Home in leg 2
              const g1Done = leg1 && leg1.played;
              const g2Done = leg2 && leg2.played;
              const aggA = (g1Done ? leg1.homeGoals : 0) + (g2Done ? leg2.awayGoals : 0);
              const aggB = (g1Done ? leg1.awayGoals : 0) + (g2Done ? leg2.homeGoals : 0);
              const penStr = (g2Done && leg2.pens) ? ` (${leg2.pens.away}:${leg2.pens.home} p)` : '';
              const aggScore = (g1Done || g2Done) ? `${aggA}:${aggB}${penStr}` : 'vs';
              const l1Text = g1Done ? `${leg1.homeGoals}:${leg1.awayGoals}` : '–';
              const l2Text = g2Done ? `${leg2.homeGoals}:${leg2.awayGoals}` : '–';
              return `
                <div style="background:var(--bg-elev);padding:8px 10px;border-radius:8px;font-size:12px;">
                  <div class="row-between">
                    <div class="row" style="flex:1;">${renderCrest(cA, 20)}<span>${escapeHtml(cA.short)}</span></div>
                    <strong style="padding:0 10px;color:var(--accent-bright);">${aggScore}</strong>
                    <div class="row" style="flex:1;justify-content:flex-end;"><span>${escapeHtml(cB.short)}</span>${renderCrest(cB, 20)}</div>
                  </div>
                  <div class="text-xs muted" style="text-align:center;margin-top:4px;">
                    1. zápas (${escapeHtml(cA.short)}): ${l1Text} · Odveta (${escapeHtml(cB.short)}): ${l2Text}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }
    return `
      <div class="card">
        <div class="section-title"><span>${title}</span></div>
        <div class="col">
          ${matches.map(m => {
            const h = getClub(m.homeId);
            const a = getClub(m.awayId);
            const score = m.played ? `${m.homeGoals}:${m.awayGoals}${m.pens ? ` (${m.pens.home}:${m.pens.away} p)` : ''}` : 'vs';
            return `
              <div class="row-between" style="background:var(--bg-elev);padding:8px 10px;border-radius:8px;font-size:12px;">
                <div class="row" style="flex:1;">${renderCrest(h, 20)}<span>${escapeHtml(h.short)}</span></div>
                <strong style="padding:0 10px;color:var(--accent-bright);">${score}</strong>
                <div class="row" style="flex:1;justify-content:flex-end;"><span>${escapeHtml(a.short)}</span>${renderCrest(a, 20)}</div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  };

  return `
    <div class="grid-3">
      <button class="btn btn-sm ${state.compEuro === 'UCL' ? 'btn-primary' : 'btn-secondary'}" data-comp-euro="UCL">🏆 Liga mistrů</button>
      <button class="btn btn-sm ${state.compEuro === 'UEL' ? 'btn-primary' : 'btn-secondary'}" data-comp-euro="UEL">🟠 Evropská</button>
      <button class="btn btn-sm ${state.compEuro === 'UECL' ? 'btn-primary' : 'btn-secondary'}" data-comp-euro="UECL">🟢 Konferenční</button>
    </div>

    ${cup.championId ? `
      <div class="card card-hero" style="text-align:center;">
        <div class="text-xs muted">VÍTĚZ ${escapeHtml(cup.name.toUpperCase())}</div>
        <div class="row mt-8" style="justify-content:center;">
          ${renderCrest(getClub(cup.championId), 36)}
          <strong style="font-size:17px;">🏆 ${escapeHtml(getClub(cup.championId).name)}</strong>
        </div>
      </div>
    ` : ''}

    ${renderKnockoutRound('🏆 Finále', cup.knockout.final)}
    ${renderKnockoutRound('🔥 Semifinále', cup.knockout.sf)}
    ${renderKnockoutRound('⚔️ Čtvrtfinále', cup.knockout.qf)}

    <div class="col">
      ${cup.groups.map(g => {
        const st = computeStandings(g.teamIds, g.rounds);
        return `
          <div class="card">
            <div class="section-title"><span>${escapeHtml(g.name)}</span><span>TOP 2 postup</span></div>
            <table class="standings">
              <thead><tr><th>#</th><th>Klub</th><th>Z</th><th>Skóre</th><th>B</th></tr></thead>
              <tbody>
                ${st.map((r, i) => {
                  const c = getClub(r.clubId);
                  return `
                    <tr class="${r.clubId === w.userClubId ? 'user-row' : ''}">
                      <td>${i < 2 ? '<span class="zone-dot zone-prom"></span>' : ''}${i + 1}.</td>
                      <td><div class="row" style="gap:6px;">${renderCrest(c, 18)}<span>${escapeHtml(c.name)}</span></div></td>
                      <td>${r.p}</td>
                      <td>${r.gf}:${r.ga}</td>
                      <td><strong>${r.pts}</strong></td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function renderScorersView() {
  const w = state.world;
  const userClub = getUserClub();
  const league = w.leagues[userClub.leagueId];
  const leagueClubSet = new Set(league.clubIds);

  const scorers = w.players
    .filter(p => p.clubId && leagueClubSet.has(p.clubId) && p.stats.goals > 0)
    .sort((a, b) => b.stats.goals - a.stats.goals || b.stats.assists - a.stats.assists)
    .slice(0, 20);

  return `
    <div class="card">
      <div class="section-title"><span>⚽ Nejlepší střelci – ${escapeHtml(league.name)}</span></div>
      <div class="col">
        ${scorers.length === 0 ? '<div class="muted text-sm">Zatím nepadl žádný gól. Odehraj první kolo!</div>' : ''}
        ${scorers.map((p, idx) => {
          const c = getClub(p.clubId);
          return `
            <div class="row-between" style="padding:7px 0;border-bottom:1px solid var(--border);">
              <div class="row">
                <span class="muted fw-bold" style="width:20px;">${idx + 1}.</span>
                ${renderCrest(c, 22)}
                <div>
                  <div class="fw-bold text-sm">${escapeHtml(p.name)}</div>
                  <div class="text-xs muted">${escapeHtml(c.name)} · ${p.stats.apps} Z</div>
                </div>
              </div>
              <div style="text-align:right;">
                <div class="fw-bold" style="color:var(--accent-bright);">${p.stats.goals} G</div>
                <div class="text-xs muted">${p.stats.assists} A</div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

// ============================================================
// 5. CLUB & SETTINGS TAB
// ============================================================
function renderClubTab() {
  const w = state.world;
  const userClub = getUserClub();
  const ws = getClubWageSummary(w, userClub);

  return `
    <div class="card card-hero">
      <div class="row">
        ${renderCrest(userClub, 54)}
        <div>
          <h2 style="margin:0;font-size:18px;">${escapeHtml(userClub.name)}</h2>
          <div class="text-xs muted">Trenér: ${escapeHtml(w.managerName)} · ${w.mode === 'rtg' ? 'Road to Glory' : 'Klasická kariéra'}</div>
          <div class="text-xs muted">Přestupy: <strong style="color:var(--accent-bright);">${formatMoney(userClub.budget)}</strong></div>
          <div class="text-xs muted">Platy: <strong style="color:${ws.freeWages >= 0 ? 'var(--blue)' : 'var(--red)'};">${formatWage(ws.usedWages)} / ${formatWage(ws.wageBudget)}</strong></div>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="section-title"><span>💰 Rozpočet: Přestupy ↔ Platy</span></div>
      <div class="grid-2 text-xs">
        <div class="stat-box">
          <div class="stat-val" style="font-size:15px;color:var(--accent-bright);">${formatMoney(userClub.budget)}</div>
          <div class="stat-lbl">Přestupový rozpočet</div>
        </div>
        <div class="stat-box">
          <div class="stat-val" style="font-size:15px;color:${ws.freeWages >= 0 ? 'var(--blue)' : 'var(--red)'};">${formatWage(Math.max(0, ws.freeWages))}</div>
          <div class="stat-lbl">Volné na platy/týd</div>
        </div>
      </div>
      <div class="text-xs muted mt-8">Pokud při podpisu smlouvy překročíš platový limit, rozdíl se automaticky strhne z přestupového rozpočtu (52 týdnů). Můžeš si rozpočet přesunout i ručně:</div>
      <div class="grid-2 mt-8">
        <button class="btn btn-secondary btn-sm" id="btn-shift-to-wage" ${userClub.budget < 520000 ? 'disabled' : ''}>+10 tis. €/týd na platy (−520 tis. €)</button>
        <button class="btn btn-secondary btn-sm" id="btn-shift-to-transfer" ${ws.freeWages < 10000 ? 'disabled' : ''}>+520 tis. € na přestupy (−10 tis. €/týd)</button>
      </div>
    </div>

    <div class="card">
      <div class="section-title"><span>🏆 Síň slávy (${w.trophies.length})</span></div>
      ${w.trophies.length === 0
        ? '<div class="muted text-sm">Zatím jsi nevyhrál žádnou trofej. Získej titul v lize nebo v Evropě!</div>'
        : `<div class="col">${w.trophies.map(t => `<div class="row"><span>🏆</span><strong>${escapeHtml(t.name)}</strong><span class="muted text-xs">(${t.season}/${String(t.season + 1).slice(-2)})</span></div>`).join('')}</div>`}
    </div>

    <div class="card">
      <div class="section-title"><span>💾 Správa kariéry & Mobilní aplikace (PWA)</span></div>
      <div class="col">
        <button class="btn btn-primary btn-block" id="btn-manual-save">💾 Uložit kariéru</button>
        ${state.deferredInstallPrompt ? `<button class="btn btn-gold btn-block" id="btn-install-pwa">📲 Nainstalovat jako aplikaci na mobil</button>` : ''}
        <button class="btn btn-secondary btn-block" id="btn-back-menu">📋 Zpět do menu kariér / Nová kariéra</button>
      </div>
      <div class="text-xs muted mt-12">
        💡 <strong>Tip na mobil:</strong> Otevři hru v Chrome (Android) nebo Safari (iPhone) a zvol <em>„Přidat na plochu“</em> – hra poběží na celou obrazovku jako nativní aplikace i offline!
      </div>
    </div>
  `;
}

// ============================================================
// LIVE MATCH OVERLAY
// ============================================================
function renderLiveMatchOverlay() {
  const live = state.live;
  const possTotal = live.stats.possTicksHome + live.stats.possTicksAway;
  const possHome = Math.round((live.stats.possTicksHome / possTotal) * 100);
  const possAway = 100 - possHome;
  const userMentality = live.userSide === 'home' ? live.homeMentality : live.awayMentality;

  return `
    <div class="live-screen">
      <div class="live-inner">
        <div class="scoreboard">
          <div class="text-xs muted">${escapeHtml(live.compLabel)}</div>
          <div class="match-versus" style="margin:10px 0 4px;">
            <div>
              ${renderCrest(live.homeClub, 44)}
              <div class="match-team-name">${escapeHtml(live.homeClub.short)}</div>
            </div>
            <div>
              <div class="score-digits">${live.homeGoals} : ${live.awayGoals}</div>
              ${live.pens ? `<div class="text-xs" style="color:var(--gold);">Pen: ${live.pens.home}:${live.pens.away}</div>` : ''}
              <div class="clock-pill">${live.finished ? 'KONEC' : `${live.minute}'`}</div>
            </div>
            <div>
              ${renderCrest(live.awayClub, 44)}
              <div class="match-team-name">${escapeHtml(live.awayClub.short)}</div>
            </div>
          </div>
        </div>

        <div class="pitch-bar">
          <div class="pitch-bar-mid"></div>
          <div class="pitch-ball" style="left:${live.ballZone}%;">⚽</div>
        </div>

        <div class="card" style="padding:10px;">
          <div class="grid-3" style="text-align:center;font-size:12px;">
            <div><strong>${possHome}%</strong> <span class="muted">Držení</span> <strong>${possAway}%</strong></div>
            <div><strong>${live.stats.shotsHome}</strong> <span class="muted">Střely</span> <strong>${live.stats.shotsAway}</strong></div>
            <div><strong>${live.stats.xgHome}</strong> <span class="muted">xG</span> <strong>${live.stats.xgAway}</strong></div>
          </div>
        </div>

        ${!live.finished ? `
          <div class="card" style="padding:10px;">
            <div class="row-between">
              <div class="row">
                <button class="btn btn-sm ${state.livePaused ? 'btn-primary' : 'btn-secondary'}" id="live-toggle-pause">${state.livePaused ? '▶ Pokračovat' : '⏸ Pauza'}</button>
                <button class="btn btn-sm ${state.liveSpeed === 1 ? 'btn-primary' : 'btn-secondary'}" data-live-speed="1">1x</button>
                <button class="btn btn-sm ${state.liveSpeed === 2 ? 'btn-primary' : 'btn-secondary'}" data-live-speed="2">2x</button>
                <button class="btn btn-sm ${state.liveSpeed === 4 ? 'btn-primary' : 'btn-secondary'}" data-live-speed="4">4x</button>
              </div>
              <button class="btn btn-secondary btn-sm" id="live-skip">⏩ Do konce</button>
            </div>

            <div class="chips mt-8">
              ${Object.entries(MENTALITIES).map(([k, m]) => `
                <button class="chip ${userMentality === k ? 'active' : ''}" data-live-mentality="${k}">${m.label}</button>
              `).join('')}
            </div>

            <button class="btn btn-secondary btn-sm btn-block mt-8" id="live-open-subs">
              🔄 Střídání (${live.subsUsed[live.userSide]}/${live.maxSubs})
            </button>
          </div>
        ` : `
          <div class="grid-2">
            <button class="btn btn-secondary" id="live-open-rating">📊 Rating a statistiky</button>
            <button class="btn btn-primary" id="live-finish-btn">✅ Pokračovat</button>
          </div>
        `}

        <div class="card" style="padding:10px;">
          <div class="section-title"><span>🎙️ Živý komentář</span></div>
          <div class="feed-list">
            ${live.events.map(e => `
              <div class="feed-item ${e.type}">
                <span class="muted fw-bold">${e.minute}'</span> ${escapeHtml(e.text)}
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

// ============================================================
// MODALS (NEGOTIATION, SCOUT ASSIGN, PLAYER DETAIL, LIVE SUBS, END SEASON)
// ============================================================
function openNegotiationModal(playerId) {
  const w = state.world;
  const player = w.players.find(p => p.id === playerId);
  if (!player) return;
  const userClub = getUserClub();
  const sellingClub = player.clubId && player.clubId !== 'EXT' ? getClub(player.clubId) : null;
  const clubLabel = sellingClub ? sellingClub.name : (player.externalClub || null);
  const winStatus = getTransferWindowStatus(w);
  const isBlockedByWindow = Boolean(clubLabel) && !winStatus.isOpen;
  const ego = player.ego ?? 65;
  const egoInfo = getEgoLabel(ego);

  const maxYears = getMaxContractYears(player.age);
  let dealType = 'buy'; // 'buy' | 'loan'
  let step = clubLabel ? 'club' : 'contract';
  let agreedFee = clubLabel ? player.value : 0;
  let feeOffer = clubLabel ? player.value : 0;
  let lastCounterFee = null;
  let loanFeeOffer = Math.round((player.value * 0.08) / 25_000) * 25_000;
  let loanWageShare = 75;
  let loanOption = true;
  let wageOffer = Math.round(player.wage * (1 + Math.max(0, ego - 60) * 0.008));
  let yearsOffer = Math.min(maxYears, 4);
  let roleOffer = ego >= 80 ? 'key' : 'starter';
  let feedback = isBlockedByWindow
    ? `🔒 Přestupové okno je zavřeno (${winStatus.monthName}). ${winStatus.detail}`
    : clubLabel
      ? `Odhadovaná cena: ${formatMoney(player.value)}. Můžeš vyjednávat o přestupu nebo o ročním hostování.`
      : `Volný hráč! Dohodni se s hráčem na platu, délce smlouvy (max ${maxYears} r.) a roli v týmu.`;

  const renderModal = () => {
    const ov = calcWageOverflow(w, userClub, wageOffer, agreedFee);
    const loanMyWage = Math.round((player.wage * (loanWageShare / 100)) / 100) * 100;
    const loanOv = calcWageOverflow(w, userClub, loanMyWage, loanFeeOffer);
    const yearChoices = [];
    for (let y = 1; y <= maxYears; y++) yearChoices.push(y);
    const feeSliderMax = Math.max(Math.round(player.value * 1.6), lastCounterFee || 0, feeOffer);
    const meetsCounter = lastCounterFee !== null && feeOffer >= lastCounterFee;

    openModal(`
      <div class="row-between">
        <div class="row">
          ${renderOvrBadge(player.ovr)}
          ${renderPosTag(player.pos)}
          <div>
            <div class="fw-bold" style="font-size:15px;">${player.flag} ${escapeHtml(player.name)}</div>
            <div class="text-xs muted">
              ${clubLabel ? escapeHtml(clubLabel) : 'Volný hráč'} · ${player.age} let · ${player.scouted ? `POT ${player.pot}` : 'POT ?'}
            </div>
            <div class="row mt-8" style="gap:6px;margin-top:4px;">
              <span class="ego-tag" style="color:${egoInfo.color};">${egoInfo.text} (Ego ${ego})</span>
              ${IS_LOCAL_TEST ? `<a class="ego-tag" href="https://www.transfermarkt.co.uk/schnellsuche/ergebnis/schnellsuche?query=${encodeURIComponent(player.name)}" target="_blank" rel="noopener noreferrer" style="color:var(--blue);text-decoration:none;">🌐 Transfermarkt ↗</a>` : ''}
            </div>
          </div>
        </div>
        <button class="btn btn-secondary btn-sm" id="neg-close">✕</button>
      </div>

      ${clubLabel && step === 'club' && !isBlockedByWindow ? `
        <div class="tabs mt-12">
          <button class="tab-btn ${dealType === 'buy' ? 'active' : ''}" data-neg-type="buy">💰 Trvalý přestup</button>
          <button class="tab-btn ${dealType === 'loan' ? 'active' : ''}" data-neg-type="loan">🤝 Hostování (1 sezóna)</button>
        </div>
      ` : ''}

      <div class="card mt-12" style="background:var(--bg-elev);font-size:12px;">
        <div class="row-between"><span>Přestupový rozpočet:</span><strong style="color:var(--accent-bright);">${formatMoney(userClub.budget)}</strong></div>
        <div class="row-between mt-8" style="margin-top:4px;"><span>Volné na platy:</span><strong style="color:${ov.freeWages >= 0 ? 'var(--blue)' : 'var(--red)'};">${formatWage(Math.max(0, ov.freeWages))}</strong></div>
        <div class="mt-8" style="color:${isBlockedByWindow ? 'var(--orange)' : 'var(--blue)'};">${escapeHtml(feedback)}</div>
      </div>

      ${isBlockedByWindow ? `
        <div class="col mt-12">
          <div class="text-xs muted" style="text-align:center;padding:6px 4px;">
            Klubové přestupy a hostování lze vyjednávat během <strong>☀️ letního (Srpen)</strong> a <strong>❄️ zimního (Prosinec–Leden)</strong> přestupového okna.
          </div>
          <button class="btn btn-secondary btn-block" id="neg-close-bottom">Zavřít</button>
        </div>
      ` : dealType === 'loan' && clubLabel ? `
        <div class="col mt-12">
          <div class="row-between">
            <label class="text-xs muted fw-bold">POPLATEK ZA HOSTOVÁNÍ</label>
            <strong id="neg-loan-fee-val" style="color:var(--gold);">${formatMoney(loanFeeOffer)}</strong>
          </div>
          <input type="range" id="neg-loan-fee" min="0" max="${Math.max(250000, Math.round(player.value * 0.22), loanFeeOffer)}" step="25000" value="${loanFeeOffer}" />
          <div class="row mt-8" style="gap:8px;align-items:center;">
            <label class="text-xs muted" for="neg-loan-fee-input" style="white-space:nowrap;">Vlastní částka (€):</label>
            <input type="number" id="neg-loan-fee-input" min="0" step="25000" value="${loanFeeOffer}" style="flex:1;" />
          </div>

          <div class="row-between mt-8">
            <label class="text-xs muted fw-bold">PODÍL NA PLATU (${formatWage(loanMyWage)})</label>
            <div class="row">
              ${[50, 75, 100].map(pct => `<button class="btn btn-sm ${loanWageShare === pct ? 'btn-primary' : 'btn-secondary'}" data-loan-pct="${pct}">${pct}%</button>`).join('')}
            </div>
          </div>

          ${loanOv.overflowWeekly > 0 ? `
            <div id="neg-loan-overflow-warn" class="text-xs mt-8" style="color:var(--orange);background:rgba(251,146,60,0.12);padding:7px 9px;border-radius:8px;">
              ⚠️ Překročení platového limitu o <strong>${formatWage(loanOv.overflowWeekly)}</strong> → strhne se <strong>${formatMoney(loanOv.transferOverflowCost)}</strong> z přestupového rozpočtu (celkem <strong>${formatMoney(loanOv.totalTransferCost)}</strong>).
            </div>
          ` : ''}

          <label class="row mt-8 text-xs" style="cursor:pointer;">
            <input type="checkbox" id="neg-loan-opt" ${loanOption ? 'checked' : ''} style="width:auto;" />
            <span>Zahrnout opci na přestup (${formatMoney(Math.round((player.value * 1.08) / 100000) * 100000)})</span>
          </label>

          <button class="btn btn-primary btn-block mt-12" id="neg-send-loan" ${!loanOv.canAfford ? 'disabled' : ''}>
            ${loanOv.canAfford ? `🤝 Odeslat nabídku na hostování (${formatMoney(loanOv.totalTransferCost)})` : `Nedostatek financí (potřeba ${formatMoney(loanOv.totalTransferCost)})`}
          </button>
        </div>
      ` : step === 'club' ? `
        <div class="col mt-12">
          <div class="row-between">
            <label class="text-xs muted fw-bold">NABÍDKA KLUBU</label>
            <strong id="neg-fee-val-lbl" style="color:var(--gold);">${formatMoney(feeOffer)}</strong>
          </div>
          <input type="range" id="neg-fee-range" min="${Math.round(player.value * 0.5)}" max="${feeSliderMax}" step="${player.value >= 1000000 ? 100000 : 25000}" value="${feeOffer}" />
          <div class="row mt-8" style="gap:8px;align-items:center;">
            <label class="text-xs muted" for="neg-fee-input" style="white-space:nowrap;">Vlastní částka (€):</label>
            <input type="number" id="neg-fee-input" min="0" step="${player.value >= 1000000 ? 100000 : 25000}" value="${feeOffer}" style="flex:1;" />
          </div>
          ${lastCounterFee !== null && feeOffer < lastCounterFee ? `
            <button class="btn btn-gold btn-sm btn-block mt-8" id="neg-accept-counter" ${lastCounterFee > userClub.budget ? 'disabled' : ''}>
              ✅ Přijmout protinabídku klubu (${formatMoney(lastCounterFee)})
            </button>
          ` : ''}
          <div class="grid-2 mt-8">
            <button class="btn btn-secondary btn-sm" id="neg-fee-val">Hodnota (${formatMoney(player.value)})</button>
            <button class="btn btn-primary" id="neg-send-bid" ${feeOffer > userClub.budget ? 'disabled' : ''}>
              ${feeOffer > userClub.budget ? 'Nedostatek financí' : meetsCounter ? `✅ Přijmout ${formatMoney(feeOffer)}` : '💰 Odeslat nabídku'}
            </button>
          </div>
        </div>
      ` : `
        <div class="col mt-12">
          <div class="row-between">
            <label class="text-xs muted fw-bold">TÝDENNÍ PLAT</label>
            <strong id="neg-wage-val-lbl" style="color:var(--gold);">${formatWage(wageOffer)}</strong>
          </div>
          <input type="range" id="neg-wage-range" min="${Math.max(500, Math.round(player.wage * 0.7))}" max="${Math.max(Math.round(player.wage * 2.6), wageOffer)}" step="${player.wage >= 5000 ? 500 : 100}" value="${wageOffer}" />
          <div class="row mt-8" style="gap:8px;align-items:center;">
            <label class="text-xs muted" for="neg-wage-input" style="white-space:nowrap;">Vlastní plat (€/týd.):</label>
            <input type="number" id="neg-wage-input" min="500" step="${player.wage >= 5000 ? 500 : 100}" value="${wageOffer}" style="flex:1;" />
          </div>

          ${ov.overflowWeekly > 0 ? `
            <div class="text-xs" style="color:var(--orange);background:rgba(251,146,60,0.12);padding:7px 9px;border-radius:8px;">
              ⚠️ Překročení platového limitu o <strong>${formatWage(ov.overflowWeekly)}</strong> → strhne se <strong>${formatMoney(ov.transferOverflowCost)}</strong> z přestupového rozpočtu.
            </div>
          ` : ''}

          <label class="text-xs muted fw-bold mt-8">SLÍBENÁ ROLE V TÝMU (ovlivňuje ego)</label>
          <div class="grid-3">
            ${Object.entries(ROLE_LABELS).map(([k, lbl]) => `
              <button class="btn btn-sm ${roleOffer === k ? 'btn-primary' : 'btn-secondary'}" data-neg-role="${k}" style="font-size:11px;padding:7px 4px;">${lbl}</button>
            `).join('')}
          </div>

          <div class="row-between mt-8">
            <label class="text-xs muted fw-bold">DÉLKA SMLOUVY (max ${maxYears} r.)</label>
            <div class="row">
              ${yearChoices.map(y => `<button class="btn btn-sm ${yearsOffer === y ? 'btn-primary' : 'btn-secondary'}" data-neg-yr="${y}">${y} r.</button>`).join('')}
            </div>
          </div>
          <button class="btn btn-primary btn-block mt-12" id="neg-send-contract" ${!ov.canAfford ? 'disabled' : ''}>
            ${ov.canAfford ? `✍️ Podepsat smlouvu (celkem ${formatMoney(ov.totalTransferCost)})` : 'Nedostatek financí (ani z přestupů)'}
          </button>
        </div>
      `}
    `, (root) => {
      root.querySelector('#neg-close')?.addEventListener('click', closeModal);
      root.querySelector('#neg-close-bottom')?.addEventListener('click', closeModal);
      root.querySelectorAll('[data-neg-type]').forEach(btn => {
        btn.addEventListener('click', () => {
          dealType = btn.dataset.negType;
          lastCounterFee = null;
          renderModal();
        });
      });
      const updateLoanFeeUI = (val) => {
        loanFeeOffer = Math.max(0, Math.round(val || 0));
        const nextLoanOv = calcWageOverflow(w, userClub, loanMyWage, loanFeeOffer);
        const lbl = root.querySelector('#neg-loan-fee-val');
        const rng = root.querySelector('#neg-loan-fee');
        const inp = root.querySelector('#neg-loan-fee-input');
        const btn = root.querySelector('#neg-send-loan');
        if (lbl) lbl.textContent = formatMoney(loanFeeOffer);
        if (rng) {
          if (loanFeeOffer > Number(rng.max)) rng.max = String(loanFeeOffer);
          rng.value = String(loanFeeOffer);
        }
        if (inp && document.activeElement !== inp) inp.value = String(loanFeeOffer);
        const warn = root.querySelector('#neg-loan-overflow-warn');
        if (warn && nextLoanOv.overflowWeekly > 0) {
          warn.innerHTML = `⚠️ Překročení platového limitu o <strong>${formatWage(nextLoanOv.overflowWeekly)}</strong> → strhne se <strong>${formatMoney(nextLoanOv.transferOverflowCost)}</strong> z přestupového rozpočtu (celkem <strong>${formatMoney(nextLoanOv.totalTransferCost)}</strong>).`;
        }
        if (btn) {
          btn.disabled = !nextLoanOv.canAfford;
          btn.textContent = nextLoanOv.canAfford
            ? `🤝 Odeslat nabídku na hostování (${formatMoney(nextLoanOv.totalTransferCost)})`
            : `Nedostatek financí (potřeba ${formatMoney(nextLoanOv.totalTransferCost)})`;
        }
      };
      root.querySelector('#neg-loan-fee')?.addEventListener('input', (e) => updateLoanFeeUI(Number(e.target.value)));
      root.querySelector('#neg-loan-fee-input')?.addEventListener('input', (e) => updateLoanFeeUI(Number(e.target.value)));
      root.querySelectorAll('[data-loan-pct]').forEach(btn => {
        btn.addEventListener('click', () => { loanWageShare = Number(btn.dataset.loanPct); renderModal(); });
      });
      root.querySelector('#neg-loan-opt')?.addEventListener('change', (e) => { loanOption = e.target.checked; renderModal(); });
      root.querySelector('#neg-send-loan')?.addEventListener('click', () => {
        const res = evaluateLoanOffer(player, sellingClub, loanFeeOffer, loanWageShare, loanOption);
        if (res.status === 'accepted') {
          completeIncomingLoan(w, player, loanFeeOffer, loanWageShare, res.optionFee);
          persist();
          closeModal();
          showToast(`🤝 ${player.name} přichází na roční hostování!`);
          render();
        } else {
          feedback = res.message;
          if (res.suggestedFee) loanFeeOffer = res.suggestedFee;
          renderModal();
        }
      });
      const updateFeeUI = (val) => {
        feeOffer = Math.max(0, Math.round(val || 0));
        const lbl = root.querySelector('#neg-fee-val-lbl');
        const rng = root.querySelector('#neg-fee-range');
        const inp = root.querySelector('#neg-fee-input');
        const btn = root.querySelector('#neg-send-bid');
        if (lbl) lbl.textContent = formatMoney(feeOffer);
        if (rng) {
          if (feeOffer > Number(rng.max)) rng.max = String(feeOffer);
          if (feeOffer < Number(rng.min)) rng.min = String(feeOffer);
          rng.value = String(feeOffer);
        }
        if (inp && document.activeElement !== inp) inp.value = String(feeOffer);
        if (btn) {
          const isMeetsCounter = lastCounterFee !== null && feeOffer >= lastCounterFee;
          btn.disabled = feeOffer > userClub.budget;
          btn.textContent = feeOffer > userClub.budget
            ? 'Nedostatek financí'
            : isMeetsCounter
              ? `✅ Přijmout ${formatMoney(feeOffer)}`
              : '💰 Odeslat nabídku';
        }
      };
      root.querySelector('#neg-fee-range')?.addEventListener('input', (e) => updateFeeUI(Number(e.target.value)));
      root.querySelector('#neg-fee-input')?.addEventListener('input', (e) => updateFeeUI(Number(e.target.value)));
      root.querySelector('#neg-fee-val')?.addEventListener('click', () => {
        feeOffer = player.value;
        renderModal();
      });
      root.querySelector('#neg-accept-counter')?.addEventListener('click', () => {
        if (lastCounterFee === null) return;
        feeOffer = lastCounterFee;
        const res = evaluateClubBid(player, sellingClub, feeOffer, lastCounterFee);
        feedback = res.message;
        if (res.status === 'accepted') {
          agreedFee = res.finalFee;
          step = 'contract';
        }
        renderModal();
      });
      root.querySelector('#neg-send-bid')?.addEventListener('click', () => {
        const res = evaluateClubBid(player, sellingClub, feeOffer, lastCounterFee);
        feedback = res.message;
        if (res.status === 'accepted') {
          agreedFee = res.finalFee;
          step = 'contract';
        } else if (res.status === 'counter') {
          lastCounterFee = res.counterFee;
          feeOffer = res.counterFee;
        }
        renderModal();
      });

      const updateWageUI = (val) => {
        wageOffer = Math.max(500, Math.round(val || 0));
        const nextOv = calcWageOverflow(w, userClub, wageOffer, agreedFee);
        const lbl = root.querySelector('#neg-wage-val-lbl');
        const rng = root.querySelector('#neg-wage-range');
        const inp = root.querySelector('#neg-wage-input');
        const btn = root.querySelector('#neg-send-contract');
        if (lbl) lbl.textContent = formatWage(wageOffer);
        if (rng) {
          if (wageOffer > Number(rng.max)) rng.max = String(wageOffer);
          if (wageOffer < Number(rng.min)) rng.min = String(wageOffer);
          rng.value = String(wageOffer);
        }
        if (inp && document.activeElement !== inp) inp.value = String(wageOffer);
        if (btn) {
          btn.disabled = !nextOv.canAfford;
          btn.textContent = nextOv.canAfford
            ? `✍️ Podepsat smlouvu (celkem ${formatMoney(nextOv.totalTransferCost)})`
            : 'Nedostatek financí (ani z přestupů)';
        }
      };
      root.querySelector('#neg-wage-range')?.addEventListener('input', (e) => updateWageUI(Number(e.target.value)));
      root.querySelector('#neg-wage-input')?.addEventListener('input', (e) => updateWageUI(Number(e.target.value)));
      root.querySelectorAll('[data-neg-role]').forEach(btn => {
        btn.addEventListener('click', () => {
          roleOffer = btn.dataset.negRole;
          renderModal();
        });
      });
      root.querySelectorAll('[data-neg-yr]').forEach(btn => {
        btn.addEventListener('click', () => {
          yearsOffer = Number(btn.dataset.negYr);
          renderModal();
        });
      });
      root.querySelector('#neg-send-contract')?.addEventListener('click', () => {
        const res = evaluatePlayerContract(player, userClub, wageOffer, yearsOffer, roleOffer);
        if (res.status === 'accepted') {
          completeIncomingTransfer(w, player, agreedFee, wageOffer, yearsOffer, roleOffer);
          persist();
          closeModal();
          showToast(`✍️ ${player.name} přestoupil do ${userClub.name}!`);
          render();
        } else {
          feedback = res.message;
          if (res.expectedWage) wageOffer = res.expectedWage;
          if (res.requiredRole) roleOffer = res.requiredRole;
          renderModal();
        }
      });
    });
  };
  renderModal();
}

function openOutgoingNegotiationModal(offerId) {
  const w = state.world;
  const offer = w.incomingOffers.find(o => o.id === offerId);
  if (!offer) return;
  const player = w.players.find(p => p.id === offer.playerId);
  const buyer = getClub(offer.buyerClubId);
  if (!player || !buyer) return;

  const stepVal = player.value >= 1_000_000 ? 100_000 : 25_000;
  let demandFee = Math.round((offer.amount * 1.15) / stepVal) * stepVal;
  let feedback = `${buyer.name} nabízí ${formatMoney(offer.amount)} za ${player.name} (tržní hodnota ${formatMoney(player.value)}). Můžeš poslat protinabídku nebo nabídku rovnou přijmout.`;

  const renderModal = () => {
    const sliderMin = offer.amount;
    const sliderMax = Math.max(
      Math.round((offer.amount * 1.8) / stepVal) * stepVal,
      Math.round((player.value * 2.0) / stepVal) * stepVal,
      demandFee
    );
    if (demandFee < sliderMin) demandFee = sliderMin;

    openModal(`
      <div class="row-between">
        <div class="row">
          ${renderOvrBadge(player.ovr)}
          ${renderPosTag(player.pos)}
          <div>
            <div class="fw-bold" style="font-size:15px;">${player.flag} ${escapeHtml(player.name)}</div>
            <div class="text-xs muted">Prodej do: ${escapeHtml(buyer.name)} · ${player.age} let</div>
          </div>
        </div>
        <button class="btn btn-secondary btn-sm" id="outneg-close">✕</button>
      </div>

      <div class="card mt-12" style="background:var(--bg-elev);font-size:12px;">
        <div class="row-between"><span>Aktuální nabídka (${escapeHtml(buyer.short)}):</span><strong style="color:var(--gold);">${formatMoney(offer.amount)}</strong></div>
        <div class="row-between mt-8" style="margin-top:4px;"><span>Tržní hodnota hráče:</span><strong style="color:var(--accent-bright);">${formatMoney(player.value)}</strong></div>
        <div class="mt-8" style="color:var(--blue);">${escapeHtml(feedback)}</div>
      </div>

      <div class="col mt-12">
        <div class="row-between">
          <label class="text-xs muted fw-bold">TVŮJ POŽADAVEK (PROTINABÍDKA)</label>
          <strong id="outneg-demand-val" style="color:var(--gold);">${formatMoney(demandFee)}</strong>
        </div>
        <input type="range" id="outneg-range" min="${sliderMin}" max="${sliderMax}" step="${stepVal}" value="${demandFee}" />
        <div class="row mt-8" style="gap:8px;align-items:center;">
          <label class="text-xs muted" for="outneg-input" style="white-space:nowrap;">Vlastní částka (€):</label>
          <input type="number" id="outneg-input" min="0" step="${stepVal}" value="${demandFee}" style="flex:1;" />
        </div>

        <div class="grid-2 mt-8">
          <button class="btn btn-primary btn-sm" id="outneg-accept">✅ Přijmout ${formatMoney(offer.amount)}</button>
          <button class="btn btn-gold btn-sm" id="outneg-counter">💬 Požadovat ${formatMoney(demandFee)}</button>
        </div>
        <button class="btn btn-danger btn-sm btn-block mt-8" id="outneg-reject">❌ Odmítnout a ukončit jednání</button>
      </div>
    `, (root) => {
      root.querySelector('#outneg-close')?.addEventListener('click', closeModal);
      const updateDemandUI = (val) => {
        demandFee = Math.max(0, Math.round(val || 0));
        const valEl = root.querySelector('#outneg-demand-val');
        const rngEl = root.querySelector('#outneg-range');
        const inpEl = root.querySelector('#outneg-input');
        const btnEl = root.querySelector('#outneg-counter');
        if (valEl) valEl.textContent = formatMoney(demandFee);
        if (rngEl) {
          if (demandFee > Number(rngEl.max)) rngEl.max = String(demandFee);
          if (demandFee < Number(rngEl.min)) rngEl.min = String(demandFee);
          rngEl.value = String(demandFee);
        }
        if (inpEl && document.activeElement !== inpEl) inpEl.value = String(demandFee);
        if (btnEl) btnEl.textContent = `💬 Požadovat ${formatMoney(demandFee)}`;
      };
      root.querySelector('#outneg-range')?.addEventListener('input', (e) => updateDemandUI(Number(e.target.value)));
      root.querySelector('#outneg-input')?.addEventListener('input', (e) => updateDemandUI(Number(e.target.value)));
      root.querySelector('#outneg-accept')?.addEventListener('click', () => {
        const ok = respondIncomingOffer(w, offer.id, true);
        persist();
        closeModal();
        showToast(ok ? `💸 Prodáno! ${player.name} přestoupil do ${buyer.name} za ${formatMoney(offer.amount)}.` : '⚠️ Nelze prodat (minimálně 13 hráčů v kádru).');
        render();
      });
      root.querySelector('#outneg-counter')?.addEventListener('click', () => {
        const res = evaluateOutgoingCounter(w, offer.id, demandFee);
        if (res.status === 'accepted') {
          const ok = respondIncomingOffer(w, offer.id, true);
          persist();
          closeModal();
          showToast(ok ? `💸 Dohodnuto! ${buyer.name} přijal ${formatMoney(res.finalFee)}!` : '⚠️ Nelze prodat (minimálně 13 hráčů v kádru).');
          render();
        } else if (res.status === 'counter') {
          feedback = res.message;
          demandFee = Math.max(res.newOffer, Math.round((res.newOffer * 1.08) / stepVal) * stepVal);
          persist();
          renderModal();
        } else {
          persist();
          closeModal();
          showToast(`🚫 ${res.message}`);
          render();
        }
      });
      root.querySelector('#outneg-reject')?.addEventListener('click', () => {
        respondIncomingOffer(w, offer.id, false);
        persist();
        closeModal();
        showToast('Nabídka odmítnuta.');
        render();
      });
    });
  };

  renderModal();
}

function openScoutAssignModal(scoutId) {
  let region = 'ALL';
  let focus = 'wonderkids';

  openModal(`
    <div class="row-between">
      <div class="fw-bold">🕵️ Vyslat skauta na pozorování</div>
      <button class="btn btn-secondary btn-sm" id="sc-close">✕</button>
    </div>
    <div class="col mt-12">
      <label class="text-xs muted fw-bold">REGION / ZEMĚ</label>
      <select id="sc-region">
        <option value="ALL">🌍 Celý svět (všech 6 zemí)</option>
        ${COUNTRIES.map(c => `<option value="${c.code}">${c.flag} ${c.name}</option>`).join('')}
      </select>
      <label class="text-xs muted fw-bold mt-8">ZAMĚŘENÍ SKAUTA</label>
      <select id="sc-focus">
        <option value="wonderkids">🌟 Mladé talenty U21 (vysoký potenciál)</option>
        <option value="first_team">⚽ Hotové posily do základu</option>
        <option value="bargains">💎 Výhodné posily pro náš rozpočet</option>
        <option value="free_agents">🆓 Volní hráči zdarma</option>
      </select>
      <button class="btn btn-primary btn-block mt-12" id="sc-confirm">Vyslat skauta (zpráva za 2 kola)</button>
    </div>
  `, (root) => {
    root.querySelector('#sc-close')?.addEventListener('click', closeModal);
    root.querySelector('#sc-confirm')?.addEventListener('click', () => {
      region = root.querySelector('#sc-region').value;
      focus = root.querySelector('#sc-focus').value;
      assignScout(state.world, scoutId, region, focus);
      persist();
      closeModal();
      showToast('🕵️ Skaut vyrazil hledat posily!');
      render();
    });
  });
}

function openPlayerDetailModal(playerId) {
  const w = state.world;
  const p = w.players.find(x => x.id === playerId);
  if (!p) return;
  const userClub = getUserClub();
  const avgRating = p.stats.apps > 0 ? (p.stats.ratingSum / p.stats.apps).toFixed(2) : '-';
  const isLoan = !!p.loanFromClubId;
  const parentClub = isLoan && p.loanFromClubId !== 'EXT' ? getClub(p.loanFromClubId) : null;
  const loanFromName = parentClub ? parentClub.name : (p.loanFromExternal || 'Zahraniční klub');
  const growthXp = Math.round(p.growthXp || 0);
  const growthPct = Math.max(0, Math.min(100, growthXp));
  const declinePct = growthXp < 0 ? Math.min(100, Math.abs(growthXp)) : 0;

  openModal(`
    <div class="row-between">
      <div class="row">
        ${renderOvrBadge(p.ovr)}
        ${renderPosTag(p.pos)}
        <div>
          <div class="fw-bold" style="font-size:16px;">${p.flag} ${escapeHtml(p.name)}</div>
          <div class="text-xs muted">${p.age} let · POT ${p.pot} · ${isLoan ? 'Hostování (1 sezóna)' : `Smlouva ${p.contract} r.`}</div>
        </div>
      </div>
      <button class="btn btn-secondary btn-sm" id="pd-close">✕</button>
    </div>

    <div class="grid-3 mt-12">
      <div class="stat-box"><div class="stat-val">${p.stats.apps}</div><div class="stat-lbl">Zápasy</div></div>
      <div class="stat-box"><div class="stat-val" style="color:var(--accent-bright);">${p.stats.goals}</div><div class="stat-lbl">Góly</div></div>
      <div class="stat-box"><div class="stat-val" style="color:var(--blue);">${p.stats.assists}</div><div class="stat-lbl">Asistence</div></div>
    </div>

    <div class="card mt-12" style="background:var(--bg-elev);font-size:12px;">
      <div class="row-between"><span>Hodnota:</span><span><strong>${formatMoney(p.value)}</strong> ${renderValueTrend(p)}</span></div>
      <div class="row-between mt-8"><span>Plat:</span><strong>${formatWage(p.wage)}</strong></div>
      <div class="row-between mt-8"><span>Ego & Role:</span><strong style="color:${getEgoLabel(p.ego).color};">${getEgoLabel(p.ego).text} (${p.ego ?? 65}) · ${ROLE_LABELS[p.role] || 'Základ'}</strong></div>
      <div class="row-between mt-8"><span>Průměrná známka:</span><strong>${avgRating}</strong></div>
      <div class="row-between mt-8"><span>Kondice / Morálka:</span><strong>${Math.round(p.stamina)}% / ${Math.round(p.morale)}%</strong></div>
      <div class="mt-8">
        <div class="row-between">
          <span>${growthXp < 0 ? '📉 Riziko poklesu OVR:' : '📈 Růst ratingu:'}</span>
          <strong style="color:${growthXp < 0 ? 'var(--red)' : 'var(--accent-bright)'};">
            ${growthXp < 0 ? `${declinePct}% → OVR ${Math.max(48, p.ovr - 1)}` : (p.ovr >= p.pot && p.age >= 27 ? 'Na maximu' : `${growthPct}% → OVR ${p.ovr + 1}`)}
          </strong>
        </div>
        <div style="height:6px;background:rgba(255,255,255,0.08);border-radius:4px;overflow:hidden;margin-top:4px;">
          <div style="height:100%;width:${growthXp < 0 ? declinePct : growthPct}%;background:${growthXp < 0 ? 'var(--red)' : 'var(--accent-bright)'};"></div>
        </div>
      </div>
      ${isLoan ? `
        <div class="row-between mt-8" style="color:var(--blue);">
          <span>🤝 Hostování z:</span>
          <strong>${escapeHtml(loanFromName)} ${p.loanOptionFee ? `(opce ${formatMoney(p.loanOptionFee)})` : '(bez opce)'}</strong>
        </div>
      ` : ''}
      ${p.injury ? `<div class="row-between mt-8" style="color:var(--red);"><span>🚑 Zranění:</span><strong>${escapeHtml(p.injury.name)} (mimo do ${escapeHtml(p.injury.returnDate || `${p.injury.roundsLeft} kol`)})</strong></div>` : ''}
    </div>

    <div class="col mt-12">
      ${IS_LOCAL_TEST ? `
        <a class="btn btn-secondary btn-block" href="https://www.transfermarkt.co.uk/schnellsuche/ergebnis/schnellsuche?query=${encodeURIComponent(p.name)}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;text-align:center;">
          🌐 Ověřit na Transfermarkt.co.uk
        </a>
      ` : ''}
      ${isLoan ? `
        ${p.loanOptionFee ? `
          <button class="btn btn-gold btn-block" id="pd-buy-option" ${userClub.budget < p.loanOptionFee ? 'disabled' : ''}>
            ${userClub.budget >= p.loanOptionFee
              ? `💰 Uplatnit opci a vykoupit za ${formatMoney(p.loanOptionFee)}`
              : `Nedostatek financí na opci (${formatMoney(p.loanOptionFee)})`}
          </button>
        ` : ''}
        <div class="text-xs muted" style="text-align:center;padding:4px;">
          Hráč je pouze na hostování — nelze ho prodat ani dát na přestupovou listinu, dokud ho natrvalo nevykoupíš.
        </div>
      ` : `
        <button class="btn btn-secondary btn-block" id="pd-toggle-list">
          ${p.transferListed ? '❌ Odebrat z přestupové listiny' : '🏷️ Dát na přestupovou listinu (přitáhne nabídky)'}
        </button>
        <button class="btn btn-secondary btn-block" id="pd-renew">✍️ Jednat o nové smlouvě (plat, role, délka)</button>
        <button class="btn btn-danger btn-block" id="pd-quicksell">💸 Rychlý prodej za ${formatMoney(Math.round(p.value * 0.85))}</button>
      `}
    </div>
  `, (root) => {
    root.querySelector('#pd-close')?.addEventListener('click', closeModal);
    root.querySelector('#pd-buy-option')?.addEventListener('click', () => {
      const res = exerciseLoanOption(w, p.id);
      if (res.ok) {
        persist();
        closeModal();
        showToast(res.message);
        render();
      } else {
        showToast(`⚠️ ${res.message}`);
      }
    });
    root.querySelector('#pd-toggle-list')?.addEventListener('click', () => {
      if (p.loanFromClubId) {
        showToast('⚠️ Hráče na hostování nelze dát na přestupovou listinu!');
        return;
      }
      p.transferListed = !p.transferListed;
      persist();
      closeModal();
      showToast(p.transferListed ? `🏷️ ${p.name} je na přestupové listině.` : `Odebráno z listiny.`);
      render();
    });
    root.querySelector('#pd-renew')?.addEventListener('click', () => {
      if (p.loanFromClubId) {
        showToast('⚠️ Smlouvu lze prodloužit jen kmenovým hráčům.');
        return;
      }
      openContractRenewalModal(p.id);
    });
    root.querySelector('#pd-quicksell')?.addEventListener('click', () => {
      if (p.loanFromClubId) {
        showToast('⚠️ Hráče na hostování nemůžeš prodat!');
        return;
      }
      const squad = w.players.filter(x => x.clubId === userClub.id);
      if (squad.length <= 13) {
        showToast('⚠️ Kádr musí mít alespoň 13 hráčů!');
        return;
      }
      const price = Math.round(p.value * 0.85);
      userClub.budget += price;
      p.clubId = null;
      userClub.lineup = userClub.lineup.filter(id => id !== p.id);
      autoPickLineup(userClub, w.players);
      persist();
      closeModal();
      showToast(`💸 ${p.name} prodán za ${formatMoney(price)}.`);
      render();
    });
  });
}

function openContractRenewalModal(playerId) {
  const w = state.world;
  const player = w.players.find(p => p.id === playerId);
  if (!player) return;
  const userClub = getUserClub();
  const ego = player.ego ?? 65;
  const egoInfo = getEgoLabel(ego);
  const maxYears = getMaxContractYears(player.age);

  let wageOffer = Math.round(player.wage * 1.1);
  let yearsOffer = Math.min(maxYears, Math.max(2, player.contract + 1));
  let roleOffer = player.role || (ego >= 80 ? 'key' : 'starter');
  let feedback = `Aktuální plat: ${formatWage(player.wage)}, zbývá ${player.contract} r. Ve věku ${player.age} let může podepsat max. na ${maxYears} r.`;

  const draw = () => {
    const extraWage = Math.max(0, wageOffer - player.wage);
    const ov = calcWageOverflow(w, userClub, extraWage, 0);
    const yearChoices = [];
    for (let y = 1; y <= maxYears; y++) yearChoices.push(y);

    openModal(`
      <div class="row-between">
        <div class="row">
          ${renderOvrBadge(player.ovr)}
          ${renderPosTag(player.pos)}
          <div>
            <div class="fw-bold" style="font-size:15px;">✍️ Jednání o smlouvě: ${escapeHtml(player.name)}</div>
            <div class="text-xs muted">${player.age} let · Max. smlouva ${maxYears} r.</div>
            <div style="margin-top:4px;"><span class="ego-tag" style="color:${egoInfo.color};">${egoInfo.text} (Ego ${ego})</span></div>
          </div>
        </div>
        <button class="btn btn-secondary btn-sm" id="ren-close">✕</button>
      </div>

      <div class="card mt-12" style="background:var(--bg-elev);font-size:12px;">
        <div class="row-between"><span>Volné na platy:</span><strong style="color:${ov.freeWages >= 0 ? 'var(--blue)' : 'var(--red)'};">${formatWage(Math.max(0, ov.freeWages))}</strong></div>
        <div class="row-between" style="margin-top:4px;"><span>Přestupový rozpočet:</span><strong style="color:var(--accent-bright);">${formatMoney(userClub.budget)}</strong></div>
        <div class="mt-8" style="color:var(--blue);">${escapeHtml(feedback)}</div>
      </div>

      <div class="col mt-12">
        <div class="row-between">
          <label class="text-xs muted fw-bold">NOVÝ TÝDENNÍ PLAT</label>
          <strong style="color:var(--gold);">${formatWage(wageOffer)}</strong>
        </div>
        <input type="range" id="ren-wage" min="${Math.max(500, Math.round(player.wage * 0.7))}" max="${Math.round(player.wage * 2.4)}" step="${player.wage >= 5000 ? 500 : 100}" value="${wageOffer}" />

        ${ov.overflowWeekly > 0 ? `
          <div class="text-xs" style="color:var(--orange);background:rgba(251,146,60,0.12);padding:7px 9px;border-radius:8px;">
            ⚠️ Navýšení přesahuje platový rozpočet o <strong>${formatWage(ov.overflowWeekly)}</strong> → strhne se <strong>${formatMoney(ov.transferOverflowCost)}</strong> z přestupového rozpočtu.
          </div>
        ` : ''}

        <label class="text-xs muted fw-bold mt-8">SLÍBENÁ ROLE V TÝMU</label>
        <div class="grid-3">
          ${Object.entries(ROLE_LABELS).map(([k, lbl]) => `
            <button class="btn btn-sm ${roleOffer === k ? 'btn-primary' : 'btn-secondary'}" data-ren-role="${k}" style="font-size:11px;padding:7px 4px;">${lbl}</button>
          `).join('')}
        </div>

        <div class="row-between mt-8">
          <label class="text-xs muted fw-bold">NOVÁ DÉLKA (max ${maxYears} r.)</label>
          <div class="row">
            ${yearChoices.map(y => `<button class="btn btn-sm ${yearsOffer === y ? 'btn-primary' : 'btn-secondary'}" data-ren-yr="${y}">${y} r.</button>`).join('')}
          </div>
        </div>

        <button class="btn btn-primary btn-block mt-12" id="ren-submit" ${!ov.canAfford ? 'disabled' : ''}>
          ${ov.canAfford ? '✍️ Předložit nabídku smlouvy' : 'Nedostatek financí (ani z přestupů)'}
        </button>
      </div>
    `, (root) => {
      root.querySelector('#ren-close')?.addEventListener('click', closeModal);
      root.querySelector('#ren-wage')?.addEventListener('input', (e) => { wageOffer = Number(e.target.value); draw(); });
      root.querySelectorAll('[data-ren-role]').forEach(btn => {
        btn.addEventListener('click', () => { roleOffer = btn.dataset.renRole; draw(); });
      });
      root.querySelectorAll('[data-ren-yr]').forEach(btn => {
        btn.addEventListener('click', () => { yearsOffer = Number(btn.dataset.renYr); draw(); });
      });
      root.querySelector('#ren-submit')?.addEventListener('click', () => {
        const res = evaluatePlayerContract(player, userClub, wageOffer, yearsOffer, roleOffer);
        if (res.status === 'accepted') {
          const ok = completeContractRenewal(w, player, wageOffer, yearsOffer, roleOffer);
          if (ok) {
            persist();
            closeModal();
            showToast(`✍️ ${player.name} podepsal novou smlouvu na ${yearsOffer} r.!`);
            render();
          }
        } else {
          feedback = res.message;
          if (res.expectedWage) wageOffer = res.expectedWage;
          if (res.requiredRole) roleOffer = res.requiredRole;
          draw();
        }
      });
    });
  };
  draw();
}

function openLiveSubModal() {
  const live = state.live;
  if (!live) return;
  const starters = live.userSide === 'home' ? live.homeStarters : live.awayStarters;
  const bench = live.userSide === 'home' ? live.homeBench : live.awayBench;
  let outId = null;

  const draw = () => {
    openModal(`
      <div class="row-between">
        <div class="fw-bold">🔄 Střídání (${live.subsUsed[live.userSide]}/${live.maxSubs})</div>
        <button class="btn btn-secondary btn-sm" id="sub-close">✕</button>
      </div>
      <div class="text-xs muted mt-8">
        ${outId ? '🟡 Vybrán hráč ze hřiště – teď klepni na náhradníka z lavičky níže!' : '1. Klepni na hráče v základní sestavě, pak na náhradníka z lavičky.'}
      </div>

      <div class="section-title mt-12" style="margin-bottom:6px;"><span>👕 Základní sestava (na hřišti)</span></div>
      <div class="sub-split-box">
        ${starters.map(p => `
          <div class="player-row ${outId === p.id ? 'selected' : ''}" data-sub-out="${p.id}" style="padding:7px 9px;">
            ${renderOvrBadge(p.ovr)} ${renderPosTag(p.pos)}
            <div class="player-info">
              <div class="player-name" style="font-size:12px;">${escapeHtml(p.name)}</div>
            </div>
            <span class="text-xs muted">${Math.round(p.stamina)}%</span>
            ${renderStaminaBar(p.stamina)}
          </div>
        `).join('')}
      </div>

      <div class="section-title mt-12" style="margin-bottom:6px;"><span>🪑 Lavička náhradníků</span></div>
      <div class="sub-split-box">
        ${bench.slice(0, 9).map(p => `
          <div class="player-row" data-sub-in="${p.id}" style="padding:7px 9px;${outId ? 'border-color:rgba(16,185,129,0.45);' : ''}">
            ${renderOvrBadge(p.ovr)} ${renderPosTag(p.pos)}
            <div class="player-info">
              <div class="player-name" style="font-size:12px;">${escapeHtml(p.name)}</div>
            </div>
            <span class="text-xs muted">${Math.round(p.stamina)}%</span>
            ${renderStaminaBar(p.stamina)}
          </div>
        `).join('')}
      </div>
    `, (root) => {
      root.querySelector('#sub-close')?.addEventListener('click', closeModal);
      root.querySelectorAll('[data-sub-out]').forEach(el => {
        el.addEventListener('click', () => {
          outId = outId === el.dataset.subOut ? null : el.dataset.subOut;
          draw();
        });
      });
      root.querySelectorAll('[data-sub-in]').forEach(el => {
        el.addEventListener('click', () => {
          if (!outId) {
            showToast('Nejdřív vyber hráče ze základní sestavy nahoře!');
            return;
          }
          performLiveSub(live, outId, el.dataset.subIn);
          closeModal();
          render();
        });
      });
    });
  };
  draw();
}

function getLivesportPillClass(r) {
  if (r >= 8.5) return 'ls-blue';
  if (r >= 7.5) return 'ls-green';
  if (r >= 6.7) return 'ls-lime';
  if (r >= 6.0) return 'ls-orange';
  return 'ls-red';
}

function openLivesportModal(report) {
  if (!report) return;
  const hClub = getClub(report.homeId);
  const aClub = getClub(report.awayId);
  let side = report.awayId === state.world.userClubId ? 'away' : 'home';

  const allRatings = [...(report.homeRatings || []), ...(report.awayRatings || [])];
  const motm = allRatings.reduce((best, cur) => (!best || cur.rating > best.rating ? cur : best), null);

  const draw = () => {
    const isHome = side === 'home';
    const club = isHome ? hClub : aClub;
    const formKey = isHome ? (report.homeFormation || '4-3-3') : (report.awayFormation || '4-3-3');
    const formation = FORMATIONS[formKey] || FORMATIONS['4-3-3'];
    const ratings = isHome ? (report.homeRatings || []) : (report.awayRatings || []);
    const goalEvents = (report.events || []).filter(e => e.type === 'goal');

    openModal(`
      <div class="row-between">
        <div class="fw-bold">📊 Rating a statistiky</div>
        <button class="btn btn-secondary btn-sm" id="ls-close">✕</button>
      </div>

      <div class="scoreboard mt-8" style="padding:12px;">
        <div class="text-xs muted">${escapeHtml(report.compLabel || '')}</div>
        <div class="match-versus" style="margin:6px 0;">
          <div>${renderCrest(hClub, 36)}<div class="match-team-name" style="font-size:12px;">${escapeHtml(hClub?.short || '')}</div></div>
          <div class="score-digits" style="font-size:28px;">${report.homeGoals} : ${report.awayGoals}</div>
          <div>${renderCrest(aClub, 36)}<div class="match-team-name" style="font-size:12px;">${escapeHtml(aClub?.short || '')}</div></div>
        </div>
        ${goalEvents.length > 0 ? `
          <div class="text-xs muted" style="margin-top:4px;">
            ${goalEvents.map(g => `⚽ ${g.minute}' ${escapeHtml(g.scorerName || '')}`).join(' · ')}
          </div>
        ` : ''}
        ${report.stats ? `
          <div class="grid-3 mt-8" style="font-size:11px;">
            <div><strong>${report.stats.possHome}%</strong> Držení <strong>${report.stats.possAway}%</strong></div>
            <div><strong>${report.stats.shotsHome}</strong> Střely <strong>${report.stats.shotsAway}</strong></div>
            <div><strong>${report.stats.xgHome}</strong> xG <strong>${report.stats.xgAway}</strong></div>
          </div>
        ` : ''}
      </div>

      <div class="tabs mt-12">
        <button class="tab-btn ${isHome ? 'active' : ''}" data-ls-side="home">${escapeHtml(hClub?.short || 'Domácí')} (${report.homeFormation || '4-3-3'})</button>
        <button class="tab-btn ${!isHome ? 'active' : ''}" data-ls-side="away">${escapeHtml(aClub?.short || 'Hosté')} (${report.awayFormation || '4-3-3'})</button>
      </div>

      <div class="pitch mt-8">
        <div class="pitch-line-mid"></div>
        <div class="pitch-circle"></div>
        <div class="pitch-box-top"></div>
        <div class="pitch-box-bot"></div>
        ${formation.slots.map((slot, idx) => {
          const p = ratings[idx];
          if (!p) return '';
          const lastName = p.name.split(' ').slice(-1)[0];
          const isMotm = motm && motm.id === p.id;
          return `
            <div class="pitch-node" style="left:${slot.x}%;top:${slot.y}%;">
              <span class="ls-pill ${getLivesportPillClass(p.rating)}">${p.rating.toFixed(1)}${isMotm ? '⭐' : ''}</span>
              <div class="node-name">${escapeHtml(lastName)}</div>
              ${(p.goals > 0 || p.assists > 0) ? `<div class="node-pos">${'⚽'.repeat(p.goals)}${'👟'.repeat(p.assists)}</div>` : ''}
            </div>
          `;
        }).join('')}
      </div>

      <div class="col mt-12">
        ${[...ratings].sort((a, b) => b.rating - a.rating).map(p => `
          <div class="row-between" style="padding:5px 8px;background:var(--bg-elev);border-radius:8px;font-size:12px;">
            <div class="row">
              ${renderPosTag(p.pos)}
              <strong>${escapeHtml(p.name)}</strong>
              ${p.goals > 0 ? `<span>${'⚽'.repeat(p.goals)}</span>` : ''}
              ${p.assists > 0 ? `<span>${'👟'.repeat(p.assists)}</span>` : ''}
              ${motm && motm.id === p.id ? '<span title="Hráč zápasu">⭐</span>' : ''}
            </div>
            <span class="ls-pill ${getLivesportPillClass(p.rating)}">${p.rating.toFixed(1)}</span>
          </div>
        `).join('')}
      </div>
    `, (root) => {
      root.querySelector('#ls-close')?.addEventListener('click', closeModal);
      root.querySelectorAll('[data-ls-side]').forEach(btn => {
        btn.addEventListener('click', () => { side = btn.dataset.lsSide; draw(); });
      });
    });
  };
  draw();
}

function openCalendarModal() {
  const w = state.world;
  const uc = getUserClub();
  const league = w.leagues[uc.leagueId];
  const totalRounds = league?.rounds?.length || 30;
  const currentMonthIdx = getMonthIndexForRound(w.round, totalRounds);
  let selectedMonthIdx = currentMonthIdx;

  // Helper: find user's Domestic Cup match for a given round (if scheduled & user is in it)
  const findCupFixtureForRound = (roundIdx, cupSpec) => {
    if (!cupSpec || !w.domesticCups) return null;
    const cup = w.domesticCups[uc.country];
    if (!cup) return null;
    const list = cup.rounds?.[cupSpec.stage] || [];
    const m = list.find(x => x.homeId === uc.id || x.awayId === uc.id);
    if (m) return { cupName: cup.name, stageLabel: cupSpec.label, match: m };

    // If future knockout stage isn't drawn yet, check if user is still alive in the cup
    if (list.length === 0 && roundIdx >= w.round) {
      const stages = ['r16', 'qf', 'sf', 'final'];
      const targetPos = stages.indexOf(cupSpec.stage);
      let alive = false;
      for (let i = targetPos - 1; i >= 0; i--) {
        const prevList = cup.rounds?.[stages[i]] || [];
        const pm = prevList.find(x => x.homeId === uc.id || x.awayId === uc.id);
        if (pm) {
          if (!pm.played) {
            alive = true;
          } else {
            const isH = pm.homeId === uc.id;
            const won = isH
              ? (pm.homeGoals > pm.awayGoals || (pm.pens && pm.pens.home > pm.pens.away))
              : (pm.awayGoals > pm.homeGoals || (pm.pens && pm.pens.away > pm.pens.home));
            alive = won;
          }
          break;
        }
      }
      if (alive) return { cupName: cup.name, stageLabel: cupSpec.label, match: null, tbd: true };
    }
    return null;
  };

  // Helper: find user's European Cup (UCL / UEL / UECL) match for a given round
  const findEuroFixtureForRound = (roundIdx, euroSpec) => {
    if (!euroSpec || !w.euroCups) return null;
    for (const cupKey of ['UCL', 'UEL', 'UECL']) {
      const cup = w.euroCups[cupKey];
      if (!cup) continue;
      if (euroSpec.stage === 'group') {
        for (const grp of (cup.groups || [])) {
          const rMatches = grp.rounds?.[euroSpec.idx] || [];
          const m = rMatches.find(x => x.homeId === uc.id || x.awayId === uc.id);
          if (m) {
            return { cupKey, cupName: cup.name, stageLabel: `${grp.name} · ${euroSpec.idx + 1}. kolo`, match: m };
          }
        }
      } else {
        const list = cup.knockout?.[euroSpec.stage] || [];
        const legNum = euroSpec.leg || 1;
        const m = list.find(x => (!x.leg || x.leg === legNum) && (x.homeId === uc.id || x.awayId === uc.id));
        if (m) {
          return { cupKey, cupName: cup.name, stageLabel: euroSpec.label, match: m };
        }
        // Future knockout stage not drawn yet -> check if user is in this cup's groups or earlier KO
        if (list.length === 0 && roundIdx >= w.round) {
          const inGroup = (cup.groups || []).some(g => g.teamIds.includes(uc.id));
          if (inGroup) {
            const koStages = ['qf', 'sf', 'final'];
            const targetPos = koStages.indexOf(euroSpec.stage);
            let alive = true;
            for (let i = targetPos - 1; i >= 0; i--) {
              const prevList = cup.knockout?.[koStages[i]] || [];
              if (prevList.length > 0) {
                const has2 = prevList.some(x => x.leg === 2);
                const pm = prevList.find(x => (!has2 || x.leg === 2) && (x.homeId === uc.id || x.awayId === uc.id));
                if (!pm) { alive = false; break; }
                if (pm.played) {
                  const leg1 = has2 ? prevList.find(x => x.tieIdx === pm.tieIdx && x.leg === 1) : null;
                  const aggH = pm.homeGoals + (leg1?.played ? leg1.awayGoals : 0);
                  const aggA = pm.awayGoals + (leg1?.played ? leg1.homeGoals : 0);
                  const isH = pm.homeId === uc.id;
                  const won = isH
                    ? (aggH > aggA || (pm.pens && pm.pens.home > pm.pens.away))
                    : (aggA > aggH || (pm.pens && pm.pens.away > pm.pens.home));
                  alive = won;
                }
                break;
              }
            }
            if (alive) return { cupKey, cupName: cup.name, stageLabel: euroSpec.label, match: null, tbd: true };
          }
        }
      }
    }
    return null;
  };

  // Build unified list of ALL fixtures (Domestic Cup + Euro Cup + League) across the season
  const allFixtures = [];
  const nextUserMatch = getNextUserMatch(w);

  league.rounds.forEach((rMatches, idx) => {
    const dateInfo = getRoundDateInfo(idx, w.season, totalRounds);
    const cupSpec = DOMESTIC_CUP_MAP[idx];
    const euroSpec = EURO_SCHEDULE_MAP[idx];

    // 1. Domestic Cup fixture (midweek before league round)
    const cupFix = findCupFixtureForRound(idx, cupSpec);
    if (cupFix) {
      allFixtures.push({
        kind: 'cup',
        icon: '🏅',
        roundIdx: idx,
        monthIdx: dateInfo.monthIdx,
        day: Math.max(1, dateInfo.day - 4),
        monthShort: dateInfo.monthShort,
        compName: cupFix.cupName,
        subLabel: cupFix.stageLabel,
        match: cupFix.match,
        tbd: Boolean(cupFix.tbd),
        isNext: nextUserMatch?.kind === 'cup' && idx === w.round
      });
    }

    // 2. European Cup fixture (UCL / UEL / UECL midweek)
    const euroFix = findEuroFixtureForRound(idx, euroSpec);
    if (euroFix) {
      allFixtures.push({
        kind: 'euro',
        icon: '🌟',
        cupKey: euroFix.cupKey,
        roundIdx: idx,
        monthIdx: dateInfo.monthIdx,
        day: Math.max(1, dateInfo.day - 3),
        monthShort: dateInfo.monthShort,
        compName: euroFix.cupName,
        subLabel: euroFix.stageLabel,
        match: euroFix.match,
        tbd: Boolean(euroFix.tbd),
        isNext: nextUserMatch?.kind === 'euro' && idx === w.round
      });
    }

    // 3. League fixture (weekend)
    const lm = rMatches.find(x => x.homeId === uc.id || x.awayId === uc.id);
    if (lm) {
      allFixtures.push({
        kind: 'league',
        icon: '⚽',
        roundIdx: idx,
        monthIdx: dateInfo.monthIdx,
        day: dateInfo.day,
        monthShort: dateInfo.monthShort,
        compName: league.name,
        subLabel: `${idx + 1}. kolo`,
        match: lm,
        tbd: false,
        isNext: nextUserMatch?.kind === 'league' && idx === w.round
      });
    }
  });

  const renderCalendar = () => {
    const month = SEASON_MONTHS[selectedMonthIdx];
    const year = w.season + month.yearOffset;
    const monthFixtures = allFixtures
      .filter(f => f.monthIdx === selectedMonthIdx)
      .sort((a, b) => a.day - b.day || a.roundIdx - b.roundIdx);

    // Map day -> event badge for the 7-column calendar grid
    const dayEvents = {};
    for (const fx of monthFixtures) {
      let outcome = 'upcoming';
      if (fx.match?.played) {
        const isH = fx.match.homeId === uc.id;
        const gf = isH ? fx.match.homeGoals : fx.match.awayGoals;
        const ga = isH ? fx.match.awayGoals : fx.match.homeGoals;
        outcome = gf > ga ? 'win' : gf === ga ? 'draw' : 'loss';
      } else if (fx.isNext) {
        outcome = 'next';
      }
      // Prioritize Euro / Cup icon if two events ever land on the same day
      if (!dayEvents[fx.day] || fx.kind !== 'league') {
        dayEvents[fx.day] = { icon: fx.icon, outcome };
      }
    }

    // Build calendar cells (Monday-first)
    const firstJsDay = new Date(year, month.monthNum - 1, 1).getDay();
    const leadingBlanks = (firstJsDay + 6) % 7;
    const gridCells = [];
    for (let i = 0; i < leadingBlanks; i++) {
      gridCells.push('<div class="cal-cell cal-blank"></div>');
    }
    for (let d = 1; d <= month.days; d++) {
      const ev = dayEvents[d];
      const cls = ev ? `cal-cell cal-has-ev cal-ev-${ev.outcome}` : 'cal-cell';
      gridCells.push(`
        <div class="${cls}">
          <span class="cal-day-num">${d}</span>
          ${ev ? `<span class="cal-day-ico">${ev.icon}</span>` : ''}
        </div>
      `);
    }

    const windowBanner = month.window === 'summer'
      ? `<div class="tw-banner tw-summer mt-8"><strong>☀️ Letní přestupové okno</strong><div class="text-xs" style="opacity:0.9;">Přestupy, hostování i prodeje jsou v tomto měsíci otevřeny.</div></div>`
      : month.window === 'winter'
        ? `<div class="tw-banner tw-winter mt-8"><strong>❄️ Zimní přestupové okno</strong><div class="text-xs" style="opacity:0.9;">Přestupy, hostování i prodeje jsou otevřeny (Prosinec–Leden).</div></div>`
        : `<div class="tw-banner tw-closed mt-8"><strong>🔒 Mimo přestupové okno</strong><div class="text-xs" style="opacity:0.9;">Klubové přestupy zavřeny (lze podepisovat volné hráče a mládež).</div></div>`;

    const rows = monthFixtures.map(fx => {
      const m = fx.match;
      const isHome = m ? m.homeId === uc.id : true;
      const opp = m ? getClub(isHome ? m.awayId : m.homeId) : null;

      let badge = '<span class="text-xs muted">Plán</span>';
      if (m?.played) {
        const gf = isHome ? m.homeGoals : m.awayGoals;
        const ga = isHome ? m.awayGoals : m.homeGoals;
        const col = gf > ga ? 'var(--accent-bright)' : gf === ga ? 'var(--gold)' : 'var(--red)';
        const penTxt = m.pens ? ` <span class="text-xs muted">(${m.pens.home}:${m.pens.away}p)</span>` : '';
        badge = `<strong style="color:${col};">${m.homeGoals}:${m.awayGoals}</strong>${penTxt}`;
      } else if (fx.isNext) {
        badge = `<span class="chip active" style="padding:2px 7px;">DALŠÍ</span>`;
      } else if (fx.roundIdx > w.round) {
        badge = `<button class="btn btn-secondary btn-sm" data-cal-sim="${fx.roundIdx}" style="padding:3px 7px;font-size:10px;">⏩ Sim sem</button>`;
      }

      const compColor = fx.kind === 'euro' ? 'var(--gold)' : fx.kind === 'cup' ? 'var(--blue)' : 'var(--muted)';
      const borderCol = fx.isNext ? 'var(--accent)' : fx.kind === 'euro' ? 'rgba(250,204,21,0.35)' : fx.kind === 'cup' ? 'rgba(56,189,248,0.35)' : 'var(--border)';
      const bgCol = fx.isNext ? 'rgba(16,185,129,0.12)' : fx.kind === 'euro' ? 'rgba(250,204,21,0.06)' : fx.kind === 'cup' ? 'rgba(56,189,248,0.06)' : 'var(--bg-elev)';

      return `
        <div class="row-between" style="padding:7px 9px;background:${bgCol};border-radius:8px;border:1px solid ${borderCol};font-size:12px;">
          <div class="row" style="gap:7px;min-width:0;flex:1;">
            <span class="muted text-xs" style="min-width:52px;">${fx.day}. ${fx.monthShort}</span>
            ${opp ? renderCrest(opp, 20) : `<span style="font-size:16px;width:20px;text-align:center;">${fx.icon}</span>`}
            <div style="min-width:0;">
              <div class="fw-bold" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                ${opp ? `${isHome ? 'D' : 'V'} · ${escapeHtml(opp.name)}` : 'Čeká na los soupeře'}
              </div>
              <div class="text-xs" style="color:${compColor};">
                ${fx.icon} ${escapeHtml(fx.compName)} · ${escapeHtml(fx.subLabel)}
              </div>
            </div>
          </div>
          <div>${badge}</div>
        </div>
      `;
    }).join('');

    openModal(`
      <div class="row-between">
        <div class="fw-bold">📅 Kalendář ${w.season}/${String(w.season + 1).slice(-2)}</div>
        <button class="btn btn-secondary btn-sm" id="cal-close">✕</button>
      </div>

      <div class="cal-nav mt-8">
        <button class="btn btn-secondary btn-sm" id="cal-prev-m" ${selectedMonthIdx === 0 ? 'disabled' : ''}>◀</button>
        <div style="text-align:center;">
          <div class="fw-bold" style="font-size:15px;">${month.name} ${year}</div>
          <div class="text-xs muted">${selectedMonthIdx === currentMonthIdx ? 'Aktuální měsíc' : `<button class="cal-jump-cur" id="cal-jump-cur">Zpět na aktuální (${SEASON_MONTHS[currentMonthIdx].short})</button>`}</div>
        </div>
        <button class="btn btn-secondary btn-sm" id="cal-next-m" ${selectedMonthIdx === SEASON_MONTHS.length - 1 ? 'disabled' : ''}>▶</button>
      </div>

      <div class="cal-month-strip mt-8">
        ${SEASON_MONTHS.map(m => {
          const isSel = m.idx === selectedMonthIdx;
          const isCur = m.idx === currentMonthIdx;
          const wIcon = m.window === 'summer' ? '☀️' : m.window === 'winter' ? '❄️' : '';
          return `<button class="cal-m-btn ${isSel ? 'active' : ''} ${isCur ? 'current' : ''} ${m.window ? `tw-${m.window}` : ''}" data-cal-month="${m.idx}">${wIcon}${m.short}</button>`;
        }).join('')}
      </div>

      ${windowBanner}

      <div class="cal-grid-wrap mt-8">
        <div class="cal-weekdays">
          <span>Po</span><span>Út</span><span>St</span><span>Čt</span><span>Pá</span><span>So</span><span>Ne</span>
        </div>
        <div class="cal-grid">
          ${gridCells.join('')}
        </div>
        <div class="text-xs muted" style="text-align:center;margin-top:6px;">⚽ Liga · 🏅 Domácí pohár · 🌟 Evropské poháry (LM / EL / EKL)</div>
      </div>

      <div class="text-xs muted mt-8">Zápasy v měsíci ${month.name} (${monthFixtures.length}):</div>
      <div class="col mt-8" style="max-height:28dvh;overflow-y:auto;">
        ${rows || '<div class="muted text-xs" style="text-align:center;padding:10px;">V tomto měsíci nejsou naplánovány žádné zápasy.</div>'}
      </div>
    `, (root) => {
      root.querySelector('#cal-close')?.addEventListener('click', closeModal);
      root.querySelector('#cal-prev-m')?.addEventListener('click', () => {
        if (selectedMonthIdx > 0) { selectedMonthIdx--; renderCalendar(); }
      });
      root.querySelector('#cal-next-m')?.addEventListener('click', () => {
        if (selectedMonthIdx < SEASON_MONTHS.length - 1) { selectedMonthIdx++; renderCalendar(); }
      });
      root.querySelector('#cal-jump-cur')?.addEventListener('click', () => {
        selectedMonthIdx = currentMonthIdx;
        renderCalendar();
      });
      root.querySelectorAll('[data-cal-month]').forEach(btn => {
        btn.addEventListener('click', () => {
          selectedMonthIdx = Number(btn.dataset.calMonth);
          renderCalendar();
        });
      });
      root.querySelectorAll('[data-cal-sim]').forEach(btn => {
        btn.addEventListener('click', () => {
          const targetRound = Number(btn.dataset.calSim);
          closeModal();
          let safety = 0;
          while (state.world.round < targetRound && safety < 50) {
            const nm = getNextUserMatch(state.world);
            if (!nm) break;
            const res = simulateMatchInstant(state.world, nm.homeClub, nm.awayClub, { mustHaveWinner: nm.mustHaveWinner });
            commitMatchResult(nm, res.homeGoals, res.awayGoals, res.pens, res);
            safety++;
          }
          showToast(`📅 Odsimulováno do ${state.world.round + 1}. kola!`);
          render();
        });
      });
    });
  };

  renderCalendar();
}

function openEndSeasonModal(summary) {
  openModal(`
    <div style="text-align:center;">
      <div style="font-size:36px;">${summary.userChampion ? '🏆' : summary.userPromoted ? '🚀' : summary.userRelegated ? '⬇️' : '⚽'}</div>
      <h2 style="margin:6px 0 4px;">Souhrn sezóny ${summary.season}/${String(summary.season + 1).slice(-2)}</h2>
      <div class="muted text-sm">${escapeHtml(summary.userLeagueName)} · <strong>${summary.userPosition}. místo</strong></div>
      ${summary.userChampion ? '<div class="fw-bold mt-8" style="color:var(--gold);">🎉 MISTR LIGY!</div>' : ''}
      ${summary.userPromoted ? '<div class="fw-bold mt-8" style="color:var(--accent-bright);">🎉 POSTUP DO 1. LIGY!</div>' : ''}
      ${summary.userRelegated ? '<div class="fw-bold mt-8" style="color:var(--red);">Sestup do 2. ligy – čas na návrat!</div>' : ''}
    </div>

    <div class="card mt-12" style="background:var(--bg-elev);">
      <div class="row-between"><span>Odměna za umístění:</span><strong style="color:var(--accent-bright);">+${formatMoney(summary.prizeMoney)}</strong></div>
    </div>

    ${summary.topGrowers.length > 0 ? `
      <div class="card mt-12" style="background:var(--bg-elev);">
        <div class="section-title"><span>📈 Největší růst hráčů</span></div>
        ${summary.topGrowers.map(g => `
          <div class="row-between text-xs" style="padding:3px 0;">
            <span>${escapeHtml(g.name)} (${POS_LABELS_CZ[g.pos] || g.pos})</span>
            <strong style="color:var(--accent-bright);">${g.oldOvr} → ${g.newOvr} (+${g.delta})</strong>
          </div>
        `).join('')}
      </div>
    ` : ''}

    <button class="btn btn-primary btn-block mt-12" id="eos-close">🚀 Začít novou sezónu ${summary.season + 1}/${String(summary.season + 2).slice(-2)}</button>
  `, (root) => {
    root.querySelector('#eos-close')?.addEventListener('click', () => {
      closeModal();
      render();
    });
  });
}

// ============================================================
// MATCH EXECUTION HELPERS
// ============================================================
function openSackedModal() {
  const w = state.world;
  const oldClub = getUserClub();
  const offers = (w.sackedOffers || []).map(id => getClub(id)).filter(Boolean);

  openModal(`
    <div style="text-align:center;">
      <div style="font-size:38px;">❌</div>
      <h2 style="margin:6px 0 4px;color:var(--red);">Byl jsi vyhozen z klubu!</h2>
      <p class="muted text-sm" style="margin:0 0 12px;">
        Vedení klubu <strong>${escapeHtml(oldClub?.name || '')}</strong> ztratilo trpělivost (důvěra ${w.managerRating}%) a odvolalo tě z funkce trenéra.
      </p>
    </div>

    <div class="section-title mt-12"><span>📩 Nové pracovní nabídky</span></div>
    <div class="col">
      ${offers.map(c => `
        <div class="player-row" data-accept-job="${c.id}">
          ${renderCrest(c, 34)}
          <div class="player-info">
            <div class="player-name">${escapeHtml(c.name)}</div>
            <div class="player-meta"><span>${c.tier}. liga</span><span>· OVR ${c.baseOvr}</span><span>· ${formatMoney(c.budget)}</span></div>
          </div>
          <button class="btn btn-primary btn-sm" data-accept-job="${c.id}">Přijmout</button>
        </div>
      `).join('')}
    </div>
  `, (root) => {
    root.querySelectorAll('[data-accept-job]').forEach(el => {
      el.addEventListener('click', () => {
        acceptNewManagerJob(state.world, el.dataset.acceptJob);
        const uc = getUserClub();
        state.compCountry = uc.country;
        state.compTier = uc.tier;
        persist();
        closeModal();
        showToast(`🤝 Nové angažmá v klubu ${uc.name}!`);
        render();
      });
    });
  });
}

function commitMatchResult(nextMatch, homeGoals, awayGoals, pens = null, reportData = null) {
  const w = state.world;
  nextMatch.match.homeGoals = homeGoals;
  nextMatch.match.awayGoals = awayGoals;
  nextMatch.match.pens = pens;
  nextMatch.match.played = true;

  const isHome = nextMatch.homeClub.id === w.userClubId;
  const userGF = isHome ? homeGoals : awayGoals;
  const userGA = isHome ? awayGoals : homeGoals;
  evaluateManagerAfterMatch(w, userGF, userGA);
  awardMatchRevenue(w, nextMatch, userGF, userGA);

  if (reportData) {
    if (!w.matchReports) w.matchReports = [];
    w.matchReports.unshift({
      compLabel: nextMatch.compLabel,
      homeId: nextMatch.homeClub.id,
      awayId: nextMatch.awayClub.id,
      homeGoals,
      awayGoals,
      pens,
      homeFormation: reportData.homeFormation || nextMatch.homeClub.formation || '4-3-3',
      awayFormation: reportData.awayFormation || nextMatch.awayClub.formation || '4-3-3',
      homeRatings: reportData.homeRatings || [],
      awayRatings: reportData.awayRatings || [],
      events: reportData.events || [],
      stats: reportData.stats || null
    });
    if (w.matchReports.length > 10) w.matchReports.pop();
  }

  if (nextMatch.kind === 'cup') {
    completeDomesticCupStage(w, nextMatch.cupSpec);
  } else if (nextMatch.kind === 'euro') {
    completeEuroStage(w, nextMatch.euroSpec);
  } else {
    completeLeagueRound(w, tickScoutsAndOffers);
  }
  persist();
  if (w.sacked) {
    setTimeout(() => openSackedModal(), 150);
  }
}

function runQuickSim() {
  const nextMatch = getNextUserMatch(state.world);
  if (!nextMatch) return;
  const res = simulateMatchInstant(state.world, nextMatch.homeClub, nextMatch.awayClub, {
    mustHaveWinner: nextMatch.mustHaveWinner,
    aggOffset: nextMatch.aggOffset || null
  });
  commitMatchResult(nextMatch, res.homeGoals, res.awayGoals, res.pens, res);
  const penStr = res.pens ? ` (${res.pens.home}:${res.pens.away} pen.)` : '';
  const aggStr = nextMatch.aggOffset
    ? ` · celkem ${res.homeGoals + nextMatch.aggOffset.home}:${res.awayGoals + nextMatch.aggOffset.away}`
    : '';
  showToast(`⚽ ${nextMatch.homeClub.short} ${res.homeGoals}:${res.awayGoals} ${nextMatch.awayClub.short}${aggStr}${penStr}`);
  render();
}

function runSimMultiple(count = 4) {
  let played = 0;
  for (let i = 0; i < count; i++) {
    const nextMatch = getNextUserMatch(state.world);
    if (!nextMatch) break;
    const res = simulateMatchInstant(state.world, nextMatch.homeClub, nextMatch.awayClub, {
      mustHaveWinner: nextMatch.mustHaveWinner,
      aggOffset: nextMatch.aggOffset || null
    });
    commitMatchResult(nextMatch, res.homeGoals, res.awayGoals, res.pens, res);
    played++;
  }
  showToast(`⏩ Odsimulováno ${played} zápasů.`);
  render();
}

function startLiveMatch() {
  const nextMatch = getNextUserMatch(state.world);
  if (!nextMatch) return;
  state.liveMatchRef = nextMatch;
  state.live = createLiveMatch(state.world, nextMatch.homeClub, nextMatch.awayClub, nextMatch.compLabel, nextMatch.mustHaveWinner, nextMatch.aggOffset || null);
  state.livePaused = false;
  state.liveSpeed = 2;
  render();
  scheduleLiveTick();
}

function scheduleLiveTick() {
  clearInterval(state.liveTimer);
  const ms = state.liveSpeed === 4 ? 110 : state.liveSpeed === 2 ? 230 : 450;
  state.liveTimer = setInterval(() => {
    if (!state.live || state.livePaused || state.live.finished) return;
    stepLiveMatchMinute(state.live);
    if (state.live.needsInjurySub) {
      const injuredName = state.live.needsInjurySub;
      state.live.needsInjurySub = null;
      state.livePaused = true;
      showToast(`🚑 Zranění! ${injuredName} se zranil – vystřídej ho!`);
    }
    if (state.live.finished) {
      clearInterval(state.liveTimer);
    }
    render();
  }, ms);
}

// ============================================================
// EVENT BINDING
// ============================================================
function bindSetupEvents() {
  document.querySelectorAll('[data-load-save]').forEach(el => {
    el.addEventListener('click', (e) => {
      if (e.target.closest('[data-del-save]')) return;
      const loaded = loadWorld(el.dataset.loadSave);
      if (loaded) {
        state.world = loaded;
        state.compCountry = getUserClub()?.country || 'CZ';
        state.compTier = getUserClub()?.tier || 1;
        state.tab = 'home';
        render();
      }
    });
  });

  document.querySelectorAll('[data-del-save]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      deleteSave(el.dataset.delSave);
      render();
    });
  });

  document.querySelectorAll('[data-setup-mode]').forEach(el => {
    el.addEventListener('click', () => { state.setup.mode = el.dataset.setupMode; render(); });
  });
  document.querySelectorAll('[data-setup-country]').forEach(el => {
    el.addEventListener('click', () => { state.setup.country = el.dataset.setupCountry; render(); });
  });
  document.querySelectorAll('[data-setup-tier]').forEach(el => {
    el.addEventListener('click', () => { state.setup.tier = Number(el.dataset.setupTier); render(); });
  });
  document.querySelectorAll('[data-setup-club]').forEach(el => {
    el.addEventListener('click', () => { state.setup.clubId = el.dataset.setupClub; render(); });
  });

  document.getElementById('setup-manager')?.addEventListener('input', (e) => { state.setup.managerName = e.target.value; });
  document.getElementById('rtg-name')?.addEventListener('input', (e) => { state.setup.rtgName = e.target.value; });
  document.getElementById('rtg-short')?.addEventListener('input', (e) => { state.setup.rtgShort = e.target.value.toUpperCase(); });
  document.getElementById('rtg-c1')?.addEventListener('input', (e) => { state.setup.rtgPrimary = e.target.value; render(); });
  document.getElementById('rtg-c2')?.addEventListener('input', (e) => { state.setup.rtgSecondary = e.target.value; render(); });

  document.getElementById('btn-start-career')?.addEventListener('click', () => {
    const s = state.setup;
    state.world = createCareerWorld({
      managerName: s.managerName.trim() || 'Trenér',
      mode: s.mode,
      selectedClubId: s.clubId,
      rtgConfig: s.mode === 'rtg' ? {
        countryCode: s.country,
        name: s.rtgName.trim() || 'FC Nová Hvězda',
        short: s.rtgShort.trim() || 'NOV',
        primary: s.rtgPrimary,
        secondary: s.rtgSecondary
      } : null
    });
    const uc = getUserClub();
    state.compCountry = uc.country;
    state.compTier = uc.tier;
    state.tab = 'home';
    persist();
    window.scrollTo(0, 0);
    showToast(`⚽ Kariéra s ${uc.name} začala!`);
    render();
  });
}

function bindAppEvents() {
  // Bottom nav & nav links
  document.querySelectorAll('[data-nav]').forEach(el => {
    el.addEventListener('click', () => {
      state.tab = el.dataset.nav;
      state.swapSelectedId = null;
      window.scrollTo(0, 0);
      render();
    });
  });

  // Home actions
  document.getElementById('btn-live-match')?.addEventListener('click', startLiveMatch);
  document.getElementById('btn-quick-sim')?.addEventListener('click', runQuickSim);
  document.getElementById('btn-sim-multi')?.addEventListener('click', () => runSimMultiple(4));
  document.getElementById('btn-open-calendar')?.addEventListener('click', openCalendarModal);
  document.getElementById('btn-goto-offers')?.addEventListener('click', () => {
    state.tab = 'transfers';
    state.transferSub = 'offers';
    render();
  });
  document.getElementById('btn-end-season')?.addEventListener('click', () => {
    const summary = processEndOfSeason(state.world);
    const uc = getUserClub();
    state.compCountry = uc.country;
    state.compTier = uc.tier;
    persist();
    render();
    openEndSeasonModal(summary);
  });

  // Squad actions
  document.querySelectorAll('[data-sq-sub]').forEach(el => {
    el.addEventListener('click', () => { state.squadSub = el.dataset.sqSub; state.swapSelectedId = null; render(); });
  });
  document.querySelectorAll('[data-dev-plan]').forEach(sel => {
    sel.addEventListener('change', (e) => {
      const p = state.world.players.find(x => x.id === sel.dataset.devPlan);
      if (p) {
        p.devPlan = e.target.value;
        persist();
        showToast(`📈 Plán rozvoje pro ${p.name}: ${DEV_PLANS[p.devPlan]?.label}`);
      }
    });
  });
  document.querySelectorAll('[data-edit-num]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const p = state.world.players.find(x => x.id === btn.dataset.editNum);
      if (!p) return;
      const val = prompt(`Zadej nové číslo dresu (1–99) pro ${p.name}:`, String(p.number || 10));
      const num = parseInt(val, 10);
      if (!isNaN(num) && num >= 1 && num <= 99) {
        p.number = num;
        persist();
        render();
      }
    });
  });
  document.querySelectorAll('[data-team-role]').forEach(sel => {
    sel.addEventListener('change', (e) => {
      const uc = getUserClub();
      if (!uc.roles) uc.roles = {};
      uc.roles[sel.dataset.teamRole] = e.target.value;
      persist();
      showToast('👑 Role v týmu uložena!');
    });
  });
  document.getElementById('btn-autopick')?.addEventListener('click', () => {
    autoPickLineup(getUserClub(), state.world.players);
    state.swapSelectedId = null;
    persist();
    showToast('✨ Nejlepší jedenáctka sestavena.');
    render();
  });
  document.getElementById('sel-formation')?.addEventListener('change', (e) => {
    const uc = getUserClub();
    uc.formation = e.target.value;
    autoPickLineup(uc, state.world.players);
    persist();
    render();
  });
  document.getElementById('sel-mentality')?.addEventListener('change', (e) => {
    getUserClub().mentality = e.target.value;
    persist();
    showToast(`Taktika změněna: ${MENTALITIES[e.target.value].label}`);
  });

  document.querySelectorAll('[data-swap-player]').forEach(el => {
    el.addEventListener('click', (e) => {
      if (e.target.closest('[data-player-detail]')) return;
      const pid = el.dataset.swapPlayer;
      if (!state.swapSelectedId) {
        state.swapSelectedId = pid;
        render();
      } else if (state.swapSelectedId === pid) {
        state.swapSelectedId = null;
        openPlayerDetailModal(pid);
      } else {
        const uc = getUserClub();
        const i1 = uc.lineup.indexOf(state.swapSelectedId);
        const i2 = uc.lineup.indexOf(pid);
        if (i1 !== -1 && i2 !== -1) {
          [uc.lineup[i1], uc.lineup[i2]] = [uc.lineup[i2], uc.lineup[i1]];
        } else if (i1 !== -1 && i2 === -1) {
          uc.lineup[i1] = pid;
        } else if (i1 === -1 && i2 !== -1) {
          uc.lineup[i2] = state.swapSelectedId;
        }
        state.swapSelectedId = null;
        persist();
        render();
      }
    });
  });

  document.querySelectorAll('[data-player-detail]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      openPlayerDetailModal(el.dataset.playerDetail);
    });
  });

  // Transfers & Scouting
  document.querySelectorAll('[data-tr-sub]').forEach(el => {
    el.addEventListener('click', () => { state.transferSub = el.dataset.trSub; render(); });
  });
  document.querySelectorAll('[data-tr-preset]').forEach(el => {
    el.addEventListener('click', () => { state.filters.preset = el.dataset.trPreset; render(); });
  });
  const qInput = document.getElementById('tr-query');
  if (qInput) {
    qInput.addEventListener('input', (e) => {
      state.filters.query = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const again = document.getElementById('tr-query');
      if (again) { again.focus(); again.setSelectionRange(pos, pos); }
    });
  }
  document.getElementById('tr-pos')?.addEventListener('change', (e) => { state.filters.pos = e.target.value; render(); });
  document.getElementById('tr-league')?.addEventListener('change', (e) => { state.filters.leagueId = e.target.value; render(); });
  document.getElementById('tr-min-ovr')?.addEventListener('change', (e) => { state.filters.minOvr = Number(e.target.value); render(); });
  document.getElementById('tr-max-age')?.addEventListener('change', (e) => { state.filters.maxAge = Number(e.target.value); render(); });
  document.getElementById('tr-sort')?.addEventListener('change', (e) => { state.filters.sortBy = e.target.value; render(); });

  document.querySelectorAll('[data-negotiate]').forEach(el => {
    el.addEventListener('click', () => openNegotiationModal(el.dataset.negotiate));
  });
  document.querySelectorAll('[data-open-scout]').forEach(el => {
    el.addEventListener('click', () => openScoutAssignModal(el.dataset.openScout));
  });
  document.querySelectorAll('[data-promote-youth]').forEach(el => {
    el.addEventListener('click', () => {
      const p = promoteYouthPlayer(state.world, el.dataset.promoteYouth);
      if (p) {
        persist();
        showToast(`🌟 ${p.name} povýšen do A-týmu!`);
        render();
      }
    });
  });
  document.querySelectorAll('[data-offer-accept]').forEach(el => {
    el.addEventListener('click', () => {
      const ok = respondIncomingOffer(state.world, el.dataset.offerAccept, true);
      persist();
      showToast(ok ? '💸 Přestup schválen, peníze připsány!' : '⚠️ Nelze prodat (minimálně 13 hráčů v kádru).');
      render();
    });
  });
  document.querySelectorAll('[data-offer-negotiate]').forEach(el => {
    el.addEventListener('click', () => openOutgoingNegotiationModal(el.dataset.offerNegotiate));
  });
  document.querySelectorAll('[data-offer-reject]').forEach(el => {
    el.addEventListener('click', () => {
      respondIncomingOffer(state.world, el.dataset.offerReject, false);
      persist();
      showToast('Nabídka odmítnuta.');
      render();
    });
  });

  // Competitions
  document.querySelectorAll('[data-comp-sub]').forEach(el => {
    el.addEventListener('click', () => { state.compSub = el.dataset.compSub; render(); });
  });
  document.querySelectorAll('[data-comp-country]').forEach(el => {
    el.addEventListener('click', () => { state.compCountry = el.dataset.compCountry; render(); });
  });
  document.querySelectorAll('[data-comp-tier]').forEach(el => {
    el.addEventListener('click', () => { state.compTier = Number(el.dataset.compTier); render(); });
  });
  document.querySelectorAll('[data-comp-euro]').forEach(el => {
    el.addEventListener('click', () => { state.compEuro = el.dataset.compEuro; render(); });
  });

  // Club & Settings
  document.getElementById('btn-shift-to-wage')?.addEventListener('click', () => {
    const uc = getUserClub();
    if (uc.budget < 520000) return;
    uc.budget -= 520000;
    uc.wageBudget += 10000;
    persist();
    showToast('💰 +10 tis. €/týd přesunuto do platového rozpočtu.');
    render();
  });
  document.getElementById('btn-shift-to-transfer')?.addEventListener('click', () => {
    const uc = getUserClub();
    const ws = getClubWageSummary(state.world, uc);
    if (ws.freeWages < 10000) return;
    uc.wageBudget -= 10000;
    uc.budget += 520000;
    persist();
    showToast('💰 +520 tis. € přesunuto do přestupového rozpočtu.');
    render();
  });
  document.getElementById('btn-manual-save')?.addEventListener('click', () => {
    persist();
    showToast('💾 Kariéra úspěšně uložena!');
  });
  document.getElementById('btn-install-pwa')?.addEventListener('click', async () => {
    if (!state.deferredInstallPrompt) return;
    state.deferredInstallPrompt.prompt();
    await state.deferredInstallPrompt.userChoice;
    state.deferredInstallPrompt = null;
    render();
  });
  document.getElementById('btn-back-menu')?.addEventListener('click', () => {
    persist();
    state.world = null;
    render();
  });

  // Live Match controls
  document.getElementById('live-toggle-pause')?.addEventListener('click', () => {
    state.livePaused = !state.livePaused;
    render();
  });
  document.querySelectorAll('[data-live-speed]').forEach(el => {
    el.addEventListener('click', () => {
      state.liveSpeed = Number(el.dataset.liveSpeed);
      scheduleLiveTick();
      render();
    });
  });
  document.getElementById('live-skip')?.addEventListener('click', () => {
    clearInterval(state.liveTimer);
    while (state.live && !state.live.finished) {
      stepLiveMatchMinute(state.live);
    }
    render();
  });
  document.querySelectorAll('[data-live-mentality]').forEach(el => {
    el.addEventListener('click', () => {
      if (!state.live) return;
      if (state.live.userSide === 'home') state.live.homeMentality = el.dataset.liveMentality;
      else state.live.awayMentality = el.dataset.liveMentality;
      render();
    });
  });
  document.getElementById('live-open-subs')?.addEventListener('click', () => {
    state.livePaused = true;
    render();
    openLiveSubModal();
  });
  document.getElementById('live-open-rating')?.addEventListener('click', () => {
    const live = state.live;
    if (!live) return;
    const possTotal = live.stats.possTicksHome + live.stats.possTicksAway;
    const possHome = Math.round((live.stats.possTicksHome / possTotal) * 100);
    openLivesportModal({
      compLabel: live.compLabel,
      homeId: live.homeClub.id,
      awayId: live.awayClub.id,
      homeGoals: live.homeGoals,
      awayGoals: live.awayGoals,
      homeFormation: live.homeClub.formation || '4-3-3',
      awayFormation: live.awayClub.formation || '4-3-3',
      homeRatings: live.homeRatings,
      awayRatings: live.awayRatings,
      events: live.events,
      stats: {
        possHome,
        possAway: 100 - possHome,
        shotsHome: live.stats.shotsHome,
        shotsAway: live.stats.shotsAway,
        xgHome: live.stats.xgHome,
        xgAway: live.stats.xgAway
      }
    });
  });
  document.getElementById('live-finish-btn')?.addEventListener('click', () => {
    clearInterval(state.liveTimer);
    const live = state.live;
    const ref = state.liveMatchRef;
    const possTotal = live.stats.possTicksHome + live.stats.possTicksAway;
    const possHome = Math.round((live.stats.possTicksHome / possTotal) * 100);
    const reportData = {
      homeFormation: live.homeClub.formation || '4-3-3',
      awayFormation: live.awayClub.formation || '4-3-3',
      homeRatings: live.homeRatings,
      awayRatings: live.awayRatings,
      events: live.events,
      stats: {
        possHome,
        possAway: 100 - possHome,
        shotsHome: live.stats.shotsHome,
        shotsAway: live.stats.shotsAway,
        xgHome: live.stats.xgHome,
        xgAway: live.stats.xgAway
      }
    };
    state.live = null;
    state.liveMatchRef = null;
    commitMatchResult(ref, live.homeGoals, live.awayGoals, live.pens, reportData);
    render();
  });
}

// Boot
render();
