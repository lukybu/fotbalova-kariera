import {
  COUNTRIES,
  CLUB_TEMPLATES,
  RTG_TIER_NAMES,
  RTG_FICTIONAL_CLUBS_CZ,
  RTG_FICTIONAL_CLUBS_INT,
  FORMATIONS,
  POS_GROUPS
} from '../data/leagues.js';
import { REAL_SQUADS, REST_OF_WORLD_PLAYERS } from '../data/realPlayers.js?v=19';
import { randomName } from '../data/names.js';

let _uid = 1;
export function nextId(prefix = 'p') {
  return `${prefix}_${_uid++}_${Math.random().toString(36).slice(2, 6)}`;
}

// Position market-value multipliers calibrated to Transfermarkt.co.uk
export const POS_VALUE_MULT = {
  GK: 0.40,
  CB: 0.78,
  LB: 0.72,
  RB: 0.72,
  CDM: 0.82,
  CM: 0.90,
  CAM: 1.00,
  LW: 1.04,
  RW: 1.04,
  ST: 1.04
};

export function calcPlayerValue(ovr, age, pot, pos = 'CM') {
  // Transfermarkt.co.uk-calibrated market values by OVR, age, potential & position (no artificial hard cap)
  let base;
  if (ovr <= 65) {
    base = 100_000 + Math.pow(Math.max(0, ovr - 48), 2.0) * 1_100;
  } else if (ovr <= 75) {
    base = 450_000 + Math.pow(ovr - 65, 2.15) * 28_000;
  } else if (ovr <= 82) {
    base = 4_500_000 + Math.pow(ovr - 75, 2.0) * 430_000;
  } else if (ovr <= 88) {
    base = 25_500_000 + Math.pow(ovr - 82, 1.75) * 2_600_000;
  } else {
    base = 85_000_000 + Math.pow(ovr - 88, 1.45) * 14_000_000;
  }

  let ageMod = 1.0;
  if (age <= 20) ageMod = 1.22;
  else if (age <= 24) ageMod = 1.10;
  else if (age <= 27) ageMod = 1.00;
  else if (age <= 30) ageMod = 0.78;
  else if (age <= 33) ageMod = 0.48;
  else if (age <= 36) ageMod = 0.22;
  else ageMod = 0.10;

  // Goalkeepers peak slightly later and hold value longer
  if (pos === 'GK' && age >= 28 && age <= 33) {
    ageMod = Math.min(0.92, ageMod + 0.14);
  }

  const posMod = POS_VALUE_MULT[pos] ?? 0.90;
  const potGap = Math.max(0, pot - ovr);
  const potMod = 1 + potGap * (age <= 21 ? 0.028 : age <= 24 ? 0.014 : 0.004);
  const raw = Math.max(50_000, base * ageMod * potMod * posMod);

  if (raw < 100_000) return Math.round(raw / 10_000) * 10_000;
  if (raw < 1_000_000) return Math.round(raw / 50_000) * 50_000;
  if (raw < 10_000_000) return Math.round(raw / 100_000) * 100_000;
  if (raw < 50_000_000) return Math.round(raw / 500_000) * 500_000;
  return Math.round(raw / 1_000_000) * 1_000_000;
}

export const SEASON_MONTHS = [
  { idx: 0, monthNum: 8,  short: 'Srp', name: 'Srpen',    genitive: 'srpna',     yearOffset: 0, window: 'summer', days: 31 },
  { idx: 1, monthNum: 9,  short: 'Zář', name: 'Září',     genitive: 'září',      yearOffset: 0, window: null,     days: 30 },
  { idx: 2, monthNum: 10, short: 'Říj', name: 'Říjen',    genitive: 'října',     yearOffset: 0, window: null,     days: 31 },
  { idx: 3, monthNum: 11, short: 'Lis', name: 'Listopad', genitive: 'listopadu', yearOffset: 0, window: null,     days: 30 },
  { idx: 4, monthNum: 12, short: 'Pro', name: 'Prosinec', genitive: 'prosince',  yearOffset: 0, window: 'winter', days: 31 },
  { idx: 5, monthNum: 1,  short: 'Led', name: 'Leden',    genitive: 'ledna',     yearOffset: 1, window: 'winter', days: 31 },
  { idx: 6, monthNum: 2,  short: 'Úno', name: 'Únor',     genitive: 'února',     yearOffset: 1, window: null,     days: 28 },
  { idx: 7, monthNum: 3,  short: 'Bře', name: 'Březen',   genitive: 'března',    yearOffset: 1, window: null,     days: 31 },
  { idx: 8, monthNum: 4,  short: 'Dub', name: 'Duben',    genitive: 'dubna',     yearOffset: 1, window: null,     days: 30 },
  { idx: 9, monthNum: 5,  short: 'Kvě', name: 'Květen',   genitive: 'května',    yearOffset: 1, window: null,     days: 31 }
];

