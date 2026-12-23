import { calcPlayerValue } from './world.js';

const STORAGE_INDEX_KEY = 'fk_saves_index_v1';
const SAVE_PREFIX = 'fk_save_';

export function listSaves() {
  try {
    const raw = localStorage.getItem(STORAGE_INDEX_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveWorld(world) {
  try {
    world.updatedAt = Date.now();
    const userClub = world.clubs.find(c => c.id === world.userClubId);
    const meta = {
      id: world.id,
      managerName: world.managerName,
      clubName: userClub ? userClub.name : 'Klub',
      clubPrimary: userClub ? userClub.primary : '#10b981',
      clubShort: userClub ? userClub.short : 'FC',
      season: world.season,
      round: world.round,
      mode: world.mode,
      updatedAt: world.updatedAt
    };
    localStorage.setItem(SAVE_PREFIX + world.id, JSON.stringify(world));

    const index = listSaves().filter(s => s.id !== world.id);
    index.unshift(meta);
    // Keep max 4 saves to stay comfortably within localStorage quota
    while (index.length > 4) {
      const removed = index.pop();
      localStorage.removeItem(SAVE_PREFIX + removed.id);
    }
    localStorage.setItem(STORAGE_INDEX_KEY, JSON.stringify(index));
    return true;
  } catch (err) {
    console.warn('Uložení selhalo:', err);
    return false;
  }
}

export function loadWorld(saveId) {
  try {
    const raw = localStorage.getItem(SAVE_PREFIX + saveId);
    if (!raw) return null;
    const world = JSON.parse(raw);

    // One-time migration for existing saves: recalibrate inflated values to Transfermarkt.co.uk curve
    if (world && (world.tmValVersion || 0) < 2 && Array.isArray(world.players)) {
      for (const p of world.players) {
        const cal = calcPlayerValue(p.ovr, p.age, p.pot, p.pos);
        p.prevValue = cal;
        p.value = cal;
      }
      const uc = world.clubs?.find(c => c.id === world.userClubId);
      if (uc) {
        const usedWages = world.players.filter(p => p.clubId === uc.id).reduce((s, p) => s + (p.wage || 0), 0);
        const healthyWageBudget = Math.round((usedWages * 1.18) / 500) * 500;
        if (!uc.wageBudget || uc.wageBudget < healthyWageBudget) {
          uc.wageBudget = healthyWageBudget;
        }
      }
      world.tmValVersion = 2;
      saveWorld(world);
    }

    return world;
  } catch {
    return null;
  }
}

export function deleteSave(saveId) {
  localStorage.removeItem(SAVE_PREFIX + saveId);
  const index = listSaves().filter(s => s.id !== saveId);
  localStorage.setItem(STORAGE_INDEX_KEY, JSON.stringify(index));
}
