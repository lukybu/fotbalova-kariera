import { COUNTRIES } from '../data/leagues.js';
import { randomName } from '../data/names.js';
import {
  nextId,
  createPlayer,
  calcPlayerValue,
  calcPlayerWage,
  autoPickLineup,
  generateLeagueSchedule,
  generateEuropeanCups,
  generateDomesticCups,
  generateNationsLeague,
  createRtgLowerLeague,
  EURO_SCHEDULE_MAP,
  DOMESTIC_CUP_MAP,
  NATIONS_LEAGUE_MAP,
  SEASON_MONTHS,
  getMonthIndexForRound,
  getRoundDateInfo,
  getInjuryReturnDate
} from './world.js';
import { simulateMatchInstant } from './match.js';

export { SEASON_MONTHS, getMonthIndexForRound, getRoundDateInfo, getInjuryReturnDate };

export function getTransferWindowStatus(world, overrideRound = null) {
  const userClub = world.clubs.find(c => c.id === world.userClubId);
  const userLeague = userClub ? world.leagues[userClub.leagueId] : null;
  const totalRounds = userLeague?.rounds?.length || 30;
  const round = overrideRound !== null ? overrideRound : world.round;

  if (round >= totalRounds) {
    return {
      isOpen: true,
      type: 'summer',
      label: '☀️ Letní přestupové okno',
      shortLabel: '☀️ Letní okno',
      monthName: 'Červen',
      monthIdx: 9,
      roundsLeft: null,
      detail: 'Posezónní letní přestupové okno je otevřeno.'
    };
  }

  const info = getRoundDateInfo(round, world.season, totalRounds);
  if (info.window === 'summer' || info.window === 'winter') {
    let lastWindowRound = round;
    for (let r = round; r < totalRounds; r++) {
      const mIdx = getMonthIndexForRound(r, totalRounds);
      if (SEASON_MONTHS[mIdx].window === info.window) {
        lastWindowRound = r;
      } else {
        break;
      }
    }
    const roundsLeft = lastWindowRound - round + 1;
    const isSummer = info.window === 'summer';
    return {
      isOpen: true,
      type: info.window,
      label: isSummer ? '☀️ Letní přestupové okno' : '❄️ Zimní přestupové okno',
      shortLabel: isSummer ? '☀️ Letní okno' : '❄️ Zimní okno',
      monthName: info.monthName,
      monthIdx: info.monthIdx,
      roundsLeft,
      detail: isSummer
        ? `Otevřeno v srpnu (zbývá ${roundsLeft} ${roundsLeft === 1 ? 'kolo' : roundsLeft <= 4 ? 'kola' : 'kol'}).`
        : `Otevřeno v prosinci a lednu (zbývá ${roundsLeft} ${roundsLeft === 1 ? 'kolo' : roundsLeft <= 4 ? 'kola' : 'kol'}).`
    };
  }

  // Closed window: find next opening round
  let nextOpenRound = totalRounds;
  let nextType = 'summer';
  for (let r = round + 1; r < totalRounds; r++) {
    const wType = SEASON_MONTHS[getMonthIndexForRound(r, totalRounds)].window;
    if (wType) {
      nextOpenRound = r;
      nextType = wType;
      break;
    }
  }
  const roundsUntil = Math.max(1, nextOpenRound - round);
  const nextLabel = nextType === 'winter'
    ? '❄️ Zimní okno (Prosinec–Leden)'
    : '☀️ Letní okno (po sezóně / Srpen)';

  return {
    isOpen: false,
    type: null,
    label: '🔒 Přestupové okno zavřeno',
    shortLabel: '🔒 Zavřeno',
    monthName: info.monthName,
    monthIdx: info.monthIdx,
    roundsLeft: 0,
    roundsUntil,
    nextWindowLabel: nextLabel,
    detail: `Další: ${nextLabel} (za ${roundsUntil} ${roundsUntil === 1 ? 'kolo' : roundsUntil <= 4 ? 'kola' : 'kol'}). Volné hráče lze podepsat kdykoliv.`
  };
}

export function computeStandings(clubIds, rounds) {
  const map = {};
  for (const id of clubIds) {
    map[id] = { clubId: id, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: [] };
  }
  for (const round of rounds) {
    for (const m of round) {
      if (!m.played) continue;
      const h = map[m.homeId];
      const a = map[m.awayId];
      if (!h || !a) continue;
      h.p++; a.p++;
      h.gf += m.homeGoals; h.ga += m.awayGoals;
      a.gf += m.awayGoals; a.ga += m.homeGoals;
      if (m.homeGoals > m.awayGoals) {
        h.w++; h.pts += 3; h.form.push('W');
        a.l++; a.form.push('L');
      } else if (m.homeGoals < m.awayGoals) {
        a.w++; a.pts += 3; a.form.push('W');
        h.l++; h.form.push('L');
      } else {
        h.d++; h.pts += 1; h.form.push('D');
        a.d++; a.pts += 1; a.form.push('D');
      }
    }
  }
  const rows = Object.values(map);
  rows.forEach(r => {
    r.gd = r.gf - r.ga;
    r.form = r.form.slice(-5);
  });
  rows.sort((a, b) => b.pts - a.pts || b.gd - a.gd || b.gf - a.gf);
  return rows;
}