const MONTH_GENITIVE_BY_NUM = {
  1: 'ledna', 2: 'února', 3: 'března', 4: 'dubna', 5: 'května', 6: 'června',
  7: 'července', 8: 'srpna', 9: 'září', 10: 'října', 11: 'listopadu', 12: 'prosince'
};

export function getMonthIndexForRound(round, totalRounds = 30) {
  const safeTotal = Math.max(1, totalRounds || 30);
  if (round <= 0) return 0;
  if (round >= safeTotal) return 9;
  return Math.min(9, Math.floor((round * SEASON_MONTHS.length) / safeTotal));
}

export function getRoundDateInfo(round, season, totalRounds = 30) {
  const safeTotal = Math.max(1, totalRounds || 30);
  const clampedRound = Math.max(0, Math.min(safeTotal - 1, round));
  const monthIdx = getMonthIndexForRound(clampedRound, safeTotal);
  const month = SEASON_MONTHS[monthIdx];

  const roundsInMonth = [];
  for (let r = 0; r < safeTotal; r++) {
    if (getMonthIndexForRound(r, safeTotal) === monthIdx) roundsInMonth.push(r);
  }
  const slot = Math.max(0, roundsInMonth.indexOf(clampedRound));
  const dayTemplates = {
    1: [15],
    2: [9, 22],
    3: [7, 15, 24],
    4: [5, 12, 19, 26]
  };
  const daysArr = dayTemplates[roundsInMonth.length] || [7, 15, 24];
  const day = daysArr[slot] || Math.min(month.days - 1, 7 + slot * 7);
  const year = season + month.yearOffset;

  return {
    round: clampedRound,
    monthIdx,
    monthNum: month.monthNum,
    monthShort: month.short,
    monthName: month.name,
    monthGenitive: month.genitive,
    day,
    year,
    window: month.window,
    dateLabel: `${day}. ${month.short} ${year}`,
    fullDateLabel: `${day}. ${month.genitive} ${year}`
  };
}

export function getInjuryReturnDate(world, roundsLeft) {
  const userClub = world?.clubs?.find(c => c.id === world.userClubId);
  const userLeague = userClub ? world.leagues?.[userClub.leagueId] : null;
  const totalRounds = userLeague?.rounds?.length || 30;
  const targetRound = (world?.round || 0) + Math.max(1, roundsLeft);

  if (targetRound < totalRounds) {
    return getRoundDateInfo(targetRound, world.season, totalRounds).fullDateLabel;
  }

  // Overflow past May -> compute exact calendar date in June/July/August of next season
  const curInfo = getRoundDateInfo(Math.min(totalRounds - 1, world?.round || 0), world.season, totalRounds);
  const baseDate = new Date(curInfo.year, curInfo.monthNum - 1, curInfo.day);
  baseDate.setDate(baseDate.getDate() + Math.max(1, roundsLeft) * 10);
  const d = baseDate.getDate();
  const m = baseDate.getMonth() + 1;
  const y = baseDate.getFullYear();
  return `${d}. ${MONTH_GENITIVE_BY_NUM[m]} ${y}`;
}

export function calcPlayerWage(ovr, age) {
  // Weekly wage in EUR
  const raw = Math.pow(Math.max(1, ovr - 45), 2.85) * 1.15;
  const ageMod = age < 20 ? 0.65 : age > 32 ? 0.85 : 1.0;
  const val = raw * ageMod;
  if (val < 2000) return Math.max(500, Math.round(val / 100) * 100);
  if (val < 20000) return Math.round(val / 500) * 500;
  return Math.round(val / 1000) * 1000;
}

