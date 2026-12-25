import { FORMATIONS, POS_GROUPS } from '../data/leagues.js';
import { autoPickLineup, getInjuryReturnDate } from './world.js';

export const MENTALITIES = {
  park_bus: { label: 'Ultra obranná', attMod: -4, defMod: +4, staminaCost: 0.9 },
  defensive: { label: 'Obranná', attMod: -2, defMod: +2, staminaCost: 0.95 },
  balanced: { label: 'Vyvážená', attMod: 0, defMod: 0, staminaCost: 1.0 },
  attacking: { label: 'Útočná', attMod: +2.5, defMod: -2, staminaCost: 1.08 },
  ultra_attacking: { label: 'Vše do útoku', attMod: +4.5, defMod: -4.2, staminaCost: 1.18 }
};

export const INJURY_TYPES = [
  { name: 'Podvrknutý kotník', min: 1, max: 2 },
  { name: 'Svalové přetížení', min: 1, max: 2 },
  { name: 'Natržený stehenní sval', min: 3, max: 4 },
  { name: 'Podvrtnuté koleno', min: 3, max: 5 },
  { name: 'Poranění vazu', min: 5, max: 7 }
];

function rollInjury(world) {
  const r = Math.random();
  const tpl = r < 0.35 ? INJURY_TYPES[0]
    : r < 0.65 ? INJURY_TYPES[1]
    : r < 0.84 ? INJURY_TYPES[2]
    : r < 0.95 ? INJURY_TYPES[3]
    : INJURY_TYPES[4];
  const roundsLeft = tpl.min + Math.floor(Math.random() * (tpl.max - tpl.min + 1));
  const returnDate = getInjuryReturnDate(world, roundsLeft);
  return { name: tpl.name, roundsLeft, returnDate };
}

function getEffectiveSquad(club, allPlayers) {
  const clubPlayers = allPlayers.filter(p => p.clubId === club.id);
  if (!club.lineup || club.lineup.length < 11) {
    autoPickLineup(club, allPlayers);
  }
  const byId = new Map(clubPlayers.map(p => [p.id, p]));
  let starters = club.lineup.map(id => byId.get(id)).filter(p => p && !p.injury);
  if (starters.length < 11) {
    autoPickLineup(club, allPlayers);
    starters = club.lineup.map(id => byId.get(id)).filter(p => p && !p.injury);
  }
  const starterIds = new Set(starters.map(p => p.id));
  const bench = clubPlayers.filter(p => !starterIds.has(p.id) && !p.injury).sort((a, b) => b.ovr - a.ovr);
  return { starters, bench };
}

export function computeTeamStrength(club, starters, mentalityKey = 'balanced', isHome = false) {
  const formation = FORMATIONS[club.formation] || FORMATIONS['4-3-3'];
  const ment = MENTALITIES[mentalityKey] || MENTALITIES.balanced;

  let attSum = 0, attN = 0;
  let midSum = 0, midN = 0;
  let defSum = 0, defN = 0;

  starters.forEach((p, idx) => {
    const slot = formation.slots[idx];
    let eff = p.ovr;
    if (slot) {
      if (p.pos !== slot.role) {
        if (POS_GROUPS[p.pos] === POS_GROUPS[slot.role]) eff -= 2;
        else if (slot.role === 'GK' || p.pos === 'GK') eff -= 22;
        else eff -= 6;
      }
    }
    // Stamina & morale impact
    eff += (p.stamina - 85) * 0.08;
    eff += (p.morale - 70) * 0.05;

    const grp = POS_GROUPS[p.pos];
    if (grp === 'ÚT') { attSum += eff; attN++; }
    else if (grp === 'ZÁL') { midSum += eff; midN++; }
    else { defSum += eff; defN++; }
  });

  const homeBonus = isHome ? 1.8 : 0;
  const att = (attN ? attSum / attN : club.baseOvr) + ment.attMod + homeBonus;
  const mid = (midN ? midSum / midN : club.baseOvr) + homeBonus * 0.6;
  const def = (defN ? defSum / defN : club.baseOvr) + ment.defMod + homeBonus * 0.5;
  return { att, mid, def, ovr: (att + mid + def) / 3 };
}

