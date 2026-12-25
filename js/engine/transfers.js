import { POS_GROUPS } from '../data/leagues.js';
import { randomName } from '../data/names.js';
import { nextId, createPlayer, autoPickLineup } from './world.js';
import { getTransferWindowStatus } from './season.js';

function normalize(str) {
  return (str || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

export const ROLE_LABELS = {
  key: '👑 Klíčový hráč',
  starter: '⚽ Základní sestava',
  rotation: '🔄 Rotace / Lavička'
};

export function getEgoLabel(ego = 60) {
  if (ego >= 90) return { text: '👑 Superstar', color: '#facc15' };
  if (ego >= 78) return { text: '🔥 Velké ego', color: '#fb923c' };
  if (ego >= 64) return { text: '💪 Ambiciózní', color: '#38bdf8' };
  return { text: '🤝 Skromný', color: '#34d399' };
}

export function formatMoney(val) {
  if (val == null || val === 0) return 'Zdarma';
  if (val >= 1_000_000) return `${(val / 1_000_000).toFixed(val >= 10_000_000 ? 1 : 2)} M €`;
  if (val >= 1_000) return `${Math.round(val / 1_000)} tis. €`;
  return `${val} €`;
}

export function formatWage(val) {
  if (!val) return '0 €/týd';
  if (val >= 1000) return `${(val / 1000).toFixed(1)} tis. €/týd`;
  return `${val} €/týd`;
}

export function getMaxContractYears(age) {
  if (age >= 35) return 2;
  if (age >= 32) return 3;
  if (age >= 30) return 4;
  return 5;
}

export function getClubWageSummary(world, club) {
  const usedWages = world.players
    .filter(p => p.clubId === club.id)
    .reduce((sum, p) => sum + (p.wage || 0), 0);
  if (!club.wageBudget || club.wageBudget < usedWages * 0.5) {
    club.wageBudget = Math.round((usedWages * 1.15) / 500) * 500;
  }
  const freeWages = club.wageBudget - usedWages;
  return { usedWages, wageBudget: club.wageBudget, freeWages };
}

export function calcWageOverflow(world, club, extraWeeklyWage, upfrontFee = 0) {
  const { freeWages } = getClubWageSummary(world, club);
  const overflowWeekly = Math.max(0, extraWeeklyWage - Math.max(0, freeWages));
  // 1 year (52 weeks) of extra weekly wage is covered from Transfer Budget
  const transferOverflowCost = overflowWeekly * 52;
  const totalTransferCost = upfrontFee + transferOverflowCost;
  return {
    freeWages,
    overflowWeekly,
    transferOverflowCost,
    totalTransferCost,
    canAfford: club.budget >= totalTransferCost
  };
}

export function searchTransferMarket(world, filters = {}) {
  const clubMap = new Map(world.clubs.map(c => [c.id, c]));
  const q = normalize(filters.query);
  const posFilter = filters.pos || 'ALL';
  const leagueFilter = filters.leagueId || 'ALL';
  const minOvr = Number(filters.minOvr) || 0;
  const maxAge = Number(filters.maxAge) || 45;
  const maxPrice = Number(filters.maxPrice) || Infinity;
  const preset = filters.preset || 'all';
  const sortBy = filters.sortBy || 'ovr_desc';

  let list = world.players.filter(p => {
    if (p.clubId === world.userClubId || p.clubId === 'YOUTH' || p.isGenerated) return false;
    if (q) {
      // When searching by player name, search across ALL players regardless of preset/age/OVR filters!
      return normalize(p.name).includes(q);
    }

    if (posFilter !== 'ALL') {
      if (['BR', 'OB', 'ZÁL', 'ÚT'].includes(posFilter)) {
        if (POS_GROUPS[p.pos] !== posFilter) return false;
      } else if (p.pos !== posFilter) {
        return false;
      }
    }

    if (leagueFilter === 'FREE') {
      if (p.clubId !== null) return false;
    } else if (leagueFilter === 'EXT') {
      if (p.clubId !== 'EXT') return false;
    } else if (leagueFilter !== 'ALL') {
      const c = p.clubId && p.clubId !== 'EXT' ? clubMap.get(p.clubId) : null;
      if (!c || c.leagueId !== leagueFilter) return false;
    }

    if (p.ovr < minOvr) return false;
    if (p.age > maxAge) return false;
    const estPrice = p.clubId ? p.value : 0;
    if (estPrice > maxPrice) return false;

    if (preset === 'wonderkids' && !(p.age <= 21 && p.pot >= 78)) return false;
    if (preset === 'free' && p.clubId !== null) return false;
    if (preset === 'ext' && p.clubId !== 'EXT') return false;
    if (preset === 'expiring' && !(p.clubId !== null && p.contract <= 1)) return false;
    if (preset === 'bargains' && !(p.clubId !== null && p.value <= 5_000_000 && p.ovr >= 68)) return false;
    if (preset === 'stars' && p.ovr < 82) return false;

    return true;
  });

  list.sort((a, b) => {
    if (sortBy === 'pot_desc') return b.pot - a.pot || b.ovr - a.ovr;
    if (sortBy === 'value_asc') return (a.clubId ? a.value : 0) - (b.clubId ? b.value : 0) || b.ovr - a.ovr;
    if (sortBy === 'age_asc') return a.age - b.age || b.pot - a.pot;
    return b.ovr - a.ovr || b.pot - a.pot;
  });

  return list.slice(0, 60);
}

// Scouting Network
export function assignScout(world, scoutId, region, focus) {
  const scout = world.scouts.find(s => s.id === scoutId);
  if (!scout) return false;
  scout.region = region; // 'ALL', 'CZ', 'ENG', 'ESP', 'GER', 'ITA', 'FRA'
  scout.focus = focus;   // 'wonderkids', 'first_team', 'bargains', 'free_agents'
  scout.roundsLeft = 2;
  scout.results = [];
  return true;
}

export function tickScoutsAndOffers(world) {
  const clubMap = new Map(world.clubs.map(c => [c.id, c]));
  const userClub = clubMap.get(world.userClubId);

  // 0. Ego & bench morale simulation for user squad
  const starterSet = new Set(userClub.lineup || []);
  const userBench = world.players.filter(p => p.clubId === userClub.id && !starterSet.has(p.id));
  for (const p of userBench) {
    const ego = p.ego ?? 60;
    if (p.role === 'key' || ego >= 76) {
      p.morale = Math.max(25, p.morale - (ego >= 85 ? 5 : 3));
      if (p.morale <= 52 && Math.random() < 0.38) {
        world.news.unshift({
          id: nextId('n'),
          round: world.round,
          title: `😤 Ego v kabině: ${p.name} si stěžuje`,
          body: `${p.name} (Ego ${ego}, role ${ROLE_LABELS[p.role] || 'Základ'}) je nespokojený, že vysedává na lavičce. Morálka klesla na ${Math.round(p.morale)}%.`,
          type: 'transfer'
        });
      }
    }
  }

  // 1. Tick Scouts
  for (const scout of world.scouts) {
    if (scout.roundsLeft > 0) {
      scout.roundsLeft--;
      if (scout.roundsLeft === 0) {
        const candidates = world.players.filter(p => {
          if (p.clubId === world.userClubId || p.clubId === 'YOUTH' || p.isGenerated) return false;
          const club = p.clubId ? clubMap.get(p.clubId) : null;
          if (scout.region !== 'ALL') {
            if (scout.focus === 'free_agents') {
              if (p.clubId !== null) return false;
            } else if (!club || club.country !== scout.region) {
              return false;
            }
          }
          if (scout.focus === 'wonderkids') return p.age <= 21 && p.pot >= Math.max(74, userClub.baseOvr + 2);
          if (scout.focus === 'first_team') return p.ovr >= userClub.baseOvr - 2 && p.ovr <= userClub.baseOvr + 8;
          if (scout.focus === 'bargains') return p.value <= Math.max(2_000_000, userClub.budget * 0.7) && p.ovr >= userClub.baseOvr - 4;
          if (scout.focus === 'free_agents') return p.clubId === null;
          return true;
        });

        // Pick top 6-8 with slight randomness
        candidates.sort((a, b) => (b.pot + b.ovr) - (a.pot + a.ovr) + (Math.random() * 14 - 7));
        const found = candidates.slice(0, 5 + scout.stars);
        found.forEach(p => { p.scouted = true; });
        scout.results = found.map(p => p.id);

        world.news.unshift({
          id: nextId('n'),
          round: world.round,
          title: `🔍 Skaut ${scout.name} dokončil zprávu`,
          body: `Objevil ${found.length} zajímavých hráčů (${scout.region === 'ALL' ? 'celý svět' : scout.region}). Podívej se do sekce Přestupy -> Skauti.`,
          type: 'scout'
        });
      }
    }
  }

  // 2. Refresh 1 youth prospect every 5 rounds if academy < 6
  if (world.round % 5 === 0 && world.youthAcademy.length < 6) {
    const positions = ['GK', 'CB', 'LB', 'RB', 'CDM', 'CM', 'CAM', 'LW', 'RW', 'ST'];
    const pos = positions[Math.floor(Math.random() * positions.length)];
    const { name, nat, flag } = randomName(userClub.country);
    const ovr = Math.max(50, userClub.baseOvr - 12 + Math.floor(Math.random() * 7));
    const pot = Math.min(95, ovr + 13 + Math.floor(Math.random() * 15));
    world.youthAcademy.push(createPlayer({
      name, pos, age: 16 + Math.floor(Math.random() * 2), ovr, pot, nat, flag, clubId: 'YOUTH', scouted: true
    }));
  }

  // 3. Incoming AI Transfer Offers for user's players (only when transfer window is open)
  const winStatus = getTransferWindowStatus(world);
  if (winStatus.isOpen && world.round > 0 && world.round % 2 === 0 && world.incomingOffers.length < 3) {
    const userSquad = world.players.filter(p => p.clubId === world.userClubId);
    const sellableSquad = userSquad.filter(p => !p.loanFromClubId);
    if (userSquad.length > 16 && sellableSquad.length > 0) {
      const listed = sellableSquad.filter(p => p.transferListed);
      const pool = listed.length > 0 ? listed : sellableSquad.filter(p => p.ovr >= userClub.baseOvr - 2);
      if (pool.length > 0) {
        const target = pool[Math.floor(Math.random() * pool.length)];
        const buyers = world.clubs.filter(c =>
          c.id !== world.userClubId && c.budget >= target.value * 0.9 && c.baseOvr >= target.ovr - 6
        );
        if (buyers.length > 0) {
          const buyer = buyers[Math.floor(Math.random() * buyers.length)];
          const offerAmount = Math.round((target.value * (0.95 + Math.random() * 0.35)) / 50_000) * 50_000;
          if (!world.incomingOffers.some(o => o.playerId === target.id)) {
            world.incomingOffers.push({
              id: nextId('off'),
              playerId: target.id,
              buyerClubId: buyer.id,
              amount: Math.max(150_000, offerAmount),
              round: world.round
            });
            world.news.unshift({
              id: nextId('n'),
              round: world.round,
              title: `💰 Nabídka za ${target.name}`,
              body: `Klub ${buyer.name} nabízí ${formatMoney(offerAmount)} za přestup hráče ${target.name} (${target.ovr}).`,
              type: 'transfer'
            });
          }
        }
      }
    }
  }
}

export function promoteYouthPlayer(world, playerId) {
  const idx = world.youthAcademy.findIndex(p => p.id === playerId);
  if (idx === -1) return null;
  const [player] = world.youthAcademy.splice(idx, 1);
  player.clubId = world.userClubId;
  player.contract = 4;
  world.players.push(player);
  world.news.unshift({
    id: nextId('n'),
    round: world.round,
    title: `🌟 Talent z akademie: ${player.name}`,
    body: `${player.name} (${player.age} let, OVR ${player.ovr}, POT ${player.pot}) byl povýšen do A-týmu!`,
    type: 'info'
  });
  return player;
}

// Step 1 of Transfer Negotiation: Evaluate club fee offer
export function evaluateClubBid(player, sellingClub, offeredFee, clubCounterFee = null) {
  if (!sellingClub && !player.externalClub) {
    return { status: 'accepted', finalFee: 0, message: 'Volný hráč – můžeš rovnou vyjednávat o smlouvě!' };
  }
  const clubLabel = sellingClub ? sellingClub.name : player.externalClub;
  const contractMult = player.contract <= 1 ? 0.8 : 1.05;
  const askingPrice = Math.round((player.value * contractMult * (player.ovr >= 82 ? 1.15 : 1.0)) / 50_000) * 50_000;

  // If the selling club already made a counter-offer, meeting or exceeding it MUST be accepted!
  if (clubCounterFee !== null && offeredFee >= clubCounterFee) {
    return {
      status: 'accepted',
      finalFee: offeredFee,
      message: `${clubLabel} přijímá dohodnutou částku ${formatMoney(offeredFee)}! Můžeš jednat s hráčem o smlouvě a roli v týmu.`
    };
  }

  // Effective target never goes above a counter-offer the club already proposed
  const targetPrice = clubCounterFee !== null ? Math.min(askingPrice, clubCounterFee) : askingPrice;

  if (offeredFee >= targetPrice * 0.96) {
    return {
      status: 'accepted',
      finalFee: offeredFee,
      message: `${clubLabel} přijímá nabídku ${formatMoney(offeredFee)}! Můžeš jednat s hráčem o smlouvě a roli v týmu.`
    };
  }

  if (clubCounterFee !== null) {
    if (offeredFee >= clubCounterFee * 0.88) {
      const lowered = Math.round(((clubCounterFee + offeredFee) / 2) / 50_000) * 50_000;
      const finalCounter = Math.min(clubCounterFee, Math.max(offeredFee + 50_000, lowered));
      return {
        status: 'counter',
        counterFee: finalCounter,
        message: `${clubLabel} trvá na vyšší částce, ale snižuje požadavek na ${formatMoney(finalCounter)}.`
      };
    }
    return {
      status: 'counter',
      counterFee: clubCounterFee,
      message: `${clubLabel} pod svou protinabídku ${formatMoney(clubCounterFee)} nepůjde.`
    };
  }

  if (offeredFee >= askingPrice * 0.72) {
    const counter = Math.round(((askingPrice + offeredFee) / 2) / 50_000) * 50_000;
    return {
      status: 'counter',
      counterFee: counter,
      message: `${clubLabel} nabídku odmítl, ale navrhuje protinabídku ${formatMoney(counter)}.`
    };
  }
  return {
    status: 'rejected',
    askingPrice,
    message: `${clubLabel} považuje nabídku za příliš nízkou. Požadují zhruba ${formatMoney(askingPrice)}.`
  };
}

// Step 2 of Transfer Negotiation: Evaluate player contract offer WITH EGO SIMULATION
export function evaluatePlayerContract(player, userClub, offeredWage, years, promisedRole = 'starter') {
  const ego = player.ego ?? 65;
  const egoWageMod = 1 + Math.max(0, ego - 60) * 0.009;
  const stepDownMod = player.ovr > userClub.baseOvr + 4 ? 1.22 : 1.02;
  const expectedWage = Math.round((player.wage * egoWageMod * stepDownMod) / 100) * 100;

  // 1. Ego role demand check
  if (ego >= 82 && promisedRole !== 'key') {
    return {
      status: 'rejected',
      expectedWage,
      requiredRole: 'key',
      message: `😤 Ego (${ego}): „S mým jménem nebudu dělat náhradníka! Pokud mě chceš, chci garantovanou roli Klíčového hráče.“`
    };
  }
  if (ego >= 68 && promisedRole === 'rotation' && player.ovr >= userClub.baseOvr - 2) {
    return {
      status: 'rejected',
      expectedWage,
      requiredRole: 'starter',
      message: `💬 Ego (${ego}): „Jsem příliš dobrý na lavičku. Dej mi alespoň roli v Základní sestavě.“`
    };
  }

  // 2. Prestige check for superstars joining much smaller clubs
  if (player.ovr > userClub.baseOvr + 12 && offeredWage < expectedWage * 1.45) {
    const superstarWage = Math.round((expectedWage * 1.5) / 500) * 500;
    return {
      status: 'rejected',
      expectedWage: superstarWage,
      message: `👑 Ego (${ego}): „Hrát za ${userClub.name} je pro mě krok dolů. Přesvědčí mě jedině královský plat ${formatWage(superstarWage)}!“`
    };
  }

  // 3. Wage check
  if (offeredWage >= expectedWage * 0.93) {
    return {
      status: 'accepted',
      message: `✍️ ${player.name} souhlasí! Plat ${formatWage(offeredWage)}, role ${ROLE_LABELS[promisedRole]}, smlouva na ${years} roky.`
    };
  }
  return {
    status: 'counter',
    expectedWage,
    message: `💼 Agent (${player.name}, ego ${ego}): „Za tohle nepodepíšeme. Požadujeme alespoň ${formatWage(expectedWage)}.“`
  };
}

export function completeIncomingTransfer(world, player, fee, wage, years, promisedRole = 'starter') {
  const userClub = world.clubs.find(c => c.id === world.userClubId);
  const oldClub = player.clubId && player.clubId !== 'EXT' ? world.clubs.find(c => c.id === player.clubId) : null;
  const fromName = oldClub ? oldClub.name : (player.externalClub || 'Volný hráč');

  const ov = calcWageOverflow(world, userClub, wage, fee);
  if (!ov.canAfford) return false;
  userClub.budget -= ov.totalTransferCost;
  if (ov.overflowWeekly > 0) {
    userClub.wageBudget += ov.overflowWeekly;
  }
  if (oldClub) {
    oldClub.budget += fee;
  }

  player.clubId = userClub.id;
  player.externalClub = null;
  player.wage = wage;
  player.contract = Math.min(getMaxContractYears(player.age), years);
  player.role = promisedRole;
  player.scouted = true;
  player.transferListed = false;
  player.morale = 90;

  if (oldClub) autoPickLineup(oldClub, world.players);

  world.transferHistory.unshift({
    season: world.season,
    round: world.round,
    type: 'IN',
    playerName: player.name,
    pos: player.pos,
    ovr: player.ovr,
    from: fromName,
    to: userClub.name,
    fee
  });

  world.news.unshift({
    id: nextId('n'),
    round: world.round,
    title: `✍️ Posila: ${player.name} přichází!`,
    body: `${player.name} (${player.pos}, OVR ${player.ovr}, Ego ${player.ego ?? 65}) přestoupil z ${fromName} ${fee > 0 ? `za ${formatMoney(fee)}` : 'zdarma'}${ov.transferOverflowCost > 0 ? ` (+${formatMoney(ov.transferOverflowCost)} z přestupů na platy)` : ''}.`,
    type: 'transfer'
  });

  return true;
}

export const DEV_PLANS = {
  balanced: { label: '⚖️ Vyvážený rozvoj', bonus: 0.25 },
  finishing: { label: '🎯 Zakončení & Útok', bonus: 0.5 },
  pace: { label: '⚡ Rychlost & Křídlo', bonus: 0.5 },
  playmaker: { label: '🧠 Tvůrce hry & Přihrávky', bonus: 0.5 },
  defense: { label: '🛡️ Defenzivní zeď', bonus: 0.5 },
  gk: { label: '🧤 Brankářský dril', bonus: 0.5 }
};

export function evaluateLoanOffer(player, sellingClub, loanFee, wageSharePct, includeOption) {
  const clubLabel = sellingClub ? sellingClub.name : (player.externalClub || 'Klub');
  const minLoanFee = Math.round((player.value * 0.06) / 25_000) * 25_000;
  if (player.ovr >= 88 && player.age >= 23) {
    return { status: 'rejected', message: `${clubLabel} nepustí takovou světovou hvězdu (${player.name}) na hostování. Pouze trvalý přestup!` };
  }
  if (loanFee >= minLoanFee * 0.85 && wageSharePct >= 50) {
    const optFee = includeOption ? Math.round((player.value * 1.08) / 100_000) * 100_000 : null;
    return {
      status: 'accepted',
      optionFee: optFee,
      message: `${clubLabel} souhlasí s ročním hostováním za ${formatMoney(loanFee)} (${wageSharePct}% platu${optFee ? `, opce ${formatMoney(optFee)}` : ''})!`
    };
  }
  return {
    status: 'counter',
    suggestedFee: minLoanFee,
    message: `${clubLabel} požaduje alespoň ${formatMoney(minLoanFee)} za hostování a minimálně 50% podíl na platu.`
  };
}

export function completeIncomingLoan(world, player, loanFee, wageSharePct, optionFee = null) {
  const userClub = world.clubs.find(c => c.id === world.userClubId);
  const oldClub = player.clubId && player.clubId !== 'EXT' ? world.clubs.find(c => c.id === player.clubId) : null;
  const fromName = oldClub ? oldClub.name : (player.externalClub || 'Zahraniční klub');
  const myWeeklyWage = Math.round((player.wage * (wageSharePct / 100)) / 100) * 100;

  const ov = calcWageOverflow(world, userClub, myWeeklyWage, loanFee);
  if (!ov.canAfford) return false;
  userClub.budget -= ov.totalTransferCost;
  if (ov.overflowWeekly > 0) userClub.wageBudget += ov.overflowWeekly;
  if (oldClub) oldClub.budget += loanFee;

  player.loanFromClubId = player.clubId;
  player.loanFromExternal = player.externalClub || null;
  player.loanOptionFee = optionFee;
  player.transferListed = false;
  player.clubId = userClub.id;
  player.wage = myWeeklyWage;
  player.scouted = true;
  player.morale = 86;
  if (!player.number) player.number = 26 + Math.floor(Math.random() * 40);

  if (oldClub) autoPickLineup(oldClub, world.players);

  world.transferHistory.unshift({
    season: world.season,
    round: world.round,
    type: 'IN',
    playerName: `${player.name} (Host.)`,
    pos: player.pos,
    ovr: player.ovr,
    from: fromName,
    to: userClub.name,
    fee: loanFee
  });

  world.news.unshift({
    id: nextId('n'),
    round: world.round,
    title: `🤝 Hostování: ${player.name} přichází!`,
    body: `${player.name} (OVR ${player.ovr}) přichází na roční hostování z ${fromName} za ${formatMoney(loanFee)}${optionFee ? ` s opcí ${formatMoney(optionFee)}` : ''}.`,
    type: 'transfer'
  });
  return true;
}

export function exerciseLoanOption(world, playerId) {
  const userClub = world.clubs.find(c => c.id === world.userClubId);
  const player = world.players.find(p => p.id === playerId);
  if (!userClub || !player || player.clubId !== userClub.id || !player.loanFromClubId || !player.loanOptionFee) {
    return { ok: false, message: 'Tento hráč nemá aktivní opci na přestup.' };
  }
  const fee = player.loanOptionFee;
  if (userClub.budget < fee) {
    return { ok: false, message: `Nedostatek financí na uplatnění opce (${formatMoney(fee)}).` };
  }

  const parentClub = player.loanFromClubId !== 'EXT'
    ? world.clubs.find(c => c.id === player.loanFromClubId)
    : null;
  const fromName = parentClub ? parentClub.name : (player.loanFromExternal || 'Zahraniční klub');

  userClub.budget -= fee;
  if (parentClub) parentClub.budget += fee;

  player.loanFromClubId = null;
  player.loanFromExternal = null;
  player.loanOptionFee = null;
  player.externalClub = null;
  player.contract = Math.min(getMaxContractYears(player.age), 4);
  player.morale = Math.min(99, (player.morale || 80) + 8);

  world.transferHistory.unshift({
    season: world.season,
    round: world.round,
    type: 'IN',
    playerName: `${player.name} (Opce)`,
    pos: player.pos,
    ovr: player.ovr,
    from: fromName,
    to: userClub.name,
    fee
  });

  world.news.unshift({
    id: nextId('n'),
    round: world.round,
    title: `✍️ Uplatněna opce: ${player.name} přestupuje natrvalo!`,
    body: `${userClub.name} uplatnil přestupovou opci ${formatMoney(fee)} a vykoupil hráče ${player.name} z ${fromName}.`,
    type: 'transfer'
  });

  return { ok: true, fee, message: `✅ Opce uplatněna! ${player.name} je nyní tvůj hráč za ${formatMoney(fee)}.` };
}

export function completeContractRenewal(world, player, newWage, newYears, newRole) {
  const userClub = world.clubs.find(c => c.id === world.userClubId);
  const extraWage = Math.max(0, newWage - (player.wage || 0));
  const ov = calcWageOverflow(world, userClub, extraWage, 0);
  if (!ov.canAfford) return false;

  if (ov.overflowWeekly > 0) {
    userClub.budget -= ov.transferOverflowCost;
    userClub.wageBudget += ov.overflowWeekly;
  }

  player.wage = newWage;
  player.contract = Math.min(getMaxContractYears(player.age), newYears);
  player.role = newRole;
  player.morale = Math.min(99, player.morale + 10);

  world.news.unshift({
    id: nextId('n'),
    round: world.round,
    title: `✍️ Nová smlouva: ${player.name}`,
    body: `${player.name} podepsal novou smlouvu na ${player.contract} r. za ${formatWage(newWage)} (${ROLE_LABELS[newRole] || newRole})${ov.transferOverflowCost > 0 ? `. Na navýšení platu šlo ${formatMoney(ov.transferOverflowCost)} z přestupů.` : '.'}`,
    type: 'info'
  });
  return true;
}

export function evaluateOutgoingCounter(world, offerId, demandedFee) {
  const offer = world.incomingOffers.find(o => o.id === offerId);
  if (!offer) return { status: 'collapsed', message: 'Nabídka už není aktivní.' };

  const player = world.players.find(p => p.id === offer.playerId);
  const buyer = world.clubs.find(c => c.id === offer.buyerClubId);
  if (!player || !buyer) return { status: 'collapsed', message: 'Klub nebo hráč nebyl nalezen.' };

  // Compute realistic hidden max willingness-to-pay once per offer
  if (!offer.maxPrice) {
    const mult = 1.18 + Math.random() * 0.24; // 118% - 142% of player value
    const rawMax = Math.max(offer.amount * 1.15, player.value * mult);
    const budgetCap = Math.max(offer.amount, buyer.budget * 1.1);
    offer.maxPrice = Math.round(Math.min(rawMax, budgetCap) / 50_000) * 50_000;
  }
  if (offer.patience == null) offer.patience = 3;

  const roundFee = (v) => Math.max(50_000, Math.round(v / 50_000) * 50_000);

  // If user asks <= current offer, buyer immediately accepts!
  if (demandedFee <= offer.amount) {
    offer.amount = demandedFee;
    return {
      status: 'accepted',
      finalFee: demandedFee,
      message: `${buyer.name} okamžitě souhlasí s částkou ${formatMoney(demandedFee)}!`
    };
  }

  // Within buyer's budget ceiling
  if (demandedFee <= offer.maxPrice) {
    if (demandedFee <= offer.amount * 1.12 || demandedFee <= offer.maxPrice * 0.93) {
      offer.amount = demandedFee;
      return {
        status: 'accepted',
        finalFee: demandedFee,
        message: `${buyer.name} přijímá tvůj požadavek ${formatMoney(demandedFee)}!`
      };
    }
    const raised = roundFee((offer.amount + demandedFee) / 2);
    offer.amount = Math.max(offer.amount, raised);
    offer.patience--;
    return {
      status: 'counter',
      newOffer: offer.amount,
      message: `${buyer.name} navyšuje nabídku na ${formatMoney(offer.amount)}. Přijmeš, nebo zkusíš ještě vyjednávat?`
    };
  }

  // Above buyer's ceiling
  offer.patience--;
  if (demandedFee > offer.maxPrice * 1.38 || offer.patience <= 0) {
    const idx = world.incomingOffers.findIndex(o => o.id === offerId);
    if (idx !== -1) world.incomingOffers.splice(idx, 1);
    return {
      status: 'collapsed',
      message: `${buyer.name} považuje požadavek ${formatMoney(demandedFee)} za přemrštěný a odstupuje od jednání!`
    };
  }

  const finalPush = roundFee(Math.min(offer.maxPrice, (offer.amount + offer.maxPrice) / 2 + 50_000));
  offer.amount = Math.max(offer.amount, finalPush);
  return {
    status: 'counter',
    newOffer: offer.amount,
    message: `${buyer.name} tolik nezaplatí, ale navyšuje nabídku na ${formatMoney(offer.amount)} (blíží se jejich stropu).`
  };
}

export function respondIncomingOffer(world, offerId, accept) {
  const idx = world.incomingOffers.findIndex(o => o.id === offerId);
  if (idx === -1) return false;
  const [offer] = world.incomingOffers.splice(idx, 1);
  if (!accept) return true;

  const userClub = world.clubs.find(c => c.id === world.userClubId);
  const buyer = world.clubs.find(c => c.id === offer.buyerClubId);
  const player = world.players.find(p => p.id === offer.playerId);
  if (!player || !buyer || player.clubId !== userClub.id || player.loanFromClubId) return false;

  const userSquad = world.players.filter(p => p.clubId === userClub.id);
  if (userSquad.length <= 13) return false; // Prevent selling below playable squad

  userClub.budget += offer.amount;
  buyer.budget = Math.max(0, buyer.budget - offer.amount);
  player.clubId = buyer.id;
  player.transferListed = false;

  userClub.lineup = userClub.lineup.filter(id => id !== player.id);
  autoPickLineup(userClub, world.players);
  autoPickLineup(buyer, world.players);

  world.transferHistory.unshift({
    season: world.season,
    round: world.round,
    type: 'OUT',
    playerName: player.name,
    pos: player.pos,
    ovr: player.ovr,
    from: userClub.name,
    to: buyer.name,
    fee: offer.amount
  });

  world.news.unshift({
    id: nextId('n'),
    round: world.round,
    title: `💸 Prodej: ${player.name} odchází`,
    body: `${player.name} přestoupil do ${buyer.name} za ${formatMoney(offer.amount)}.`,
    type: 'transfer'
  });

  return true;
}