export function createPlayer({ name, pos, age, ovr, pot, nat, flag, clubId, scouted = false, ego = null, role = null, externalClub = null }) {
  const safeOvr = Math.max(48, Math.min(96, Math.round(ovr)));
  const safePot = Math.max(safeOvr, Math.min(97, Math.round(pot)));
  const computedEgo = ego != null
    ? Math.max(30, Math.min(99, Math.round(ego)))
    : Math.max(35, Math.min(95, Math.round((safeOvr - 25) + (Math.random() * 24 - 10))));
  const computedRole = role || (safeOvr >= 80 || computedEgo >= 80 ? 'key' : safeOvr >= 70 ? 'starter' : 'rotation');
  return {
    id: nextId('pl'),
    name,
    pos,
    age,
    ovr: safeOvr,
    pot: safePot,
    ego: computedEgo,
    role: computedRole,
    nat,
    flag,
    clubId,
    externalClub,
    value: calcPlayerValue(safeOvr, age, safePot, pos),
    prevValue: calcPlayerValue(safeOvr, age, safePot, pos),
    wage: calcPlayerWage(safeOvr, age),
    contract: 1 + Math.floor(Math.random() * 4), // years left
    stamina: 92 + Math.floor(Math.random() * 9),
    morale: 70 + Math.floor(Math.random() * 18),
    injury: null,
    number: null,
    devPlan: pos === 'GK' ? 'gk' : 'balanced',
    loanFromClubId: null,
    loanOptionFee: null,
    loanedOutTo: null,
    scouted,
    transferListed: false,
    stats: { apps: 0, goals: 0, assists: 0, ratingSum: 0 }
  };
}

const SQUAD_POSITIONS = [
  'GK', 'GK',
  'LB', 'LB', 'CB', 'CB', 'CB', 'CB', 'RB', 'RB',
  'CDM', 'CDM', 'CM', 'CM', 'CM', 'CAM',
  'LW', 'RW', 'ST', 'ST'
];

export function generateSquadForClub(club, countryCode) {
  const players = [];
  const realList = REAL_SQUADS[club.id] || [];
  const needed = [...SQUAD_POSITIONS];

  for (const r of realList) {
    const [name, pos, age, ovr, pot, flag, ego] = r;
    const idx = needed.indexOf(pos);
    if (idx !== -1) needed.splice(idx, 1);
    players.push(createPlayer({ name, pos, age, ovr, pot, nat: countryCode, flag, ego, clubId: club.id, scouted: true }));
  }

  // If club already has a full real roster (>= 18 players), do NOT pad with procedural players!
  if (realList.length >= 18) {
    return players;
  }

  needed.forEach((pos, idx) => {
    const isStarter = idx < Math.max(0, 11 - realList.length);
    const age = Math.random() < 0.22
      ? 17 + Math.floor(Math.random() * 4)
      : Math.random() < 0.78
        ? 21 + Math.floor(Math.random() * 9)
        : 30 + Math.floor(Math.random() * 6);
    const variance = isStarter
      ? Math.floor(Math.random() * 6) - 2
      : Math.floor(Math.random() * 8) - 7;
    const ovr = Math.max(52, Math.min(89, club.baseOvr + variance));
    const potBoost = age <= 20
      ? 5 + Math.floor(Math.random() * 13)
      : age <= 24
        ? 1 + Math.floor(Math.random() * 7)
        : 0;
    const pot = Math.min(94, ovr + potBoost);
    const { name, nat, flag } = randomName(countryCode);
    players.push(createPlayer({ name, pos, age, ovr, pot, nat, flag, clubId: club.id }));
  });

  return players;
}

export function autoPickLineup(club, allPlayers) {
  const squad = allPlayers.filter(p => p.clubId === club.id);
  const formation = FORMATIONS[club.formation] || FORMATIONS['4-3-3'];
  const picked = [];
  const used = new Set();

  for (const slot of formation.slots) {
    let best = null;
    let bestScore = -999;
    for (const p of squad) {
      if (used.has(p.id) || p.injury) continue;
      let fit = 0;
      if (p.pos === slot.role) fit = 12;
      else if (POS_GROUPS[p.pos] === POS_GROUPS[slot.role]) fit = 5;
      else if (slot.role === 'GK' || p.pos === 'GK') fit = -45;
      else fit = -8;

      const score = p.ovr + fit + (p.stamina - 80) * 0.12;
      if (score > bestScore) {
        bestScore = score;
        best = p;
      }
    }
    if (best) {
      picked.push(best.id);
      used.add(best.id);
    }
  }
  club.lineup = picked;
  return picked;
}