function pickWeightedPlayer(starters, roleWeights) {
  const weights = starters.map(p => {
    const g = POS_GROUPS[p.pos];
    let w = roleWeights[g] || 1;
    if (p.pos === 'ST') w *= 1.8;
    if (p.pos === 'LW' || p.pos === 'RW' || p.pos === 'CAM') w *= 1.3;
    return w * Math.max(0.5, (p.ovr - 45) / 30);
  });
  const total = weights.reduce((a, b) => a + b, 0);
  let r = Math.random() * total;
  for (let i = 0; i < starters.length; i++) {
    r -= weights[i];
    if (r <= 0) return starters[i];
  }
  return starters[starters.length - 1];
}

// Fast full match simulation (for AI matches and Quick Sim)
export function simulateMatchInstant(world, homeClub, awayClub, options = {}) {
  const homeSq = getEffectiveSquad(homeClub, world.players);
  const awaySq = getEffectiveSquad(awayClub, world.players);

  const hStr = computeTeamStrength(homeClub, homeSq.starters, homeClub.mentality, true);
  const aStr = computeTeamStrength(awayClub, awaySq.starters, awayClub.mentality, false);

  const hDiff = (hStr.att - aStr.def) * 0.068 + (hStr.mid - aStr.mid) * 0.036;
  const aDiff = (aStr.att - hStr.def) * 0.068 + (aStr.mid - hStr.mid) * 0.036;

  const hLambda = Math.max(0.22, Math.min(4.6, 1.35 + hDiff));
  const aLambda = Math.max(0.18, Math.min(4.2, 1.08 + aDiff));

  const poisson = (lam) => {
    const L = Math.exp(-lam);
    let k = 0, p = 1;
    do { k++; p *= Math.random(); } while (p > L && k < 9);
    return k - 1;
  };

  let homeGoals = poisson(hLambda);
  let awayGoals = poisson(aLambda);

  // Knockout tie-breaker (penalties — supports single match or 2nd-leg aggregate via options.aggOffset)
  let pens = null;
  const aggHome = homeGoals + (options.aggOffset?.home || 0);
  const aggAway = awayGoals + (options.aggOffset?.away || 0);
  if (options.mustHaveWinner && aggHome === aggAway) {
    const hWin = Math.random() < (0.5 + (hStr.ovr - aStr.ovr) * 0.01);
    pens = hWin ? { home: 5, away: 4 } : { home: 4, away: 5 };
  }

  const events = [];
  const goalsByPlayer = {};
  const assistsByPlayer = {};

  const recordGoals = (count, side, starters) => {
    for (let i = 0; i < count; i++) {
      const minute = 2 + Math.floor(Math.random() * 88);
      const scorer = pickWeightedPlayer(starters, { ÚT: 6, ZÁL: 3, OB: 0.7, BR: 0.01 });
      const assister = Math.random() < 0.75
        ? pickWeightedPlayer(starters.filter(p => p.id !== scorer.id), { ÚT: 3, ZÁL: 5, OB: 1.5, BR: 0.05 })
        : null;
      scorer.stats.goals++;
      goalsByPlayer[scorer.id] = (goalsByPlayer[scorer.id] || 0) + 1;
      if (assister) {
        assister.stats.assists++;
        assistsByPlayer[assister.id] = (assistsByPlayer[assister.id] || 0) + 1;
      }
      events.push({
        minute,
        type: 'goal',
        side,
        scorerId: scorer.id,
        scorerName: scorer.name,
        assisterName: assister ? assister.name : null
      });
    }
  };

  recordGoals(homeGoals, 'home', homeSq.starters);
  recordGoals(awayGoals, 'away', awaySq.starters);
  events.sort((a, b) => a.minute - b.minute);

  // Update apps, ratings, stamina, morale & build Livesport player ratings
  const applyPostMatch = (starters, goalsFor, goalsAgainst, isUser) => {
    const win = goalsFor > goalsAgainst;
    const draw = goalsFor === goalsAgainst;
    const cleanSheet = goalsAgainst === 0;
    const ratingsList = [];

    for (const p of starters) {
      p.stats.apps++;
      const g = goalsByPlayer[p.id] || 0;
      const a = assistsByPlayer[p.id] || 0;
      const defBonus = cleanSheet && (p.pos === 'GK' || POS_GROUPS[p.pos] === 'OB') ? 0.45 : 0;
      const rawRating = 6.3 + (win ? 0.55 : draw ? 0.1 : -0.45) + g * 1.15 + a * 0.65 + defBonus + (Math.random() * 1.1 - 0.5);
      const rating = +Math.max(4.6, Math.min(9.9, rawRating)).toFixed(1);
      p.stats.ratingSum += rating;
      ratingsList.push({ id: p.id, name: p.name, pos: p.pos, ovr: p.ovr, rating, goals: g, assists: a });

      if (isUser) {
        p.stamina = Math.max(45, p.stamina - (10 + Math.floor(Math.random() * 8)));
        p.morale = Math.max(30, Math.min(99, p.morale + (win ? 3 : draw ? 0 : -3)));
        // Realistic injury roll (~0.5% per starter, higher when exhausted <65% stamina)
        const injChance = p.stamina < 65 ? 0.015 : 0.0045;
        if (!p.injury && Math.random() < injChance) {
          p.injury = rollInjury(world);
          world.news.unshift({
            id: `inj_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
            round: world.round,
            title: `🏥 Lékařská zpráva: ${p.name}`,
            body: `${p.name} si v zápase přivodil ${p.injury.name.toLowerCase()}. Podle lékařů bude mimo hru do ${p.injury.returnDate}.`,
            type: 'transfer'
          });
        }
      }
    }
    return ratingsList;
  };

  const homeRatings = applyPostMatch(homeSq.starters, homeGoals, awayGoals, homeClub.id === world.userClubId);
  const awayRatings = applyPostMatch(awaySq.starters, awayGoals, homeGoals, awayClub.id === world.userClubId);

  const possHome = Math.max(30, Math.min(70, Math.round(50 + (hStr.mid - aStr.mid) * 1.4 + (Math.random() * 8 - 4))));

  return {
    homeGoals,
    awayGoals,
    pens,
    events,
    homeFormation: homeClub.formation || '4-3-3',
    awayFormation: awayClub.formation || '4-3-3',
    homeRatings,
    awayRatings,
    stats: {
      possHome,
      possAway: 100 - possHome,
      shotsHome: Math.max(homeGoals + 2, Math.round(hLambda * 5.2 + Math.random() * 4)),
      shotsAway: Math.max(awayGoals + 2, Math.round(aLambda * 5.2 + Math.random() * 4)),
      xgHome: +(hLambda * (0.8 + Math.random() * 0.4)).toFixed(2),
      xgAway: +(aLambda * (0.8 + Math.random() * 0.4)).toFixed(2)
    }
  };
}

// Interactive Minute-by-Minute Live Match State
export function createLiveMatch(world, homeClub, awayClub, compLabel, mustHaveWinner = false, aggOffset = null) {
  const homeSq = getEffectiveSquad(homeClub, world.players);
  const awaySq = getEffectiveSquad(awayClub, world.players);
  const userSide = homeClub.id === world.userClubId ? 'home' : 'away';

  return {
    world,
    homeClub,
    awayClub,
    compLabel,
    mustHaveWinner,
    aggOffset,
    userSide,
    minute: 0,
    finished: false,
    homeGoals: 0,
    awayGoals: 0,
    pens: null,
    homeStarters: [...homeSq.starters],
    homeBench: [...homeSq.bench],
    awayStarters: [...awaySq.starters],
    awayBench: [...awaySq.bench],
    homeMentality: homeClub.mentality || 'balanced',
    awayMentality: awayClub.mentality || 'balanced',
    subsUsed: { home: 0, away: 0 },
    maxSubs: 5,
    ballZone: 50, // 0 = home goal, 100 = away goal
    goalsByPlayer: {},
    assistsByPlayer: {},
    homeRatings: [],
    awayRatings: [],
    stats: {
      shotsHome: 0,
      shotsAway: 0,
      xgHome: 0,
      xgAway: 0,
      possTicksHome: 1,
      possTicksAway: 1
    },
    events: [
      { minute: 0, type: 'whistle', side: 'neutral', text: `Výkop! ${homeClub.name} vs ${awayClub.name} (${compLabel}).` }
    ]
  };
}

export function stepLiveMatchMinute(live) {
  if (live.finished) return;
  live.minute++;

  const hStr = computeTeamStrength(live.homeClub, live.homeStarters, live.homeMentality, true);
  const aStr = computeTeamStrength(live.awayClub, live.awayStarters, live.awayMentality, false);

  // Possession tick
  const homePossChance = Math.max(0.28, Math.min(0.72, 0.50 + (hStr.mid - aStr.mid) * 0.015));
  const homeHasBall = Math.random() < homePossChance;
  if (homeHasBall) live.stats.possTicksHome++;
  else live.stats.possTicksAway++;

  // Move ball indicator
  const targetZone = homeHasBall ? 60 + Math.random() * 34 : 6 + Math.random() * 34;
  live.ballZone = Math.round(live.ballZone * 0.35 + targetZone * 0.65);

  // Stamina drain per minute
  const hCost = (MENTALITIES[live.homeMentality]?.staminaCost || 1) * 0.16;
  const aCost = (MENTALITIES[live.awayMentality]?.staminaCost || 1) * 0.16;
  live.homeStarters.forEach(p => { p.stamina = Math.max(35, p.stamina - hCost); });
  live.awayStarters.forEach(p => { p.stamina = Math.max(35, p.stamina - aCost); });

  // Chance creation check (~22% chance of notable event per minute)
  const attackSide = homeHasBall ? 'home' : 'away';
  const attStr = homeHasBall ? hStr.att : aStr.att;
  const defStr = homeHasBall ? aStr.def : hStr.def;
  const attStarters = homeHasBall ? live.homeStarters : live.awayStarters;
  const defStarters = homeHasBall ? live.awayStarters : live.homeStarters;
  const attClub = homeHasBall ? live.homeClub : live.awayClub;

  const chanceProb = Math.max(0.06, Math.min(0.24, 0.135 + (attStr - defStr) * 0.0045));
  if (Math.random() < chanceProb) {
    const xg = +(0.05 + Math.random() * 0.28 + Math.max(0, (attStr - defStr) * 0.008)).toFixed(2);
    if (homeHasBall) {
      live.stats.shotsHome++;
      live.stats.xgHome = +(live.stats.xgHome + xg).toFixed(2);
    } else {
      live.stats.shotsAway++;
      live.stats.xgAway = +(live.stats.xgAway + xg).toFixed(2);
    }

    const shooter = pickWeightedPlayer(attStarters, { ÚT: 6, ZÁL: 3, OB: 0.6, BR: 0.01 });
    const gk = defStarters.find(p => p.pos === 'GK') || defStarters[0];
    const goalProb = Math.max(0.06, Math.min(0.42, xg * 0.92 + (shooter.ovr - gk.ovr) * 0.004));

    if (Math.random() < goalProb) {
      const assister = Math.random() < 0.72
        ? pickWeightedPlayer(attStarters.filter(p => p.id !== shooter.id), { ÚT: 3, ZÁL: 5, OB: 1.5, BR: 0.05 })
        : null;
      if (homeHasBall) live.homeGoals++;
      else live.awayGoals++;
      shooter.stats.goals++;
      live.goalsByPlayer[shooter.id] = (live.goalsByPlayer[shooter.id] || 0) + 1;
      if (assister) {
        assister.stats.assists++;
        live.assistsByPlayer[assister.id] = (live.assistsByPlayer[assister.id] || 0) + 1;
      }
      live.ballZone = homeHasBall ? 96 : 4;
      live.events.unshift({
        minute: live.minute,
        type: 'goal',
        side: attackSide,
        scorerId: shooter.id,
        scorerName: shooter.name,
        assisterName: assister ? assister.name : null,
        text: `⚽ GÓL! ${shooter.name} (${attClub.short}) skóruje${assister ? ` po přihrávce ${assister.name}` : ''}!`
      });
    } else if (Math.random() < 0.45) {
      live.events.unshift({
        minute: live.minute,
        type: 'save',
        side: attackSide,
        text: `🧤 Skvělý zákrok! ${gk.name} vychytal střelu ${shooter.name}.`
      });
    } else {
      live.events.unshift({
        minute: live.minute,
        type: 'miss',
        side: attackSide,
        text: `💨 ${shooter.name} (${attClub.short}) pálil těsně vedle branky.`
      });
    }
  } else if (Math.random() < 0.025) {
    // Yellow card event
    const booked = pickWeightedPlayer(defStarters, { ÚT: 1, ZÁL: 3, OB: 4, BR: 0.2 });
    const defClub = homeHasBall ? live.awayClub : live.homeClub;
    live.events.unshift({
      minute: live.minute,
      type: 'card',
      side: homeHasBall ? 'away' : 'home',
      text: `🟨 Žlutá karta pro ${booked.name} (${defClub.short}) za taktický faul.`
    });
  } else if (Math.random() < 0.0014 && live.minute > 12 && live.minute < 84) {
    // Live match injury!
    const injSide = Math.random() < 0.5 ? 'home' : 'away';
    const injStarters = injSide === 'home' ? live.homeStarters : live.awayStarters;
    const injClub = injSide === 'home' ? live.homeClub : live.awayClub;
    const victim = injStarters[Math.floor(Math.random() * injStarters.length)];
    if (victim && !victim.injury) {
      const w = live.world;
      victim.injury = rollInjury(w);
      live.events.unshift({
        minute: live.minute,
        type: 'card',
        side: injSide,
        text: `🚑 ZRANĚNÍ! ${victim.name} (${injClub.short}) musí střídat – pravděpodobně ${victim.injury.name.toLowerCase()}!`
      });
      if (injSide === live.userSide) {
        live.needsInjurySub = victim.name;
        if (w?.news) {
          w.news.unshift({
            id: `inj_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
            round: w.round,
            title: `🏥 Lékařská zpráva: ${victim.name}`,
            body: `${victim.name} si v zápase přivodil ${victim.injury.name.toLowerCase()}. Podle lékařů bude mimo hru do ${victim.injury.returnDate}.`,
            type: 'transfer'
          });
        }
      } else {
        // AI auto-sub injured player
        const aiBench = injSide === 'home' ? live.homeBench : live.awayBench;
        const vIdx = injStarters.indexOf(victim);
        if (vIdx !== -1 && aiBench.length > 0 && live.subsUsed[injSide] < live.maxSubs) {
          const [subIn] = aiBench.splice(0, 1);
          injStarters[vIdx] = subIn;
          live.subsUsed[injSide]++;
        }
      }
    }
  }

  // Half-time note
  if (live.minute === 45) {
    live.events.unshift({
      minute: 45,
      type: 'whistle',
      side: 'neutral',
      text: `⏱️ Poločas! Stav ${live.homeGoals}:${live.awayGoals}. Můžeš upravit taktiku nebo vystřídat.`
    });
  }

  // AI auto-substitution around 65' & 78'
  if (live.minute === 65 || live.minute === 78) {
    const aiSide = live.userSide === 'home' ? 'away' : 'home';
    const aiStarters = aiSide === 'home' ? live.homeStarters : live.awayStarters;
    const aiBench = aiSide === 'home' ? live.homeBench : live.awayBench;
    if (live.subsUsed[aiSide] < live.maxSubs && aiBench.length > 0) {
      const tiredIdx = aiStarters.findIndex(p => p.pos !== 'GK' && p.stamina < 76);
      if (tiredIdx !== -1) {
        const subOut = aiStarters[tiredIdx];
        const subInIdx = aiBench.findIndex(p => POS_GROUPS[p.pos] === POS_GROUPS[subOut.pos]);
        if (subInIdx !== -1) {
          const [subIn] = aiBench.splice(subInIdx, 1);
          aiStarters[tiredIdx] = subIn;
          live.subsUsed[aiSide]++;
        }
      }
    }
  }

  // Full time
  if (live.minute >= 90) {
    live.finished = true;
    const aggHome = live.homeGoals + (live.aggOffset?.home || 0);
    const aggAway = live.awayGoals + (live.aggOffset?.away || 0);
    const aggText = live.aggOffset ? ` (celkem ${aggHome}:${aggAway})` : '';
    if (live.mustHaveWinner && aggHome === aggAway) {
      const hWin = Math.random() < 0.5;
      live.pens = hWin ? { home: 5, away: 4 } : { home: 4, away: 5 };
      live.events.unshift({
        minute: 90,
        type: 'whistle',
        side: 'neutral',
        text: `🏁 Konec po penaltách${aggText}! (${live.pens.home}:${live.pens.away} pen.)`
      });
    } else {
      live.events.unshift({
        minute: 90,
        type: 'whistle',
        side: 'neutral',
        text: `🏁 Konec zápasu! Konečný výsledek ${live.homeClub.short} ${live.homeGoals}:${live.awayGoals} ${live.awayClub.short}${aggText}.`
      });
    }

    // Finalize apps, Livesport ratings & morale
    const finalize = (starters, gf, ga) => {
      const win = gf > ga, draw = gf === ga, cs = ga === 0;
      const list = [];
      for (const p of starters) {
        p.stats.apps++;
        const g = live.goalsByPlayer[p.id] || 0;
        const a = live.assistsByPlayer[p.id] || 0;
        const defBonus = cs && (p.pos === 'GK' || POS_GROUPS[p.pos] === 'OB') ? 0.45 : 0;
        const r = +Math.max(4.6, Math.min(9.9, 6.3 + (win ? 0.55 : draw ? 0.1 : -0.45) + g * 1.15 + a * 0.65 + defBonus + (Math.random() - 0.45))).toFixed(1);
        p.stats.ratingSum += r;
        p.morale = Math.max(30, Math.min(99, p.morale + (win ? 4 : draw ? 0 : -4)));
        list.push({ id: p.id, name: p.name, pos: p.pos, ovr: p.ovr, rating: r, goals: g, assists: a });
      }
      return list;
    };
    live.homeRatings = finalize(live.homeStarters, live.homeGoals, live.awayGoals);
    live.awayRatings = finalize(live.awayStarters, live.awayGoals, live.homeGoals);
  }
}

export function performLiveSub(live, outPlayerId, inPlayerId) {
  const side = live.userSide;
  if (live.subsUsed[side] >= live.maxSubs) return false;
  const starters = side === 'home' ? live.homeStarters : live.awayStarters;
  const bench = side === 'home' ? live.homeBench : live.awayBench;

  const outIdx = starters.findIndex(p => p.id === outPlayerId);
  const inIdx = bench.findIndex(p => p.id === inPlayerId);
  if (outIdx === -1 || inIdx === -1) return false;

  const outP = starters[outIdx];
  const [inP] = bench.splice(inIdx, 1);
  starters[outIdx] = inP;
  live.subsUsed[side]++;
  live.events.unshift({
    minute: live.minute,
    type: 'sub',
    side,
    text: `🔄 Střídání: Přichází ${inP.name} (${inP.ovr}) místo ${outP.name}.`
  });
  return true;
}