export function getNextUserMatch(world) {
  const userClub = world.clubs.find(c => c.id === world.userClubId);
  if (!userClub) return null;

  // 1. Check Domestic Cup match scheduled for this round
  const cupSpec = DOMESTIC_CUP_MAP[world.round];
  if (cupSpec && world.domesticCups && !(world.cupStageDone || {})[`${world.round}`]) {
    const cup = world.domesticCups[userClub.country];
    if (cup) {
      const list = cup.rounds[cupSpec.stage] || [];
      const m = list.find(x => !x.played && (x.homeId === userClub.id || x.awayId === userClub.id));
      if (m) {
        return {
          kind: 'cup',
          cupSpec,
          compLabel: `🏅 ${cup.name} – ${cupSpec.label}`,
          mustHaveWinner: true,
          match: m,
          homeClub: world.clubs.find(c => c.id === m.homeId),
          awayClub: world.clubs.find(c => c.id === m.awayId)
        };
      }
    }
  }

  // 2. Check European match scheduled for the current round
  const euroSpec = EURO_SCHEDULE_MAP[world.round];
  if (euroSpec && !world.euroStageDone[`${world.round}`]) {
    const euroMatch = findUserEuroMatch(world, euroSpec);
    if (euroMatch) return euroMatch;
  }

  // 3. Otherwise check current league round
  const league = world.leagues[userClub.leagueId];
  if (!league || world.round >= league.rounds.length) return null;
  const roundMatches = league.rounds[world.round];
  const m = roundMatches.find(x => x.homeId === userClub.id || x.awayId === userClub.id);
  if (!m || m.played) return null;

  return {
    kind: 'league',
    leagueId: league.id,
    compLabel: `${league.name} – ${world.round + 1}. kolo`,
    mustHaveWinner: false,
    match: m,
    homeClub: world.clubs.find(c => c.id === m.homeId),
    awayClub: world.clubs.find(c => c.id === m.awayId)
  };
}

export function completeDomesticCupStage(world, cupSpec) {
  if (!world.domesticCups) return;
  if (!world.cupStageDone) world.cupStageDone = {};
  const clubMap = new Map(world.clubs.map(c => [c.id, c]));

  for (const cup of Object.values(world.domesticCups)) {
    const list = cup.rounds[cupSpec.stage] || [];
    const winners = [];
    for (const m of list) {
      if (!m.played) {
        const res = simulateMatchInstant(world, clubMap.get(m.homeId), clubMap.get(m.awayId), { mustHaveWinner: true });
        m.homeGoals = res.homeGoals;
        m.awayGoals = res.awayGoals;
        m.pens = res.pens;
        m.played = true;
      }
      const homeWon = m.homeGoals > m.awayGoals || (m.pens && m.pens.home > m.pens.away);
      winners.push(homeWon ? m.homeId : m.awayId);
    }

    const pairUp = (ids) => {
      const out = [];
      for (let i = 0; i + 1 < ids.length; i += 2) {
        out.push({ id: nextId('dc'), homeId: ids[i], awayId: ids[i + 1], played: false, homeGoals: null, awayGoals: null, pens: null });
      }
      return out;
    };

    if (cupSpec.stage === 'r16') cup.rounds.qf = pairUp(winners);
    else if (cupSpec.stage === 'qf') cup.rounds.sf = pairUp(winners);
    else if (cupSpec.stage === 'sf') cup.rounds.final = pairUp(winners);
    else if (cupSpec.stage === 'final' && winners.length === 1) {
      cup.championId = winners[0];
      const champ = clubMap.get(winners[0]);
      if (winners[0] === world.userClubId) {
        world.trophies.push({ season: world.season, name: cup.name });
        champ.budget += champ.tier <= 2 ? 2_500_000 : 800_000;
        world.news.unshift({
          id: nextId('n'),
          round: world.round,
          title: `🏆 Vítěz poháru ${cup.name}!`,
          body: `${champ.name} vyhrál finále ${cup.name} a zvedá nad hlavu domácí trofej!`,
          type: 'trophy'
        });
      }
    }
  }
  world.cupStageDone[`${world.round}`] = true;
}

export function tickNationsLeague(world) {
  if (!world.nationsLeague) return;
  if (!world.nlStageDone) world.nlStageDone = {};
  const spec = NATIONS_LEAGUE_MAP[world.round];
  if (!spec || world.nlStageDone[`${world.round}`]) return;

  const nl = world.nationsLeague;
  const teamMap = new Map(nl.teams.map(t => [t.id, t]));
  const simNt = (hId, aId, mustWin = false) => {
    const h = teamMap.get(hId), a = teamMap.get(aId);
    const diff = ((h?.ovr || 80) - (a?.ovr || 80)) * 0.06;
    const gH = Math.max(0, Math.min(5, Math.round(1.3 + diff + (Math.random() * 2.2 - 1.1))));
    const gA = Math.max(0, Math.min(5, Math.round(1.1 - diff + (Math.random() * 2.2 - 1.1))));
    let pens = null;
    if (mustWin && gH === gA) {
      pens = Math.random() < 0.5 ? { home: 5, away: 4 } : { home: 4, away: 5 };
    }
    return { gH, gA, pens };
  };

  if (spec.stage === 'group') {
    for (const grp of nl.groups) {
      for (const m of (grp.rounds[spec.idx] || [])) {
        if (m.played) continue;
        const r = simNt(m.homeId, m.awayId);
        m.homeGoals = r.gH; m.awayGoals = r.gA; m.played = true;
      }
    }
    if (spec.idx === 5) {
      const winners = nl.groups.map(g => computeStandings(g.teamIds, g.rounds)[0].clubId);
      nl.knockout.sf = [
        { id: nextId('nl'), homeId: winners[0], awayId: winners[1], played: false, homeGoals: null, awayGoals: null, pens: null },
        { id: nextId('nl'), homeId: winners[2], awayId: winners[3], played: false, homeGoals: null, awayGoals: null, pens: null }
      ];
    }
  } else if (spec.stage === 'sf') {
    const winners = [];
    for (const m of nl.knockout.sf) {
      const r = simNt(m.homeId, m.awayId, true);
      m.homeGoals = r.gH; m.awayGoals = r.gA; m.pens = r.pens; m.played = true;
      const hWon = m.homeGoals > m.awayGoals || (m.pens && m.pens.home > m.pens.away);
      winners.push(hWon ? m.homeId : m.awayId);
    }
    if (winners.length === 2) {
      nl.knockout.final = [{ id: nextId('nl'), homeId: winners[0], awayId: winners[1], played: false, homeGoals: null, awayGoals: null, pens: null }];
    }
  } else if (spec.stage === 'final' && nl.knockout.final.length) {
    const m = nl.knockout.final[0];
    const r = simNt(m.homeId, m.awayId, true);
    m.homeGoals = r.gH; m.awayGoals = r.gA; m.pens = r.pens; m.played = true;
    const hWon = m.homeGoals > m.awayGoals || (m.pens && m.pens.home > m.pens.away);
    nl.championId = hWon ? m.homeId : m.awayId;
    const champ = teamMap.get(nl.championId);
    world.news.unshift({
      id: nextId('n'),
      round: world.round,
      title: `🌍 Liga národů: ${champ.flag} ${champ.name} vítězí!`,
      body: `Reprezentace ${champ.name} ovládla letošní ročník Ligy národů UEFA.`,
      type: 'trophy'
    });
  }
  world.nlStageDone[`${world.round}`] = true;
}