export function getClubRatings(club, allPlayers) {
  const byId = new Map();
  for (const p of allPlayers) {
    if (p.clubId === club.id) byId.set(p.id, p);
  }
  const starters = (club.lineup || []).map(id => byId.get(id)).filter(Boolean);
  if (starters.length < 11) {
    autoPickLineup(club, allPlayers);
    return getClubRatings(club, allPlayers);
  }

  let att = [], mid = [], def = [];
  for (const p of starters) {
    const g = POS_GROUPS[p.pos];
    if (g === 'ÚT') att.push(p.ovr);
    else if (g === 'ZÁL') mid.push(p.ovr);
    else def.push(p.ovr);
  }
  const avg = arr => arr.length ? Math.round(arr.reduce((a, b) => a + b, 0) / arr.length) : club.baseOvr;
  const attR = avg(att);
  const midR = avg(mid);
  const defR = avg(def);
  const ovr = Math.round((attR + midR + defR) / 3);
  return { ovr, att: attR, mid: midR, def: defR };
}

// Double round-robin schedule for N teams (N even -> 2*(N-1) rounds)
export function generateLeagueSchedule(teamIds) {
  const teams = [...teamIds];
  // Shuffle for fresh season order
  for (let i = teams.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [teams[i], teams[j]] = [teams[j], teams[i]];
  }
  const n = teams.length;
  const half = n / 2;
  const firstHalf = [];
  const rot = teams.slice(1);

  for (let r = 0; r < n - 1; r++) {
    const roundMatches = [];
    const list = [teams[0], ...rot];
    for (let i = 0; i < half; i++) {
      const t1 = list[i];
      const t2 = list[n - 1 - i];
      const flip = (r + i) % 2 === 1;
      roundMatches.push({
        id: nextId('m'),
        homeId: flip ? t2 : t1,
        awayId: flip ? t1 : t2,
        played: false,
        homeGoals: null,
        awayGoals: null
      });
    }
    firstHalf.push(roundMatches);
    rot.unshift(rot.pop());
  }

  const secondHalf = firstHalf.map(round =>
    round.map(m => ({
      id: nextId('m'),
      homeId: m.awayId,
      awayId: m.homeId,
      played: false,
      homeGoals: null,
      awayGoals: null
    }))
  );

  return [...firstHalf, ...secondHalf]; // 30 rounds for 16 teams
}

// Create European Competitions (UCL, UEL, UECL): 16 teams each (4 groups of 4 -> QF -> SF -> Final)
export function generateEuropeanCups(clubs, leagueStandingsByLeague = null) {
  const cups = {
    UCL: { id: 'UCL', name: 'Liga mistrů', short: 'LM', color: '#3b82f6', groups: [], knockout: { qf: [], sf: [], final: [] }, championId: null },
    UEL: { id: 'UEL', name: 'Evropská liga', short: 'EL', color: '#f97316', groups: [], knockout: { qf: [], sf: [], final: [] }, championId: null },
    UECL: { id: 'UECL', name: 'Konferenční liga', short: 'KL', color: '#10b981', groups: [], knockout: { qf: [], sf: [], final: [] }, championId: null }
  };

  const buckets = { UCL: [], UEL: [], UECL: [] };

  for (const country of COUNTRIES) {
    const topLeagueId = country.tiers[0].id;
    let rankedIds;
    if (leagueStandingsByLeague && leagueStandingsByLeague[topLeagueId]) {
      rankedIds = leagueStandingsByLeague[topLeagueId].map(r => r.clubId);
    } else {
      rankedIds = clubs
        .filter(c => c.leagueId === topLeagueId)
        .sort((a, b) => b.baseOvr - a.baseOvr)
        .map(c => c.id);
    }

    const { ucl, uel, uecl } = country.euroSlots;
    buckets.UCL.push(...rankedIds.slice(0, ucl));
    buckets.UEL.push(...rankedIds.slice(ucl, ucl + uel));
    buckets.UECL.push(...rankedIds.slice(ucl + uel, ucl + uel + uecl));
  }

  // Fill UEL & UECL to 16 teams using next highest-ranked Tier 1 clubs
  const usedEuro = new Set([...buckets.UCL, ...buckets.UEL, ...buckets.UECL]);
  const remainingTop = clubs
    .filter(c => c.tier === 1 && !usedEuro.has(c.id))
    .sort((a, b) => b.baseOvr - a.baseOvr)
    .map(c => c.id);

  while (buckets.UCL.length < 16 && remainingTop.length) buckets.UCL.push(remainingTop.shift());
  while (buckets.UEL.length < 16 && remainingTop.length) buckets.UEL.push(remainingTop.shift());
  while (buckets.UECL.length < 16 && remainingTop.length) buckets.UECL.push(remainingTop.shift());

  for (const cupKey of ['UCL', 'UEL', 'UECL']) {
    const teams = buckets[cupKey].slice(0, 16);
    // Shuffle
    for (let i = teams.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [teams[i], teams[j]] = [teams[j], teams[i]];
    }
    const groupNames = ['Skupina A', 'Skupina B', 'Skupina C', 'Skupina D'];
    for (let g = 0; g < 4; g++) {
      const gTeams = teams.slice(g * 4, g * 4 + 4);
      const rounds = generateLeagueSchedule(gTeams); // 6 rounds
      cups[cupKey].groups.push({
        name: groupNames[g],
        teamIds: gTeams,
        rounds // 6 matchdays
      });
    }
  }

  return cups;
}

// Domestic Cups for all 15 countries (16-team knockout: R16 -> QF -> SF -> Final)
export const DOMESTIC_CUP_MAP = {
  4: { stage: 'r16', label: 'Osmifinále' },
  10: { stage: 'qf', label: 'Čtvrtfinále' },
  16: { stage: 'sf', label: 'Semifinále' },
  23: { stage: 'final', label: 'Finále' }
};

export function generateDomesticCups(clubs, userClubId) {
  const cups = {};
  const userClub = clubs.find(c => c.id === userClubId);

  for (const country of COUNTRIES) {
    const countryClubs = clubs
      .filter(c => c.country === country.code)
      .sort((a, b) => a.tier - b.tier || b.baseOvr - a.baseOvr);

    let entrants = countryClubs.slice(0, 16).map(c => c.id);
    // Guarantee user's club is in their country's domestic cup even from 9. liga!
    if (userClub && userClub.country === country.code && !entrants.includes(userClub.id)) {
      entrants[entrants.length - 1] = userClub.id;
    }
    // Shuffle draw
    for (let i = entrants.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [entrants[i], entrants[j]] = [entrants[j], entrants[i]];
    }

    const r16 = [];
    for (let i = 0; i + 1 < entrants.length; i += 2) {
      r16.push({
        id: nextId('dc'),
        homeId: entrants[i],
        awayId: entrants[i + 1],
        played: false,
        homeGoals: null,
        awayGoals: null,
        pens: null
      });
    }

    cups[country.code] = {
      country: country.code,
      flag: country.flag,
      name: country.cupName,
      rounds: { r16, qf: [], sf: [], final: [] },
      championId: null
    };
  }
  return cups;
}

// UEFA Nations League (16 European national teams: 4 groups of 4 -> SF -> Final)
export const NATIONS_LEAGUE_MAP = {
  5: { stage: 'group', idx: 0 },
  8: { stage: 'group', idx: 1 },
  13: { stage: 'group', idx: 2 },
  17: { stage: 'group', idx: 3 },
  21: { stage: 'group', idx: 4 },
  25: { stage: 'group', idx: 5 },
  27: { stage: 'sf', idx: 0 },
  29: { stage: 'final', idx: 0 }
};