export function updateDynamicMarketValues(world) {
  for (const p of world.players) {
    if (p.clubId === 'YOUTH') continue;
    p.prevValue = p.value;
    const baseVal = calcPlayerValue(p.ovr, p.age, p.pot, p.pos);
    const apps = p.stats?.apps || 0;
    const avgR = apps > 0 ? p.stats.ratingSum / apps : 6.7;
    const contrib = Math.min(0.08, (p.stats?.goals || 0) * 0.005 + (p.stats?.assists || 0) * 0.003);

    // Gentle Transfermarkt-like rise & fall anchored to baseVal (typically ±5% to ±14%)
    let formMod = 1.0;
    if (apps >= 3) {
      if (avgR >= 7.5) formMod = 1.08 + contrib;
      else if (avgR >= 7.1) formMod = 1.03 + contrib * 0.6;
      else if (avgR <= 6.3) formMod = 0.88;
      else formMod = 0.96 + (Math.random() * 0.08);
    } else {
      formMod = p.age >= 32 ? 0.93 : (0.96 + Math.random() * 0.06);
    }

    const targetVal = Math.max(50_000, baseVal * formMod);
    const nextVal = Math.max(50_000, p.value + (targetVal - p.value) * 0.35);
    if (nextVal < 1_000_000) p.value = Math.round(nextVal / 25_000) * 25_000;
    else if (nextVal < 10_000_000) p.value = Math.round(nextVal / 100_000) * 100_000;
    else p.value = Math.round(nextVal / 500_000) * 500_000;
  }
}

function getDevPlanMultiplier(p) {
  const plan = p.devPlan || 'balanced';
  if (plan === 'balanced') return 1.0;
  const pos = p.pos || '';
  const match =
    (plan === 'finishing' && ['ST', 'CF', 'LW', 'RW', 'CAM'].includes(pos)) ||
    (plan === 'pace' && ['LW', 'RW', 'LB', 'RB', 'ST'].includes(pos)) ||
    (plan === 'playmaker' && ['CM', 'CAM', 'CDM', 'LW', 'RW'].includes(pos)) ||
    (plan === 'defense' && ['CB', 'LB', 'RB', 'CDM'].includes(pos)) ||
    (plan === 'gk' && pos === 'GK');
  return match ? 1.35 : 1.18;
}

export function updatePlayerDevelopment(world) {
  for (const p of world.players) {
    if (p.clubId === 'YOUTH') continue;
    if (p.seasonStartOvr == null) p.seasonStartOvr = p.ovr;
    if (p.growthXp == null) p.growthXp = 0;

    const apps = p.stats?.apps || 0;
    const recentApps = Math.max(0, apps - (p.lastDevApps || 0));
    p.lastDevApps = apps;
    const avgRating = apps > 0 ? (p.stats.ratingSum / apps) : 6.6;
    const isUserPlayer = p.clubId === world.userClubId;

    if (p.age <= 31) {
      const canBreakPot = p.age <= 27 && apps >= 10 && avgRating >= 7.45 && p.ovr < 96;
      if (p.ovr < p.pot || canBreakPot) {
        let base = 0;
        if (p.age <= 19) base = 24;
        else if (p.age <= 22) base = 18;
        else if (p.age <= 25) base = 11;
        else if (p.age <= 28) base = 5;
        else base = (avgRating >= 7.3 && recentApps >= 3) ? 3 : 0;

        if (p.ovr >= p.pot && canBreakPot) base = Math.min(base, 10);

        const playMult = recentApps >= 4 ? 1.25 : recentApps >= 2 ? 0.95 : recentApps === 1 ? 0.55 : (p.age <= 20 ? 0.25 : 0.1);
        const formMult = apps < 2 ? 0.9 : avgRating >= 7.6 ? 1.45 : avgRating >= 7.2 ? 1.22 : avgRating >= 6.8 ? 1.0 : avgRating >= 6.4 ? 0.72 : 0.4;
        const planMult = getDevPlanMultiplier(p);
        const moraleMult = (p.morale ?? 75) >= 82 ? 1.1 : (p.morale ?? 75) < 50 ? 0.7 : 1.0;
        const injuryMult = p.injury ? 0.35 : 1.0;
        const gapMult = (p.pot - p.ovr) >= 8 ? 1.15 : 1.0;

        const xpGain = base * playMult * formMult * planMult * moraleMult * injuryMult * gapMult;
        p.growthXp = Math.min(180, Math.max(0, p.growthXp) + xpGain);

        while (p.growthXp >= 100 && (p.ovr < p.pot || (canBreakPot && p.ovr < 96))) {
          p.growthXp -= 100;
          p.ovr = Math.min(96, p.ovr + 1);
          if (p.ovr > p.pot) p.pot = p.ovr;
          p.value = calcPlayerValue(p.ovr, p.age, p.pot, p.pos);
          p.wage = calcPlayerWage(p.ovr, p.age);
          if (isUserPlayer) {
            world.news.unshift({
              id: nextId('n'),
              round: world.round,
              title: `📈 Růst ratingu: ${p.name} (${p.ovr})`,
              body: `${p.name} se díky výkonům a tréninku zlepšil na OVR ${p.ovr} (průměrná známka ${avgRating.toFixed(2)}).`,
              type: 'info'
            });
          }
        }
        if (p.ovr >= p.pot && !canBreakPot) {
          p.growthXp = Math.min(p.growthXp, 99);
        }
      }
    } else {
      // Realistic gradual veteran decline (32+)
      let decline = p.age === 32 ? 8 : p.age === 33 ? 12 : p.age === 34 ? 17 : 24;
      if (avgRating >= 7.1 && recentApps >= 3) decline *= 0.6;
      else if (recentApps === 0) decline *= 1.35;
      if (p.injury) decline *= 1.3;

      p.growthXp = Math.max(-180, Math.min(0, p.growthXp) - decline);
      while (p.growthXp <= -100 && p.ovr > 48) {
        p.growthXp += 100;
        p.ovr = Math.max(48, p.ovr - 1);
        p.value = calcPlayerValue(p.ovr, p.age, p.pot, p.pos);
        p.wage = calcPlayerWage(p.ovr, p.age);
        if (isUserPlayer) {
          world.news.unshift({
            id: nextId('n'),
            round: world.round,
            title: `📉 Pokles ratingu: ${p.name} (${p.ovr})`,
            body: `Věk se podepisuje na formě hráče ${p.name} (${p.age} let), jeho rating klesl na OVR ${p.ovr}.`,
            type: 'info'
          });
        }
      }
    }
  }
}

export function awardMatchRevenue(world, nextMatch, userGF, userGA) {
  const userClub = world.clubs.find(c => c.id === world.userClubId);
  if (!userClub || !nextMatch) return 0;

  const isHome = nextMatch.homeClub.id === userClub.id;
  const won = userGF > userGA || (nextMatch.match?.pens && ((isHome && nextMatch.match.pens.home > nextMatch.match.pens.away) || (!isHome && nextMatch.match.pens.away > nextMatch.match.pens.home)));
  const drew = userGF === userGA && !won;

  let income = 0;

  // 1. Matchday ticket & stadium revenue on home matches
  if (isHome) {
    const baseGate = userClub.tier === 1
      ? Math.round((Math.max(60, userClub.baseOvr) - 55) * (userClub.country === 'CZ' ? 14_000 : 48_000))
      : userClub.tier === 2
        ? (userClub.country === 'CZ' ? 90_000 : 280_000)
        : 40_000;
    const compMult = nextMatch.kind === 'euro' ? 1.65 : nextMatch.kind === 'cup' ? 1.2 : 1.0;
    income += Math.round((baseGate * compMult) / 10_000) * 10_000;
  }

  // 2. Competition win/draw bonuses (UEFA & Domestic Cup)
  if (nextMatch.kind === 'euro') {
    if (nextMatch.cupKey === 'UCL') income += won ? 2_100_000 : drew ? 700_000 : 250_000;
    else if (nextMatch.cupKey === 'UEL') income += won ? 900_000 : drew ? 300_000 : 120_000;
    else income += won ? 450_000 : drew ? 150_000 : 60_000;
  } else if (nextMatch.kind === 'cup' && won) {
    income += userClub.tier === 1 ? (userClub.country === 'CZ' ? 250_000 : 850_000) : 150_000;
  } else if (nextMatch.kind === 'league' && won) {
    // TV & win bonus
    income += userClub.tier === 1 ? (userClub.country === 'CZ' ? 120_000 : 500_000) : 60_000;
  }

  if (income > 0) {
    userClub.budget += income;
  }
  return income;
}

export function evaluateManagerAfterMatch(world, goalsFor, goalsAgainst) {
  const diff = goalsFor - goalsAgainst;
  if (diff >= 2) world.managerRating = Math.min(99, world.managerRating + 3);
  else if (diff === 1) world.managerRating = Math.min(99, world.managerRating + 2);
  else if (diff === 0) world.managerRating = Math.max(10, world.managerRating - 1);
  else if (diff === -1) world.managerRating = Math.max(10, world.managerRating - 4);
  else world.managerRating = Math.max(10, world.managerRating - 6);

  if (world.managerRating <= 26 && world.managerRating > 15) {
    world.news.unshift({
      id: nextId('n'),
      round: world.round,
      title: '⚠️ Ultimátum vedení klubu!',
      body: `Důvěra vedení klesla na ${world.managerRating}%. Pokud se výsledky nezlepší, hrozí ti vyhazov!`,
      type: 'transfer'
    });
  }

  if (world.managerRating <= 15 && world.round >= 5 && !world.sacked) {
    world.sacked = true;
    const current = world.clubs.find(c => c.id === world.userClubId);
    const candidates = world.clubs
      .filter(c => c.id !== world.userClubId && c.tier <= 2 && c.baseOvr <= (current?.baseOvr || 72) + 2)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    world.sackedOffers = candidates.map(c => c.id);
  }
}