export function generateNationsLeague() {
  const teams = [
    { id: 'nt_esp', name: 'Španělsko', short: 'ESP', flag: '🇪🇸', ovr: 88 },
    { id: 'nt_fra', name: 'Francie', short: 'FRA', flag: '🇫🇷', ovr: 88 },
    { id: 'nt_eng', name: 'Anglie', short: 'ENG', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', ovr: 87 },
    { id: 'nt_ger', name: 'Německo', short: 'GER', flag: '🇩🇪', ovr: 86 },
    { id: 'nt_por', name: 'Portugalsko', short: 'POR', flag: '🇵🇹', ovr: 86 },
    { id: 'nt_ned', name: 'Nizozemsko', short: 'NED', flag: '🇳🇱', ovr: 84 },
    { id: 'nt_ita', name: 'Itálie', short: 'ITA', flag: '🇮🇹', ovr: 84 },
    { id: 'nt_bel', name: 'Belgie', short: 'BEL', flag: '🇧🇪', ovr: 82 },
    { id: 'nt_cro', name: 'Chorvatsko', short: 'CRO', flag: '🇭🇷', ovr: 82 },
    { id: 'nt_den', name: 'Dánsko', short: 'DEN', flag: '🇩🇰', ovr: 81 },
    { id: 'nt_sui', name: 'Švýcarsko', short: 'SUI', flag: '🇨🇭', ovr: 81 },
    { id: 'nt_aut', name: 'Rakousko', short: 'AUT', flag: '🇦🇹', ovr: 80 },
    { id: 'nt_cz', name: 'Česko', short: 'CZE', flag: '🇨🇿', ovr: 79 },
    { id: 'nt_tur', name: 'Turecko', short: 'TUR', flag: '🇹🇷', ovr: 80 },
    { id: 'nt_pol', name: 'Polsko', short: 'POL', flag: '🇵🇱', ovr: 79 },
    { id: 'nt_swe', name: 'Švédsko', short: 'SWE', flag: '🇸🇪', ovr: 79 }
  ];

  // Shuffle teams into 4 groups of 4
  const pool = [...teams];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const groups = ['Liga A – Skupina 1', 'Liga A – Skupina 2', 'Liga A – Skupina 3', 'Liga A – Skupina 4'].map((name, g) => {
    const gIds = pool.slice(g * 4, g * 4 + 4).map(t => t.id);
    return { name, teamIds: gIds, rounds: generateLeagueSchedule(gIds) };
  });

  return {
    teams,
    groups,
    knockout: { sf: [], final: [] },
    championId: null
  };
}

// Create a 12-team fictional lower league for Road to Glory (tiers 9 down to 3)
export function createRtgLowerLeague(countryCode, tier, userClub, existingClubs, existingPlayers) {
  const country = COUNTRIES.find(c => c.code === countryCode) || COUNTRIES[0];
  const tierNames = RTG_TIER_NAMES[countryCode] || RTG_TIER_NAMES.DEFAULT;
  const leagueId = `${countryCode}_${tier}`;
  const leagueName = tierNames[tier] || `${tier}. liga`;
  const fictionalPool = countryCode === 'CZ' ? RTG_FICTIONAL_CLUBS_CZ : RTG_FICTIONAL_CLUBS_INT;

  // Base OVR scales smoothly from tier 9 (~49) up to tier 3 (~59)
  const tierBaseOvr = Math.round(49 + (9 - tier) * 1.7);
  const clubIds = [userClub.id];

  for (let i = 0; i < 11; i++) {
    const tpl = fictionalPool[i % fictionalPool.length];
    const id = `rtg_${countryCode}_${tier}_${i}`;
    const club = {
      id,
      name: `${tpl[0]}${tier <= 5 ? ` (${tier}.L)` : ''}`,
      short: tpl[1],
      primary: tpl[2],
      secondary: tpl[3],
      country: countryCode,
      leagueId,
      tier,
      baseOvr: tierBaseOvr + (i % 3) - 1,
      budget: Math.round((0.15 + (9 - tier) * 0.12) * 1_000_000),
      wageBudget: 15_000,
      formation: '4-4-2',
      mentality: 'balanced',
      lineup: [],
      fictional: true
    };
    existingClubs.push(club);
    clubIds.push(id);
    const sq = generateSquadForClub(club, countryCode);
    sq.forEach((p, idx) => { p.number = idx + 1; });
    existingPlayers.push(...sq);
    autoPickLineup(club, existingPlayers);
  }

  return {
    id: leagueId,
    name: leagueName,
    country: countryCode,
    flag: country.flag,
    tier,
    promote: 2,
    relegate: tier < 9 ? 2 : 0,
    clubIds,
    rounds: generateLeagueSchedule(clubIds)
  };
}

// Which league round triggers each European matchday
export const EURO_SCHEDULE_MAP = {
  3: { stage: 'group', idx: 0, label: 'Skupiny – 1. kolo' },
  6: { stage: 'group', idx: 1, label: 'Skupiny – 2. kolo' },
  9: { stage: 'group', idx: 2, label: 'Skupiny – 3. kolo' },
  12: { stage: 'group', idx: 3, label: 'Skupiny – 4. kolo' },
  15: { stage: 'group', idx: 4, label: 'Skupiny – 5. kolo' },
  18: { stage: 'group', idx: 5, label: 'Skupiny – 6. kolo' },
  22: { stage: 'qf', idx: 0, label: 'Čtvrtfinále' },
  26: { stage: 'sf', idx: 0, label: 'Semifinále' },
  29: { stage: 'final', idx: 0, label: 'Finále' }
};

export function createCareerWorld({
  managerName = 'Trenér',
  mode = 'classic', // 'classic' | 'rtg'
  selectedClubId = 'cz_sla',
  rtgConfig = null // { countryCode, name, short, primary, secondary }
}) {
  const clubs = [];
  const players = [];
  const leagues = {};

  for (const country of COUNTRIES) {
    for (const tierObj of country.tiers) {
      const templates = CLUB_TEMPLATES[tierObj.id] || [];
      const leagueClubIds = [];

      for (const tpl of templates) {
        const [id, name, short, primary, secondary, baseOvr, budgetM, fictional] = tpl;
        const club = {
          id,
          name,
          short,
          primary,
          secondary,
          country: country.code,
          leagueId: tierObj.id,
          tier: tierObj.tier,
          baseOvr,
          budget: Math.round(budgetM * 1_000_000),
          wageBudget: Math.round(budgetM * 45_000),
          formation: '4-3-3',
          mentality: 'balanced',
          lineup: [],
          fictional: !!fictional
        };
        clubs.push(club);
        leagueClubIds.push(club.id);
      }

      leagues[tierObj.id] = {
        id: tierObj.id,
        name: tierObj.name,
        country: country.code,
        flag: country.flag,
        tier: tierObj.tier,
        promote: tierObj.promote,
        relegate: tierObj.relegate,
        clubIds: leagueClubIds,
        rounds: []
      };
    }
  }

  let userClubId = selectedClubId;

  // Road to Glory: create brand new club starting in the LOWEST tier (9. liga!) with fictional teams!
  if (mode === 'rtg' && rtgConfig) {
    const cCode = rtgConfig.countryCode || 'CZ';
    const rtgClub = {
      id: 'rtg_user_club',
      name: rtgConfig.name || 'FC Nová Hvězda',
      short: (rtgConfig.short || 'NOV').toUpperCase().slice(0, 3),
      primary: rtgConfig.primary || '#10b981',
      secondary: rtgConfig.secondary || '#ffffff',
      country: cCode,
      leagueId: `${cCode}_9`,
      tier: 9,
      baseOvr: 50,
      budget: 250_000,
      wageBudget: 18_000,
      formation: '4-3-3',
      mentality: 'balanced',
      lineup: [],
      fictional: true
    };
    clubs.push(rtgClub);
    userClubId = rtgClub.id;
    leagues[`${cCode}_9`] = createRtgLowerLeague(cCode, 9, rtgClub, clubs, players);
  }

  // Generate squads for all clubs that don't have one yet & compute realistic weekly wage budgets + jersey numbers + team roles
  for (const club of clubs) {
    if (players.some(p => p.clubId === club.id)) continue;
    const squad = generateSquadForClub(club, club.country);
    // Assign unique jersey numbers 1..99
    let nextNum = 1;
    const usedNums = new Set();
    const prefOrder = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 27, 29, 30, 31];
    squad.forEach((p, idx) => {
      const n = prefOrder[idx] || (32 + idx);
      p.number = n;
      usedNums.add(n);
      nextNum = n + 1;
    });
    players.push(...squad);
    const totalWages = squad.reduce((sum, p) => sum + p.wage, 0);
    // Give ~18% weekly wage headroom above current squad payroll
    club.wageBudget = Math.round((totalWages * 1.18) / 500) * 500;
    autoPickLineup(club, players);
    const st = club.lineup.map(id => squad.find(p => p.id === id)).filter(Boolean);
    const outfield = st.filter(p => p.pos !== 'GK');
    const bestAtt = [...outfield].sort((a, b) => b.ovr - a.ovr)[0] || st[0];
    const bestMid = [...outfield].filter(p => POS_GROUPS[p.pos] === 'ZÁL' || p.pos === 'LW' || p.pos === 'RW').sort((a, b) => b.ovr - a.ovr)[0] || bestAtt;
    const oldestStar = [...outfield].sort((a, b) => (b.age * 0.6 + b.ovr) - (a.age * 0.6 + a.ovr))[0] || bestAtt;
    club.roles = {
      captainId: oldestStar?.id || null,
      penaltyId: bestAtt?.id || null,
      freeKickId: bestMid?.id || null,
      cornerLeftId: bestMid?.id || null,
      cornerRightId: bestAtt?.id || null
    };
  }

  // Add real stars from Rest of World (Argentina, Brazil, MLS, Saudi, Portugal, Netherlands, Turkey, Scotland)
  for (const r of REST_OF_WORLD_PLAYERS) {
    players.push(createPlayer({
      name: r.name,
      pos: r.pos,
      age: r.age,
      ovr: r.ovr,
      pot: r.pot,
      ego: r.ego,
      nat: 'INT',
      flag: r.flag,
      clubId: 'EXT',
      externalClub: r.extClub,
      scouted: true
    }));
  }

  // Generate ~45 Free Agents (young gems, mid-tier bargains, experienced vets)
  for (let i = 0; i < 45; i++) {
    const pos = SQUAD_POSITIONS[i % SQUAD_POSITIONS.length];
    const age = i < 15 ? 18 + Math.floor(Math.random() * 4) : 22 + Math.floor(Math.random() * 12);
    const ovr = 58 + Math.floor(Math.random() * 21);
    const pot = Math.min(90, ovr + (age <= 21 ? 8 + Math.floor(Math.random() * 10) : Math.floor(Math.random() * 3)));
    const { name, nat, flag } = randomName('INT');
    players.push(createPlayer({ name, pos, age, ovr, pot, nat, flag, clubId: null, scouted: i < 20 }));
  }

  // Generate league schedules
  for (const leagueId of Object.keys(leagues)) {
    if (!leagues[leagueId].rounds || leagues[leagueId].rounds.length === 0) {
      leagues[leagueId].rounds = generateLeagueSchedule(leagues[leagueId].clubIds);
    }
  }

  // Generate European cups, Domestic Cups (all 15 countries) & UEFA Nations League
  const euroCups = generateEuropeanCups(clubs);
  const domesticCups = generateDomesticCups(clubs, userClubId);
  const nationsLeague = generateNationsLeague();

  const userClub = clubs.find(c => c.id === userClubId);
  const objective = userClub.tier >= 3
    ? `Postoupit z ${userClub.tier}. ligy do ${userClub.tier - 1}. ligy (TOP 2)`
    : userClub.tier === 2
      ? 'Postoupit do 1. ligy (TOP 2)'
      : userClub.baseOvr >= 80
        ? 'Bojovat o titul a úspěch v Evropě'
        : userClub.baseOvr >= 73
          ? 'Kvalifikovat se do evropských pohárů (TOP 4)'
          : 'Udržet se v 1. lize (mimo spodní 2 příčky)';

  // Youth academy initial prospects
  const youthAcademy = [];
  for (let i = 0; i < 4; i++) {
    const pos = SQUAD_POSITIONS[Math.floor(Math.random() * SQUAD_POSITIONS.length)];
    const { name, nat, flag } = randomName(userClub.country);
    const ovr = Math.max(50, userClub.baseOvr - 12 + Math.floor(Math.random() * 7));
    const pot = Math.min(94, ovr + 12 + Math.floor(Math.random() * 14));
    youthAcademy.push(createPlayer({
      name, pos, age: 16 + Math.floor(Math.random() * 3), ovr, pot, nat, flag, clubId: 'YOUTH', scouted: true
    }));
  }

  return {
    version: 1,
    id: nextId('save'),
    createdAt: Date.now(),
    updatedAt: Date.now(),
    managerName,
    mode,
    userClubId,
    season: 2026,
    round: 0, // 0..29 (30 league rounds)
    euroStageDone: {}, // tracks completed euro rounds for current season
    cupStageDone: {}, // tracks completed domestic cup rounds
    nlStageDone: {}, // tracks completed Nations League rounds
    managerRating: 75,
    sacked: false,
    sackedOffers: [],
    objective,
    trophies: [],
    clubs,
    players,
    leagues,
    euroCups,
    domesticCups,
    nationsLeague,
    scouts: [
      { id: 'sc_1', name: 'Karel Dvořák', stars: 4, region: null, focus: null, roundsLeft: 0, results: [] },
      { id: 'sc_2', name: 'Marco Bellini', stars: 3, region: null, focus: null, roundsLeft: 0, results: [] },
      { id: 'sc_3', name: 'Tomáš Král', stars: 3, region: null, focus: null, roundsLeft: 0, results: [] }
    ],
    youthAcademy,
    incomingOffers: [],
    transferHistory: [],
    matchReports: [],
    news: [
      {
        id: nextId('n'),
        round: 0,
        title: `Vítej v klubu ${userClub.name}!`,
        body: `Vedení klubu tě jmenovalo hlavním trenérem. Sezónní cíl: ${objective}. Prohlédni si kádr a vyhledej posily na přestupovém trhu.`,
        type: 'info'
      }
    ]
  };
}