export function acceptNewManagerJob(world, newClubId) {
  const newClub = world.clubs.find(c => c.id === newClubId);
  if (!newClub) return false;
  world.userClubId = newClub.id;
  world.sacked = false;
  world.sackedOffers = [];
  world.managerRating = 70;
  world.objective = newClub.tier >= 2
    ? `Postoupit z ${newClub.tier}. ligy (TOP 2)`
    : 'Stabilizovat výsledky a vybojovat horní polovinu tabulky';
  world.news.unshift({
    id: nextId('n'),
    round: world.round,
    title: `🤝 Nové angažmá: ${newClub.name}!`,
    body: `Po odvolání ses dohodl s klubem ${newClub.name}. Nový start a nová výzva!`,
    type: 'info'
  });
  return true;
}

function findUserEuroMatch(world, euroSpec) {
  for (const cupKey of ['UCL', 'UEL', 'UECL']) {
    const cup = world.euroCups[cupKey];
    if (euroSpec.stage === 'group') {
      for (const grp of cup.groups) {
        const roundMatches = grp.rounds[euroSpec.idx] || [];
        const m = roundMatches.find(x => !x.played && (x.homeId === world.userClubId || x.awayId === world.userClubId));
        if (m) {
          return {
            kind: 'euro',
            cupKey,
            euroSpec,
            compLabel: `${cup.name} – ${grp.name} (${euroSpec.idx + 1}. kolo)`,
            mustHaveWinner: false,
            match: m,
            homeClub: world.clubs.find(c => c.id === m.homeId),
            awayClub: world.clubs.find(c => c.id === m.awayId)
          };
        }
      }
    } else {
      const list = cup.knockout[euroSpec.stage] || [];
      const legNum = euroSpec.leg || 1;
      const m = list.find(x => !x.played && (x.leg || 1) === legNum && (x.homeId === world.userClubId || x.awayId === world.userClubId));
      if (m) {
        let aggOffset = null;
        let labelExtra = '';
        if (euroSpec.stage !== 'final' && legNum === 2) {
          const leg1 = list.find(x => x.tieIdx === m.tieIdx && x.leg === 1);
          if (leg1 && leg1.played) {
            aggOffset = { home: leg1.awayGoals || 0, away: leg1.homeGoals || 0 };
            labelExtra = ` (1. záp. ${leg1.awayGoals}:${leg1.homeGoals})`;
          }
        }
        return {
          kind: 'euro',
          cupKey,
          euroSpec,
          compLabel: `${cup.name} – ${euroSpec.label}${labelExtra}`,
          mustHaveWinner: euroSpec.stage === 'final' || legNum === 2,
          aggOffset,
          match: m,
          homeClub: world.clubs.find(c => c.id === m.homeId),
          awayClub: world.clubs.find(c => c.id === m.awayId)
        };
      }
    }
  }
  return null;
}

// Simulate all other matches in the current Euro stage (after user plays or if user isn't in Euro)
export function completeEuroStage(world, euroSpec) {
  const clubMap = new Map(world.clubs.map(c => [c.id, c]));

  const makeTwoLegTies = (pairs) => {
    const out = [];
    pairs.forEach(([seedA, seedB], tieIdx) => {
      // 1st leg at seedB (runner-up), 2nd leg at seedA (group winner)
      out.push({ id: nextId('em'), tieIdx, leg: 1, homeId: seedB, awayId: seedA, played: false, homeGoals: null, awayGoals: null });
      out.push({ id: nextId('em'), tieIdx, leg: 2, homeId: seedA, awayId: seedB, played: false, homeGoals: null, awayGoals: null, pens: null });
    });
    return out;
  };

  for (const cupKey of ['UCL', 'UEL', 'UECL']) {
    const cup = world.euroCups[cupKey];
    if (euroSpec.stage === 'group') {
      for (const grp of cup.groups) {
        const matches = grp.rounds[euroSpec.idx] || [];
        for (const m of matches) {
          if (m.played) continue;
          const res = simulateMatchInstant(world, clubMap.get(m.homeId), clubMap.get(m.awayId));
          m.homeGoals = res.homeGoals;
          m.awayGoals = res.awayGoals;
          m.played = true;
        }
      }
      // After group matchday 6, build two-legged Quarter-Finals!
      if (euroSpec.idx === 5) {
        const winners = [];
        const runners = [];
        for (const grp of cup.groups) {
          const st = computeStandings(grp.teamIds, grp.rounds);
          winners.push(st[0].clubId);
          runners.push(st[1].clubId);
        }
        cup.knockout.qf = makeTwoLegTies([
          [winners[0], runners[1]],
          [winners[1], runners[0]],
          [winners[2], runners[3]],
          [winners[3], runners[2]]
        ]);
      }
    } else {
      const list = cup.knockout[euroSpec.stage] || [];
      const legNum = euroSpec.leg || 1;
      const isFinal = euroSpec.stage === 'final';
      const hasTwoLegs = list.some(m => m.leg === 2);
      const legMatches = hasTwoLegs ? list.filter(m => (m.leg || 1) === legNum) : list;
      const winners = [];

      for (const m of legMatches) {
        let aggOffset = null;
        if (!isFinal && hasTwoLegs && legNum === 2) {
          const leg1 = list.find(x => x.tieIdx === m.tieIdx && x.leg === 1);
          if (leg1 && leg1.played) {
            aggOffset = { home: leg1.awayGoals || 0, away: leg1.homeGoals || 0 };
          }
        }
        const deciding = isFinal || !hasTwoLegs || legNum === 2;
        if (!m.played) {
          const res = simulateMatchInstant(world, clubMap.get(m.homeId), clubMap.get(m.awayId), {
            mustHaveWinner: deciding,
            aggOffset
          });
          m.homeGoals = res.homeGoals;
          m.awayGoals = res.awayGoals;
          m.pens = res.pens;
          m.played = true;
        }
        if (deciding) {
          const aggHome = m.homeGoals + (aggOffset?.home || 0);
          const aggAway = m.awayGoals + (aggOffset?.away || 0);
          const homeWon = aggHome > aggAway || (m.pens && m.pens.home > m.pens.away);
          winners.push(homeWon ? m.homeId : m.awayId);
        }
      }

      if (euroSpec.stage === 'qf' && (!hasTwoLegs || legNum === 2) && winners.length === 4) {
        cup.knockout.sf = makeTwoLegTies([
          [winners[0], winners[2]],
          [winners[1], winners[3]]
        ]);
      } else if (euroSpec.stage === 'sf' && (!hasTwoLegs || legNum === 2) && winners.length === 2) {
        cup.knockout.final = [
          { id: nextId('em'), tieIdx: 0, leg: 1, homeId: winners[0], awayId: winners[1], played: false, homeGoals: null, awayGoals: null, pens: null }
        ];
      } else if (euroSpec.stage === 'final' && winners.length === 1) {
        cup.championId = winners[0];
        const champ = clubMap.get(winners[0]);
        world.news.unshift({
          id: nextId('n'),
          round: world.round,
          title: `🏆 ${champ.name} vyhrává ${cup.name}!`,
          body: `Ve finále ${cup.name} zvítězil klub ${champ.name} a zvedá nad hlavu evropskou trofej.`,
          type: 'trophy'
        });
        if (winners[0] === world.userClubId) {
          world.trophies.push({ season: world.season, name: cup.name });
          champ.budget += cupKey === 'UCL' ? 25_000_000 : cupKey === 'UEL' ? 12_000_000 : 6_000_000;
        }
      }
    }
  }

  world.euroStageDone[`${world.round}`] = true;
}

// Simulate all remaining league matches in current round and advance round + recover stamina + tick scouts
export function completeLeagueRound(world, onRoundTick = null) {
  const clubMap = new Map(world.clubs.map(c => [c.id, c]));

  // If current round had an unfinished Domestic Cup or Euro stage (e.g., user eliminated/not in Europe), simulate it
  const cupSpec = DOMESTIC_CUP_MAP[world.round];
  if (cupSpec && world.domesticCups && !(world.cupStageDone || {})[`${world.round}`]) {
    completeDomesticCupStage(world, cupSpec);
  }
  const euroSpec = EURO_SCHEDULE_MAP[world.round];
  if (euroSpec && !world.euroStageDone[`${world.round}`]) {
    completeEuroStage(world, euroSpec);
  }
  tickNationsLeague(world);

  for (const league of Object.values(world.leagues)) {
    const matches = league.rounds[world.round];
    if (!matches) continue;
    for (const m of matches) {
      if (m.played) continue;
      const res = simulateMatchInstant(world, clubMap.get(m.homeId), clubMap.get(m.awayId));
      m.homeGoals = res.homeGoals;
      m.awayGoals = res.awayGoals;
      m.played = true;
    }
  }

  // Dynamic market value & realistic player rating development every 5 rounds
  if (world.round > 0 && world.round % 5 === 0) {
    updateDynamicMarketValues(world);
    updatePlayerDevelopment(world);
  }

  // Recover stamina & tick down injuries between weeks
  for (const p of world.players) {
    if (p.injury) {
      p.injury.roundsLeft--;
      if (p.injury.roundsLeft <= 0) {
        p.injury = null;
        if (p.clubId === world.userClubId) {
          world.news.unshift({
            id: nextId('n'),
            round: world.round,
            title: `✅ Uzdravení: ${p.name} je zpět!`,
            body: `${p.name} doléčil své zranění a je opět připraven nastoupit do zápasu.`,
            type: 'info'
          });
        }
      }
    }
    if (p.clubId === world.userClubId) {
      p.stamina = Math.min(100, p.stamina + 11);
    }
  }

  // Advance round
  const prevWindow = getTransferWindowStatus(world, world.round);
  world.round++;
  const currWindow = getTransferWindowStatus(world, world.round);

  if (!prevWindow.isOpen && currWindow.isOpen) {
    world.news.unshift({
      id: nextId('n'),
      round: world.round,
      title: `${currWindow.label} otevřeno!`,
      body: `Přestupový trh je opět otevřen (${currWindow.monthName}). Nyní můžeš nakupovat posily, domlouvat hostování i prodávat hráče.`,
      type: 'transfer'
    });
  } else if (prevWindow.isOpen && !currWindow.isOpen) {
    world.incomingOffers = [];
    world.news.unshift({
      id: nextId('n'),
      round: world.round,
      title: '🔒 Přestupové okno uzavřeno',
      body: `Klubové přestupy jsou dočasně uzavřeny. ${currWindow.detail}`,
      type: 'transfer'
    });
  }

  // Update manager rating gently based on league position
  const userClub = clubMap.get(world.userClubId);
  const userLeague = world.leagues[userClub.leagueId];
  const st = computeStandings(userLeague.clubIds, userLeague.rounds);
  const pos = st.findIndex(r => r.clubId === userClub.id) + 1;
  if (pos <= 3) world.managerRating = Math.min(99, world.managerRating + 1);
  else if (pos >= 14) world.managerRating = Math.max(35, world.managerRating - 1);

  if (onRoundTick) onRoundTick(world);
}

// End of season: trophies, promotions & relegations, aging, growth, new season!
export function processEndOfSeason(world) {
  const clubMap = new Map(world.clubs.map(c => [c.id, c]));
  const standingsByLeague = {};
  const summary = {
    season: world.season,
    userLeagueName: '',
    userPosition: 0,
    userPromoted: false,
    userRelegated: false,
    userChampion: false,
    promotions: [],
    relegations: [],
    prizeMoney: 0,
    topGrowers: []
  };

  for (const league of Object.values(world.leagues)) {
    standingsByLeague[league.id] = computeStandings(league.clubIds, league.rounds);
  }

  const userClub = clubMap.get(world.userClubId);
  const userLeague = world.leagues[userClub.leagueId];
  const userSt = standingsByLeague[userLeague.id];
  const userPos = userSt.findIndex(r => r.clubId === userClub.id) + 1;

  summary.userLeagueName = userLeague.name;
  summary.userPosition = userPos;

  // Award league titles & prize money
  for (const league of Object.values(world.leagues)) {
    const champId = standingsByLeague[league.id][0].clubId;
    if (champId === world.userClubId) {
      summary.userChampion = true;
      world.trophies.push({ season: world.season, name: league.name });
    }
  }

  // Prize money + TV rights & sponsor revenue for user (scales realistically with tier & club prestige)
  const isBig5 = ['ENG', 'ESP', 'GER', 'ITA', 'FRA'].includes(userClub.country);
  const tierMult = userClub.tier === 1
    ? (isBig5 ? 5.2 : userClub.country === 'CZ' ? 1.25 : 2.2)
    : userClub.tier === 2
      ? (isBig5 ? 1.6 : 0.45)
      : 0.2;
  const sponsorBonus = userClub.tier === 1 ? Math.round(Math.max(0, userClub.baseOvr - 68) * (isBig5 ? 1_400_000 : 280_000)) : 0;
  summary.prizeMoney = Math.round(((17 - userPos) * 750_000 + (userPos === 1 ? 5_000_000 : userPos <= 4 ? 2_000_000 : 0)) * tierMult + sponsorBonus);
  userClub.budget += summary.prizeMoney;

  // Execute Road to Glory lower-tier promotion/relegation (tiers 9 -> 8 -> ... -> 3 -> 2)
  if (userClub.tier >= 3) {
    const curTier = userClub.tier;
    if (userPos <= 2) {
      const nextTier = curTier - 1;
      summary.userPromoted = true;
      userClub.tier = nextTier;
      userClub.budget += nextTier === 2 ? 1_200_000 : 350_000;
      if (nextTier === 2) {
        // Enter real 2nd tier of the country!
        const l2 = world.leagues[`${userClub.country}_2`];
        const st2 = standingsByLeague[l2.id];
        const droppedId = st2[st2.length - 1].clubId;
        l2.clubIds = l2.clubIds.filter(id => id !== droppedId).concat(userClub.id);
        userClub.leagueId = l2.id;
        summary.promotions.push({ club: userClub.name, from: userLeague.name, to: l2.name });
      } else {
        const nextLeagueId = `${userClub.country}_${nextTier}`;
        world.leagues[nextLeagueId] = createRtgLowerLeague(userClub.country, nextTier, userClub, world.clubs, world.players);
        userClub.leagueId = nextLeagueId;
        summary.promotions.push({ club: userClub.name, from: userLeague.name, to: world.leagues[nextLeagueId].name });
      }
    } else if (curTier < 9 && userPos >= userSt.length - 1) {
      const lowerTier = curTier + 1;
      summary.userRelegated = true;
      userClub.tier = lowerTier;
      const lowerId = `${userClub.country}_${lowerTier}`;
      if (!world.leagues[lowerId]) {
        world.leagues[lowerId] = createRtgLowerLeague(userClub.country, lowerTier, userClub, world.clubs, world.players);
      }
      userClub.leagueId = lowerId;
    }
  }

  // Execute Promotions & Relegations for all 15 countries (Tier 1 <-> Tier 2)
  for (const country of COUNTRIES) {
    const l1 = world.leagues[country.tiers[0].id];
    const l2 = world.leagues[country.tiers[1].id];
    const st1 = standingsByLeague[l1.id];
    const st2 = standingsByLeague[l2.id];

    const relegated = st1.slice(-l1.relegate).map(r => r.clubId);
    const promoted = st2.slice(0, l2.promote).map(r => r.clubId);

    for (const id of relegated) {
      const c = clubMap.get(id);
      c.leagueId = l2.id;
      c.tier = 2;
      summary.relegations.push({ club: c.name, from: l1.name, to: l2.name });
      if (id === world.userClubId) summary.userRelegated = true;
    }
    for (const id of promoted) {
      const c = clubMap.get(id);
      c.leagueId = l1.id;
      c.tier = 1;
      c.budget += country.code === 'CZ' ? 2_500_000 : 18_000_000;
      summary.promotions.push({ club: c.name, from: l2.name, to: l1.name });
      if (id === world.userClubId) summary.userPromoted = true;
    }

    l1.clubIds = l1.clubIds.filter(id => !relegated.includes(id)).concat(promoted);
    l2.clubIds = l2.clubIds.filter(id => !promoted.includes(id)).concat(relegated);
  }

  // Age players, finalize realistic season development & dynamic potential, reset season stats
  const retiredIds = new Set();
  for (const p of world.players) {
    const startOvr = p.seasonStartOvr ?? p.ovr;
    const apps = p.stats?.apps || 0;
    const avgRating = apps > 0 ? (p.stats.ratingSum / apps) : 6.6;

    // Dynamic potential adjustment based on full-season performance
    if (p.age <= 24 && apps >= 12) {
      if (avgRating >= 7.5) p.pot = Math.min(96, p.pot + 2);
      else if (avgRating >= 7.2) p.pot = Math.min(96, p.pot + 1);
      else if (avgRating < 6.3 && p.pot > p.ovr + 2) p.pot = Math.max(p.ovr, p.pot - 1);
    }

    // Final season-end XP nudge for standout / declining seasons
    if (p.growthXp == null) p.growthXp = 0;
    if (p.age <= 23 && p.ovr < p.pot && apps >= 15 && avgRating >= 7.0) {
      p.growthXp += avgRating >= 7.4 ? 28 : 16;
      if (p.growthXp >= 100) {
        p.growthXp -= 100;
        p.ovr = Math.min(p.pot, p.ovr + 1);
      }
    } else if (p.age >= 33) {
      p.growthXp -= (p.age >= 35 ? 24 : 12);
      if (p.growthXp <= -100 && p.ovr > 48) {
        p.growthXp += 100;
        p.ovr = Math.max(48, p.ovr - 1);
      }
    }

    p.age++;
    p.contract = Math.max(1, p.contract - 1);

    // Return loaned-in players to parent club at end of season
    if (p.loanFromClubId) {
      p.clubId = p.loanFromClubId;
      p.externalClub = p.loanFromExternal || null;
      p.loanFromClubId = null;
      p.loanFromExternal = null;
      p.loanOptionFee = null;
      userClub.lineup = (userClub.lineup || []).filter(id => id !== p.id);
    }

    if (p.clubId === world.userClubId && p.ovr > startOvr) {
      summary.topGrowers.push({ name: p.name, pos: p.pos, oldOvr: startOvr, newOvr: p.ovr, delta: p.ovr - startOvr });
    }

    p.seasonStartOvr = p.ovr;
    p.lastDevApps = 0;
    p.value = calcPlayerValue(p.ovr, p.age, p.pot, p.pos);
    p.wage = calcPlayerWage(p.ovr, p.age);
    p.stamina = 96;
    p.stats = { apps: 0, goals: 0, assists: 0, ratingSum: 0 };

    if (p.age >= 38 && Math.random() < 0.65) {
      retiredIds.add(p.id);
    }
  }

  // Replace retired players with young regens
  if (retiredIds.size > 0) {
    const retired = world.players.filter(p => retiredIds.has(p.id));
    world.players = world.players.filter(p => !retiredIds.has(p.id));
    for (const old of retired) {
      const club = old.clubId ? clubMap.get(old.clubId) : null;
      const { name, nat, flag } = randomName(club ? club.country : 'INT');
      const base = club ? club.baseOvr - 8 : 62;
      const ovr = Math.max(54, Math.min(72, base + Math.floor(Math.random() * 7)));
      const pot = Math.min(93, ovr + 12 + Math.floor(Math.random() * 13));
      world.players.push(createPlayer({
        name, pos: old.pos, age: 17 + Math.floor(Math.random() * 2), ovr, pot, nat, flag, clubId: old.clubId
      }));
    }
  }

  summary.topGrowers.sort((a, b) => b.delta - a.delta);
  summary.topGrowers = summary.topGrowers.slice(0, 5);

  // Ensure club wage budget scales with squad wages at season rollover so player growth never drains transfer budget
  const userNewWages = world.players.filter(p => p.clubId === userClub.id).reduce((s, p) => s + (p.wage || 0), 0);
  const minHealthyWageBudget = Math.round((userNewWages * 1.18) / 500) * 500;
  if (userClub.wageBudget < minHealthyWageBudget) {
    userClub.wageBudget = minHealthyWageBudget;
  }

  // Refresh schedules, European cups, Domestic Cups & Nations League for the new season
  world.season++;
  world.round = 0;
  world.euroStageDone = {};
  world.cupStageDone = {};
  world.nlStageDone = {};
  world.incomingOffers = [];

  for (const league of Object.values(world.leagues)) {
    league.rounds = generateLeagueSchedule(league.clubIds);
  }
  world.euroCups = generateEuropeanCups(world.clubs, standingsByLeague);
  world.domesticCups = generateDomesticCups(world.clubs, world.userClubId);
  world.nationsLeague = generateNationsLeague();

  // Refresh user objective
  world.objective = userClub.tier >= 3
    ? `Postoupit z ${userClub.tier}. ligy do ${userClub.tier - 1}. ligy (TOP 2)`
    : userClub.tier === 2
      ? 'Postoupit do 1. ligy (TOP 2)'
      : summary.userPromoted
        ? 'Udržet se v 1. lize jako nováček'
        : userPos <= 3
          ? 'Bojovat o titul a úspěch v Evropě'
          : 'Kvalifikovat se do evropských pohárů (TOP 4)';

  // Re-pick AI lineups
  for (const c of world.clubs) {
    if (c.id !== world.userClubId) autoPickLineup(c, world.players);
  }

  world.news.unshift({
    id: nextId('n'),
    round: 0,
    title: `Začíná sezóna ${world.season}/${String(world.season + 1).slice(-2)}!`,
    body: `Nová sezóna je tady. Odměna za minulý ročník: ${(summary.prizeMoney / 1e6).toFixed(1)} M €. Nový cíl: ${world.objective}.`,
    type: 'info'
  });

  return summary;
}
