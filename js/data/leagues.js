// 15 European countries x 2 tiers = 30 leagues + Domestic Cups + 9-tier Road to Glory pyramid

export const COUNTRIES = [
  {
    code: 'CZ', name: 'Česko', flag: '🇨🇿', cupName: 'MOL Cup',
    euroSlots: { ucl: 2, uel: 1, uecl: 1 },
    tiers: [
      { id: 'CZ_1', name: 'Chance Liga', tier: 1, promote: 0, relegate: 2 },
      { id: 'CZ_2', name: 'Chance Národní Liga', tier: 2, promote: 2, relegate: 0 }
    ]
  },
  {
    code: 'ENG', name: 'Anglie', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', cupName: 'FA Cup',
    euroSlots: { ucl: 3, uel: 2, uecl: 1 },
    tiers: [
      { id: 'ENG_1', name: 'Premier League', tier: 1, promote: 0, relegate: 2 },
      { id: 'ENG_2', name: 'EFL Championship', tier: 2, promote: 2, relegate: 0 }
    ]
  },
  {
    code: 'ESP', name: 'Španělsko', flag: '🇪🇸', cupName: 'Copa del Rey',
    euroSlots: { ucl: 3, uel: 2, uecl: 1 },
    tiers: [
      { id: 'ESP_1', name: 'La Liga', tier: 1, promote: 0, relegate: 2 },
      { id: 'ESP_2', name: 'La Liga 2', tier: 2, promote: 2, relegate: 0 }
    ]
  },
  {
    code: 'GER', name: 'Německo', flag: '🇩🇪', cupName: 'DFB-Pokal',
    euroSlots: { ucl: 3, uel: 2, uecl: 1 },
    tiers: [
      { id: 'GER_1', name: 'Bundesliga', tier: 1, promote: 0, relegate: 2 },
      { id: 'GER_2', name: '2. Bundesliga', tier: 2, promote: 2, relegate: 0 }
    ]
  },
  {
    code: 'ITA', name: 'Itálie', flag: '🇮🇹', cupName: 'Coppa Italia',
    euroSlots: { ucl: 3, uel: 2, uecl: 1 },
    tiers: [
      { id: 'ITA_1', name: 'Serie A', tier: 1, promote: 0, relegate: 2 },
      { id: 'ITA_2', name: 'Serie B', tier: 2, promote: 2, relegate: 0 }
    ]
  },
  {
    code: 'FRA', name: 'Francie', flag: '🇫🇷', cupName: 'Coupe de France',
    euroSlots: { ucl: 2, uel: 2, uecl: 1 },
    tiers: [
      { id: 'FRA_1', name: 'Ligue 1', tier: 1, promote: 0, relegate: 2 },
      { id: 'FRA_2', name: 'Ligue 2', tier: 2, promote: 2, relegate: 0 }
    ]
  },
  {
    code: 'NED', name: 'Nizozemsko', flag: '🇳🇱', cupName: 'KNVB Beker',
    euroSlots: { ucl: 2, uel: 1, uecl: 1 },
    tiers: [
      { id: 'NED_1', name: 'Eredivisie', tier: 1, promote: 0, relegate: 2 },
      { id: 'NED_2', name: 'Keuken Kampioen Divisie', tier: 2, promote: 2, relegate: 0 }
    ]
  },
  {
    code: 'POR', name: 'Portugalsko', flag: '🇵🇹', cupName: 'Taça de Portugal',
    euroSlots: { ucl: 2, uel: 1, uecl: 1 },
    tiers: [
      { id: 'POR_1', name: 'Liga Portugal', tier: 1, promote: 0, relegate: 2 },
      { id: 'POR_2', name: 'Liga Portugal 2', tier: 2, promote: 2, relegate: 0 }
    ]
  },
  {
    code: 'BEL', name: 'Belgie', flag: '🇧🇪', cupName: 'Croky Cup',
    euroSlots: { ucl: 1, uel: 1, uecl: 1 },
    tiers: [
      { id: 'BEL_1', name: 'Jupiler Pro League', tier: 1, promote: 0, relegate: 2 },
      { id: 'BEL_2', name: 'Challenger Pro League', tier: 2, promote: 2, relegate: 0 }
    ]
  },
  {
    code: 'TUR', name: 'Turecko', flag: '🇹🇷', cupName: 'Türkiye Kupası',
    euroSlots: { ucl: 1, uel: 1, uecl: 1 },
    tiers: [
      { id: 'TUR_1', name: 'Süper Lig', tier: 1, promote: 0, relegate: 2 },
      { id: 'TUR_2', name: '1. Lig', tier: 2, promote: 2, relegate: 0 }
    ]
  },
  {
    code: 'SCO', name: 'Skotsko', flag: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', cupName: 'Scottish Cup',
    euroSlots: { ucl: 1, uel: 1, uecl: 1 },
    tiers: [
      { id: 'SCO_1', name: 'Scottish Premiership', tier: 1, promote: 0, relegate: 2 },
      { id: 'SCO_2', name: 'Scottish Championship', tier: 2, promote: 2, relegate: 0 }
    ]
  },
  {
    code: 'AUT', name: 'Rakousko', flag: '🇦🇹', cupName: 'ÖFB-Cup',
    euroSlots: { ucl: 1, uel: 1, uecl: 1 },
    tiers: [
      { id: 'AUT_1', name: 'Admiral Bundesliga', tier: 1, promote: 0, relegate: 2 },
      { id: 'AUT_2', name: '2. Liga Rakousko', tier: 2, promote: 2, relegate: 0 }
    ]
  },
  {
    code: 'SUI', name: 'Švýcarsko', flag: '🇨🇭', cupName: 'Schweizer Cup',
    euroSlots: { ucl: 1, uel: 1, uecl: 1 },
    tiers: [
      { id: 'SUI_1', name: 'Super League', tier: 1, promote: 0, relegate: 2 },
      { id: 'SUI_2', name: 'Challenge League', tier: 2, promote: 2, relegate: 0 }
    ]
  },
  {
    code: 'POL', name: 'Polsko', flag: '🇵🇱', cupName: 'Puchar Polski',
    euroSlots: { ucl: 1, uel: 1, uecl: 1 },
    tiers: [
      { id: 'POL_1', name: 'PKO BP Ekstraklasa', tier: 1, promote: 0, relegate: 2 },
      { id: 'POL_2', name: 'Betclic 1. Liga', tier: 2, promote: 2, relegate: 0 }
    ]
  },
  {
    code: 'GRE', name: 'Řecko', flag: '🇬🇷', cupName: 'Řecký pohár',
    euroSlots: { ucl: 1, uel: 1, uecl: 1 },
    tiers: [
      { id: 'GRE_1', name: 'Super League Greece', tier: 1, promote: 0, relegate: 2 },
      { id: 'GRE_2', name: 'Super League 2', tier: 2, promote: 2, relegate: 0 }
    ]
  }
];

export const RTG_TIER_NAMES = {
  CZ: {
    9: '9. liga – IV. třída (Okres)',
    8: '8. liga – III. třída (Okres)',
    7: '7. liga – Okresní přebor',
    6: '6. liga – I. B třída',
    5: '5. liga – I. A třída',
    4: '4. liga – Divize',
    3: '3. liga – ČFL / MSFL'
  },
  DEFAULT: {
    9: '9. liga – Amatérská soutěž',
    8: '8. liga – Regionální divize C',
    7: '7. liga – Regionální divize B',
    6: '6. liga – Regionální divize A',
    5: '5. liga – Národní konference',
    4: '4. liga – Poloprofesionální liga',
    3: '3. liga – Třetí liga'
  }
};

export const RTG_FICTIONAL_CLUBS_CZ = [
  ['TJ Sokol Lhota', 'LHO', '#15803d', '#ffffff'],
  ['SK Horní Dolní', 'HDO', '#1d4ed8', '#facc15'],
  ['FK Březová', 'BRE', '#dc2626', '#ffffff'],
  ['TJ Tatran Hory', 'TAT', '#0f766e', '#ffffff'],
  ['SK Říčka', 'RIC', '#0284c7', '#e0f2fe'],
  ['FC Nová Ves', 'NVE', '#b45309', '#ffffff'],
  ['TJ Slovan Údolí', 'UDO', '#4338ca', '#ffffff'],
  ['FK Dubina', 'DUB', '#166534', '#facc15'],
  ['SK Javorová', 'JAV', '#991b1b', '#ffffff'],
  ['TJ Jiskra Město', 'JIS', '#7e22ce', '#ffffff'],
  ['FC Podlesí', 'POD', '#047857', '#ffffff'],
  ['SK Kovářov', 'KOV', '#1e293b', '#38bdf8'],
  ['FK Kamenice', 'KAM', '#ea580c', '#ffffff'],
  ['TJ Lokomotiva Háj', 'LOK', '#1e40af', '#ffffff'],
  ['SK Větrná', 'VET', '#0369a1', '#facc15']
];

export const RTG_FICTIONAL_CLUBS_INT = [
  ['FC Valley United', 'VAL', '#15803d', '#ffffff'],
  ['Sporting North', 'NOR', '#1d4ed8', '#ffffff'],
  ['Real Harbor', 'HAR', '#dc2626', '#facc15'],
  ['Athletic Pine', 'PIN', '#0f766e', '#ffffff'],
  ['Union Bridge', 'BRI', '#0284c7', '#ffffff'],
  ['Dynamo Hills', 'HIL', '#b45309', '#ffffff'],
  ['Olympique West', 'WES', '#4338ca', '#ffffff'],
  ['SC Forest Town', 'FOR', '#166534', '#facc15'],
  ['CF Red River', 'RRI', '#991b1b', '#ffffff'],
  ['AC Silver Lake', 'SIL', '#7e22ce', '#ffffff'],
  ['FC Green Park', 'GPA', '#047857', '#ffffff'],
  ['Ironworks FC', 'IRN', '#1e293b', '#38bdf8'],
  ['Sunset Rovers', 'SUN', '#ea580c', '#ffffff'],
  ['Metro Wanderers', 'MET', '#1e40af', '#ffffff'],
  ['Crown Town FC', 'CRO', '#0369a1', '#facc15']
];

// [id, name, short, primaryColor, secondaryColor, baseOvr, budgetM (in millions EUR), fictional?]
export const CLUB_TEMPLATES = {
  CZ_1: [
    ['cz_sla', 'SK Slavia Praha', 'SLA', '#dc2626', '#ffffff', 77, 22],
    ['cz_spa', 'AC Sparta Praha', 'SPA', '#991b1b', '#facc15', 77, 22],
    ['cz_plz', 'FC Viktoria Plzeň', 'PLZ', '#1d4ed8', '#dc2626', 75, 15],
    ['cz_ban', 'FC Baník Ostrava', 'BAN', '#2563eb', '#ffffff', 72, 9],
    ['cz_olo', 'SK Sigma Olomouc', 'OLO', '#1e40af', '#ffffff', 70, 6],
    ['cz_lib', 'FC Slovan Liberec', 'LIB', '#0284c7', '#ffffff', 70, 7],
    ['cz_mbo', 'FK Mladá Boleslav', 'MBO', '#0369a1', '#e0f2fe', 70, 6.5],
    ['cz_hkr', 'FC Hradec Králové', 'HKR', '#111827', '#ffffff', 69, 5],
    ['cz_boh', 'Bohemians Praha 1905', 'BOH', '#15803d', '#ffffff', 69, 4.5],
    ['cz_jab', 'FK Jablonec', 'JAB', '#16a34a', '#ffffff', 69, 5],
    ['cz_slo', '1. FC Slovácko', 'SLO', '#1e3a8a', '#ffffff', 68, 4.5],
    ['cz_tep', 'FK Teplice', 'TEP', '#facc15', '#1d4ed8', 68, 4],
    ['cz_kar', 'MFK Karviná', 'KAR', '#16a34a', '#ffffff', 67, 3.8],
    ['cz_par', 'FK Pardubice', 'PAR', '#dc2626', '#ffffff', 67, 3.5],
    ['cz_duk', 'FK Dukla Praha', 'DUK', '#7f1d1d', '#facc15', 66, 3.2],
    ['cz_cbe', 'SK Dynamo Č. Budějovice', 'CBE', '#111827', '#ffffff', 65, 3]
  ],
  CZ_2: [
    ['cz_zli', 'FC Zlín', 'ZLI', '#facc15', '#1d4ed8', 65, 2.5],
    ['cz_zbr', 'FC Zbrojovka Brno', 'ZBR', '#dc2626', '#ffffff', 65, 3],
    ['cz_vys', 'MFK Vyškov', 'VYS', '#2563eb', '#ffffff', 64, 2.2],
    ['cz_opa', 'Slezský FC Opava', 'OPA', '#facc15', '#1d4ed8', 63, 1.8],
    ['cz_tab', 'FC Silon Táborsko', 'TAB', '#1d4ed8', '#ffffff', 63, 1.8],
    ['cz_lis', 'SK Líšeň', 'LIS', '#dc2626', '#ffffff', 62, 1.5],
    ['cz_vla', 'FC Sellier & Bellot Vlašim', 'VLA', '#0284c7', '#ffffff', 62, 1.5],
    ['cz_chr', 'MFK Chrudim', 'CHR', '#dc2626', '#ffffff', 62, 1.4],
    ['cz_ziz', 'FK Viktoria Žižkov', 'ZIZ', '#dc2626', '#ffffff', 62, 1.6],
    ['cz_jih', 'FC Vysočina Jihlava', 'JIH', '#facc15', '#1e3a8a', 61, 1.4],
    ['cz_pro', '1. SK Prostějov', 'PRO', '#2563eb', '#ffffff', 61, 1.2],
    ['cz_pri', 'FK Příbram', 'PRI', '#16a34a', '#111827', 61, 1.3],
    ['cz_f1', 'FK Kladno United', 'KLA', '#0f766e', '#ffffff', 60, 1.2, true],
    ['cz_f2', 'TJ Sokol Krkonoše', 'KRK', '#047857', '#fef08a', 59, 1.0, true],
    ['cz_f3', 'FC Morava Hodonín', 'MOR', '#7c2d12', '#ffffff', 59, 1.1, true],
    ['cz_f4', 'SK Vltava Praha', 'VLT', '#4338ca', '#e0e7ff', 60, 1.3, true]
  ],
  ENG_1: [
    ['en_mci', 'Manchester City', 'MCI', '#38bdf8', '#ffffff', 86, 150],
    ['en_ars', 'Arsenal FC', 'ARS', '#dc2626', '#ffffff', 85, 130],
    ['en_liv', 'Liverpool FC', 'LIV', '#b91c1c', '#ffffff', 85, 125],
    ['en_che', 'Chelsea FC', 'CHE', '#1d4ed8', '#ffffff', 83, 135],
    ['en_tot', 'Tottenham Hotspur', 'TOT', '#f8fafc', '#1e293b', 82, 100],
    ['en_mun', 'Manchester United', 'MUN', '#dc2626', '#111827', 82, 120],
    ['en_new', 'Newcastle United', 'NEW', '#111827', '#ffffff', 81, 110],
    ['en_avl', 'Aston Villa', 'AVL', '#7f1d1d', '#38bdf8', 81, 90],
    ['en_bha', 'Brighton & Hove Albion', 'BHA', '#0284c7', '#ffffff', 79, 75],
    ['en_whu', 'West Ham United', 'WHU', '#881337', '#38bdf8', 79, 75],
    ['en_cry', 'Crystal Palace', 'CRY', '#1d4ed8', '#dc2626', 78, 60],
    ['en_ful', 'Fulham FC', 'FUL', '#f8fafc', '#111827', 78, 58],
    ['en_bre', 'Brentford FC', 'BRE', '#dc2626', '#ffffff', 77, 55],
    ['en_nfo', 'Nottingham Forest', 'NFO', '#dc2626', '#ffffff', 77, 55],
    ['en_eve', 'Everton FC', 'EVE', '#1d4ed8', '#ffffff', 76, 50],
    ['en_bou', 'AFC Bournemouth', 'BOU', '#b91c1c', '#111827', 76, 50]
  ],
  ENG_2: [
    ['en_lee', 'Leeds United', 'LEE', '#f8fafc', '#facc15', 74, 30],
    ['en_lei', 'Leicester City', 'LEI', '#1d4ed8', '#facc15', 74, 28],
    ['en_bur', 'Burnley FC', 'BUR', '#7f1d1d', '#38bdf8', 73, 25],
    ['en_shu', 'Sheffield United', 'SHU', '#dc2626', '#ffffff', 73, 24],
    ['en_sun', 'Sunderland AFC', 'SUN', '#dc2626', '#ffffff', 72, 20],
    ['en_mid', 'Middlesbrough FC', 'MID', '#dc2626', '#ffffff', 71, 18],
    ['en_nor', 'Norwich City', 'NOR', '#facc15', '#16a34a', 71, 18],
    ['en_wba', 'West Bromwich Albion', 'WBA', '#1e3a8a', '#ffffff', 71, 17],
    ['en_wat', 'Watford FC', 'WAT', '#facc15', '#111827', 70, 16],
    ['en_cov', 'Coventry City', 'COV', '#38bdf8', '#ffffff', 70, 15],
    ['en_bla', 'Blackburn Rovers', 'BLA', '#2563eb', '#ffffff', 69, 13],
    ['en_sto', 'Stoke City', 'STO', '#dc2626', '#ffffff', 69, 13],
    ['en_swa', 'Swansea City', 'SWA', '#f8fafc', '#111827', 69, 12],
    ['en_bri', 'Bristol City', 'BRI', '#dc2626', '#ffffff', 68, 12],
    ['en_mil', 'Millwall FC', 'MIL', '#1e3a8a', '#ffffff', 68, 11],
    ['en_qpr', 'Queens Park Rangers', 'QPR', '#2563eb', '#ffffff', 68, 11]
  ],
  ESP_1: [
    ['es_rma', 'Real Madrid', 'RMA', '#f8fafc', '#facc15', 87, 160],
    ['es_bar', 'FC Barcelona', 'BAR', '#1d4ed8', '#dc2626', 85, 110],
    ['es_atm', 'Atlético Madrid', 'ATM', '#dc2626', '#ffffff', 84, 100],
    ['es_ath', 'Athletic Bilbao', 'ATH', '#dc2626', '#ffffff', 81, 60],
    ['es_rso', 'Real Sociedad', 'RSO', '#2563eb', '#ffffff', 80, 65],
    ['es_vil', 'Villarreal CF', 'VIL', '#facc15', '#1e3a8a', 80, 60],
    ['es_bet', 'Real Betis', 'BET', '#16a34a', '#ffffff', 79, 55],
    ['es_sev', 'Sevilla FC', 'SEV', '#f8fafc', '#dc2626', 78, 50],
    ['es_val', 'Valencia CF', 'VAL', '#f8fafc', '#f97316', 77, 42],
    ['es_gir', 'Girona FC', 'GIR', '#dc2626', '#ffffff', 78, 45],
    ['es_cel', 'RC Celta Vigo', 'CEL', '#38bdf8', '#ffffff', 76, 35],
    ['es_osa', 'CA Osasuna', 'OSA', '#b91c1c', '#1e3a8a', 76, 32],
    ['es_mal', 'RCD Mallorca', 'MAL', '#dc2626', '#111827', 75, 30],
    ['es_get', 'Getafe CF', 'GET', '#1d4ed8', '#ffffff', 75, 28],
    ['es_ray', 'Rayo Vallecano', 'RAY', '#f8fafc', '#dc2626', 74, 25],
    ['es_esp', 'RCD Espanyol', 'ESP', '#2563eb', '#ffffff', 74, 24]
  ],
  ESP_2: [
    ['es_lev', 'Levante UD', 'LEV', '#1e3a8a', '#dc2626', 72, 14],
    ['es_zar', 'Real Zaragoza', 'ZAR', '#f8fafc', '#2563eb', 71, 13],
    ['es_gij', 'Sporting Gijón', 'GIJ', '#dc2626', '#ffffff', 71, 12],
    ['es_rac', 'Racing Santander', 'RAC', '#16a34a', '#ffffff', 71, 11],
    ['es_ovi', 'Real Oviedo', 'OVI', '#1d4ed8', '#ffffff', 71, 11],
    ['es_gra', 'Granada CF', 'GRA', '#dc2626', '#ffffff', 71, 13],
    ['es_alm', 'UD Almería', 'ALM', '#dc2626', '#ffffff', 71, 14],
    ['es_cad', 'Cádiz CF', 'CAD', '#facc15', '#1d4ed8', 70, 12],
    ['es_elc', 'Elche CF', 'ELC', '#f8fafc', '#16a34a', 70, 10],
    ['es_ten', 'CD Tenerife', 'TEN', '#2563eb', '#ffffff', 69, 10],
    ['es_dep', 'Deportivo La Coruña', 'DEP', '#2563eb', '#ffffff', 70, 11],
    ['es_mal2', 'Málaga CF', 'MLG', '#38bdf8', '#ffffff', 69, 10],
    ['es_eib', 'SD Eibar', 'EIB', '#991b1b', '#1d4ed8', 70, 10],
    ['es_hue', 'SD Huesca', 'HUE', '#1e3a8a', '#dc2626', 69, 9],
    ['es_alb', 'Albacete Balompié', 'ALB', '#f8fafc', '#111827', 68, 8],
    ['es_bur', 'Burgos CF', 'BUR', '#f8fafc', '#111827', 68, 8]
  ],
  GER_1: [
    ['de_bay', 'FC Bayern Mnichov', 'BAY', '#dc2626', '#ffffff', 86, 145],
    ['de_lev', 'Bayer 04 Leverkusen', 'LEV', '#111827', '#dc2626', 84, 100],
    ['de_bvb', 'Borussia Dortmund', 'BVB', '#facc15', '#111827', 83, 95],
    ['de_rbl', 'RB Lipsko', 'RBL', '#f8fafc', '#dc2626', 82, 90],
    ['de_stu', 'VfB Stuttgart', 'STU', '#f8fafc', '#dc2626', 80, 60],
    ['de_sge', 'Eintracht Frankfurt', 'SGE', '#111827', '#dc2626', 80, 65],
    ['de_fre', 'SC Freiburg', 'FRE', '#dc2626', '#111827', 78, 45],
    ['de_wol', 'VfL Wolfsburg', 'WOL', '#16a34a', '#ffffff', 78, 55],
    ['de_bmg', 'Bor. Mönchengladbach', 'BMG', '#111827', '#16a34a', 77, 45],
    ['de_wer', 'SV Werder Brémy', 'WER', '#15803d', '#ffffff', 76, 35],
    ['de_hof', 'TSG Hoffenheim', 'HOF', '#1d4ed8', '#ffffff', 76, 38],
    ['de_mai', '1. FSV Mainz 05', 'MAI', '#dc2626', '#ffffff', 75, 32],
    ['de_aug', 'FC Augsburg', 'AUG', '#dc2626', '#16a34a', 75, 30],
    ['de_uni', '1. FC Union Berlín', 'UNI', '#dc2626', '#facc15', 75, 32],
    ['de_stp', 'FC St. Pauli', 'STP', '#78350f', '#ffffff', 73, 22],
    ['de_boc', 'VfL Bochum', 'BOC', '#1d4ed8', '#ffffff', 73, 20]
  ],
  GER_2: [
    ['de_hsv', 'Hamburger SV', 'HSV', '#2563eb', '#ffffff', 73, 18],
    ['de_kol', '1. FC Köln', 'KOL', '#dc2626', '#ffffff', 73, 18],
    ['de_s04', 'FC Schalke 04', 'S04', '#1d4ed8', '#ffffff', 72, 16],
    ['de_her', 'Hertha BSC', 'HER', '#2563eb', '#ffffff', 72, 16],
    ['de_han', 'Hannover 96', 'HAN', '#15803d', '#111827', 71, 13],
    ['de_for', 'Fortuna Düsseldorf', 'FOR', '#dc2626', '#ffffff', 71, 14],
    ['de_fck', '1. FC Kaiserslautern', 'FCK', '#b91c1c', '#ffffff', 70, 12],
    ['de_ksc', 'Karlsruher SC', 'KSC', '#1d4ed8', '#ffffff', 70, 11],
    ['de_fcn', '1. FC Norimberk', 'FCN', '#7f1d1d', '#ffffff', 69, 11],
    ['de_pad', 'SC Paderborn 07', 'PAD', '#1d4ed8', '#111827', 70, 10],
    ['de_mag', '1. FC Magdeburg', 'MAG', '#2563eb', '#ffffff', 69, 10],
    ['de_elv', 'SV Elversberg', 'ELV', '#f8fafc', '#111827', 69, 9],
    ['de_gre', 'SpVgg Greuther Fürth', 'FUR', '#16a34a', '#ffffff', 69, 10],
    ['de_dar', 'SV Darmstadt 98', 'DAR', '#1d4ed8', '#ffffff', 69, 10],
    ['de_bra', 'Eintracht Braunschweig', 'EBS', '#facc15', '#1d4ed8', 68, 9],
    ['de_mun', 'Preußen Münster', 'PRM', '#15803d', '#111827', 67, 8]
  ],
  ITA_1: [
    ['it_int', 'Inter Milán', 'INT', '#1d4ed8', '#111827', 85, 110],
    ['it_mil', 'AC Milán', 'MIL', '#dc2626', '#111827', 83, 95],
    ['it_juv', 'Juventus FC', 'JUV', '#111827', '#ffffff', 83, 100],
    ['it_nap', 'SSC Neapol', 'NAP', '#0ea5e9', '#ffffff', 83, 90],
    ['it_ata', 'Atalanta BC', 'ATA', '#1e3a8a', '#111827', 82, 75],
    ['it_rom', 'AS Řím', 'ROM', '#991b1b', '#facc15', 80, 65],
    ['it_laz', 'SS Lazio', 'LAZ', '#38bdf8', '#ffffff', 80, 58],
    ['it_fio', 'ACF Fiorentina', 'FIO', '#7e22ce', '#ffffff', 79, 55],
    ['it_bol', 'Bologna FC', 'BOL', '#991b1b', '#1e3a8a', 78, 45],
    ['it_tor', 'Torino FC', 'TOR', '#7f1d1d', '#ffffff', 77, 38],
    ['it_udi', 'Udinese Calcio', 'UDI', '#111827', '#ffffff', 76, 32],
    ['it_gen', 'Genoa CFC', 'GEN', '#b91c1c', '#1e3a8a', 75, 30],
    ['it_par', 'Parma Calcio', 'PAR', '#facc15', '#1d4ed8', 74, 28],
    ['it_cag', 'Cagliari Calcio', 'CAG', '#b91c1c', '#1e3a8a', 74, 25],
    ['it_lec', 'US Lecce', 'LEC', '#facc15', '#dc2626', 73, 22],
    ['it_com', 'Como 1907', 'COM', '#1d4ed8', '#ffffff', 74, 35]
  ],
  ITA_2: [
    ['it_sas', 'US Sassuolo', 'SAS', '#16a34a', '#111827', 73, 18],
    ['it_pal', 'Palermo FC', 'PAL', '#ec4899', '#111827', 71, 15],
    ['it_sam', 'UC Sampdoria', 'SAM', '#2563eb', '#ffffff', 71, 14],
    ['it_bar', 'SSC Bari', 'BAR', '#dc2626', '#ffffff', 70, 12],
    ['it_cre', 'US Cremonese', 'CRE', '#dc2626', '#94a3b8', 70, 12],
    ['it_bre', 'Brescia Calcio', 'BRE', '#2563eb', '#ffffff', 69, 10],
    ['it_pis', 'Pisa SC', 'PIS', '#1d4ed8', '#111827', 70, 11],
    ['it_spe', 'Spezia Calcio', 'SPE', '#f8fafc', '#111827', 70, 11],
    ['it_mod', 'Modena FC', 'MOD', '#facc15', '#1d4ed8', 69, 10],
    ['it_sal', 'US Salernitana', 'SAL', '#7f1d1d', '#ffffff', 69, 11],
    ['it_ces', 'Cesena FC', 'CES', '#f8fafc', '#111827', 69, 9],
    ['it_cat', 'US Catanzaro', 'CAT', '#facc15', '#dc2626', 69, 9],
    ['it_fro', 'Frosinone Calcio', 'FRO', '#facc15', '#1d4ed8', 69, 10],
    ['it_reg', 'AC Reggiana', 'REG', '#7f1d1d', '#ffffff', 68, 8],
    ['it_man', 'Mantova 1911', 'MAN', '#dc2626', '#ffffff', 68, 8],
    ['it_sud', 'FC Südtirol', 'SUD', '#dc2626', '#ffffff', 68, 8]
  ],
  FRA_1: [
    ['fr_psg', 'Paris Saint-Germain', 'PSG', '#1e3a8a', '#dc2626', 86, 160],
    ['fr_om', 'Olympique Marseille', 'OM', '#38bdf8', '#ffffff', 81, 75],
    ['fr_mon', 'AS Monaco', 'MON', '#dc2626', '#ffffff', 81, 80],
    ['fr_lil', 'LOSC Lille', 'LIL', '#dc2626', '#1e3a8a', 80, 60],
    ['fr_ol', 'Olympique Lyon', 'OL', '#f8fafc', '#1d4ed8', 80, 65],
    ['fr_nic', 'OGC Nice', 'NIC', '#dc2626', '#111827', 78, 50],
    ['fr_len', 'RC Lens', 'LEN', '#facc15', '#dc2626', 78, 48],
    ['fr_ren', 'Stade Rennais', 'REN', '#dc2626', '#111827', 78, 52],
    ['fr_bre', 'Stade Brestois', 'BRE', '#dc2626', '#ffffff', 77, 35],
    ['fr_str', 'RC Strasbourg', 'STR', '#2563eb', '#ffffff', 76, 40],
    ['fr_tou', 'Toulouse FC', 'TOU', '#7e22ce', '#ffffff', 75, 30],
    ['fr_rei', 'Stade de Reims', 'REI', '#dc2626', '#ffffff', 75, 28],
    ['fr_nan', 'FC Nantes', 'NAN', '#facc15', '#16a34a', 74, 26],
    ['fr_aux', 'AJ Auxerre', 'AUX', '#f8fafc', '#2563eb', 73, 22],
    ['fr_mtp', 'Montpellier HSC', 'MTP', '#1e3a8a', '#f97316', 73, 22],
    ['fr_ste', 'AS Saint-Étienne', 'STE', '#16a34a', '#ffffff', 73, 24]
  ],
  FRA_2: [
    ['fr_pfc', 'Paris FC', 'PFC', '#1e3a8a', '#38bdf8', 72, 22],
    ['fr_lor', 'FC Lorient', 'LOR', '#f97316', '#111827', 71, 14],
    ['fr_met', 'FC Metz', 'MET', '#7f1d1d', '#ffffff', 71, 13],
    ['fr_cae', 'SM Caen', 'CAE', '#1d4ed8', '#dc2626', 69, 10],
    ['fr_gui', 'EA Guingamp', 'GUI', '#dc2626', '#111827', 69, 10],
    ['fr_bas', 'SC Bastia', 'BAS', '#2563eb', '#ffffff', 68, 9],
    ['fr_gre', 'Grenoble Foot 38', 'GRE', '#2563eb', '#ffffff', 68, 9],
    ['fr_ami', 'Amiens SC', 'AMI', '#f8fafc', '#111827', 68, 9],
    ['fr_tro', 'ESTAC Troyes', 'TRO', '#2563eb', '#ffffff', 68, 10],
    ['fr_bor', 'Girondins Bordeaux', 'BOR', '#1e3a8a', '#ffffff', 69, 11],
    ['fr_f1', 'Olympique Sud', 'OSU', '#0284c7', '#ffffff', 66, 8, true],
    ['fr_f2', 'FC Riviera', 'RIV', '#0f766e', '#facc15', 66, 8, true],
    ['fr_f3', 'Racing Bretagne', 'RBR', '#111827', '#ffffff', 65, 7, true],
    ['fr_f4', 'Étoile Paris', 'ETO', '#4f46e5', '#facc15', 66, 9, true],
    ['fr_f5', 'Union Loire', 'ULO', '#15803d', '#ffffff', 65, 7, true],
    ['fr_f6', 'Sporting Alpes', 'ALP', '#0369a1', '#e0f2fe', 65, 7, true]
  ],
  // === 9 DALŠÍCH EVROPSKÝCH LIG (12 týmů každá pro svižnou simulaci) ===
  NED_1: [
    ['nl_psv', 'PSV Eindhoven', 'PSV', '#dc2626', '#ffffff', 80, 45],
    ['nl_aja', 'AFC Ajax', 'AJA', '#f8fafc', '#dc2626', 79, 42],
    ['nl_fey', 'Feyenoord', 'FEY', '#dc2626', '#111827', 79, 38],
    ['nl_az', 'AZ Alkmaar', 'AZ', '#dc2626', '#ffffff', 76, 22],
    ['nl_twe', 'FC Twente', 'TWE', '#dc2626', '#ffffff', 75, 18],
    ['nl_utr', 'FC Utrecht', 'UTR', '#dc2626', '#ffffff', 74, 15],
    ['nl_gae', 'Go Ahead Eagles', 'GAE', '#dc2626', '#facc15', 71, 10],
    ['nl_nec', 'NEC Nijmegen', 'NEC', '#dc2626', '#16a34a', 71, 10],
    ['nl_hee', 'SC Heerenveen', 'HEE', '#2563eb', '#ffffff', 70, 9],
    ['nl_spa', 'Sparta Rotterdam', 'SPR', '#dc2626', '#ffffff', 70, 9],
    ['nl_gro', 'FC Groningen', 'GRO', '#16a34a', '#ffffff', 69, 8],
    ['nl_for', 'Fortuna Sittard', 'FSI', '#facc15', '#16a34a', 68, 7]
  ],
  NED_2: [
    ['nl_vol', 'FC Volendam', 'VOL', '#f97316', '#111827', 67, 5],
    ['nl_exc', 'Excelsior', 'EXC', '#dc2626', '#111827', 67, 5],
    ['nl_ado', 'ADO Den Haag', 'ADO', '#16a34a', '#facc15', 66, 4.5],
    ['nl_cam', 'SC Cambuur', 'CAM', '#facc15', '#1d4ed8', 66, 4.5],
    ['nl_gra', 'De Graafschap', 'GRA', '#2563eb', '#ffffff', 65, 4],
    ['nl_emm', 'FC Emmen', 'EMM', '#dc2626', '#ffffff', 65, 4],
    ['nl_rod', 'Roda JC', 'ROD', '#facc15', '#111827', 65, 4],
    ['nl_vit', 'Vitesse', 'VIT', '#facc15', '#111827', 65, 4],
    ['nl_dor', 'FC Dordrecht', 'DOR', '#16a34a', '#ffffff', 64, 3.5],
    ['nl_den', 'FC Den Bosch', 'DBO', '#2563eb', '#ffffff', 64, 3.5],
    ['nl_hel', 'Helmond Sport', 'HEL', '#dc2626', '#111827', 63, 3],
    ['nl_tel', 'Telstar', 'TEL', '#f8fafc', '#1d4ed8', 63, 3]
  ],
  POR_1: [
    ['pt_scp', 'Sporting CP', 'SCP', '#15803d', '#ffffff', 82, 55],
    ['pt_ben', 'SL Benfica', 'BEN', '#dc2626', '#ffffff', 81, 55],
    ['pt_por', 'FC Porto', 'POR', '#1d4ed8', '#ffffff', 81, 50],
    ['pt_bra', 'SC Braga', 'BRA', '#dc2626', '#ffffff', 77, 25],
    ['pt_vit', 'Vitória SC', 'VIT', '#f8fafc', '#111827', 74, 15],
    ['pt_fam', 'FC Famalicão', 'FAM', '#1d4ed8', '#ffffff', 72, 11],
    ['pt_mor', 'Moreirense FC', 'MOR', '#16a34a', '#ffffff', 71, 9],
    ['pt_cas', 'Casa Pia AC', 'CAS', '#111827', '#ffffff', 71, 9],
    ['pt_rio', 'Rio Ave FC', 'RIO', '#16a34a', '#ffffff', 71, 9],
    ['pt_est', 'Estoril Praia', 'EST', '#facc15', '#1d4ed8', 70, 8],
    ['pt_gil', 'Gil Vicente', 'GIL', '#dc2626', '#1d4ed8', 70, 8],
    ['pt_aro', 'FC Arouca', 'ARO', '#facc15', '#1d4ed8', 69, 7]
  ],
  POR_2: [
    ['pt_ton', 'CD Tondela', 'TON', '#16a34a', '#facc15', 67, 4],
    ['pt_viz', 'FC Vizela', 'VIZ', '#2563eb', '#ffffff', 67, 4],
    ['pt_cha', 'GD Chaves', 'CHA', '#dc2626', '#1d4ed8', 66, 3.8],
    ['pt_mar', 'CS Marítimo', 'MAR', '#16a34a', '#dc2626', 66, 4],
    ['pt_pac', 'Paços de Ferreira', 'PAC', '#facc15', '#16a34a', 66, 3.5],
    ['pt_lei', 'União de Leiria', 'LEI', '#f8fafc', '#dc2626', 65, 3.5],
    ['pt_aca', 'Académico Viseu', 'AVI', '#111827', '#ffffff', 65, 3.2],
    ['pt_tor', 'SCU Torreense', 'TOR', '#1d4ed8', '#dc2626', 65, 3.2],
    ['pt_fei', 'CD Feirense', 'FEI', '#2563eb', '#ffffff', 64, 3],
    ['pt_pen', 'FC Penafiel', 'PEN', '#dc2626', '#111827', 64, 3],
    ['pt_lex', 'Leixões SC', 'LEX', '#dc2626', '#ffffff', 63, 2.8],
    ['pt_maf', 'CD Mafra', 'MAF', '#facc15', '#16a34a', 63, 2.8]
  ],
  BEL_1: [
    ['be_bru', 'Club Brugge', 'BRU', '#1d4ed8', '#111827', 79, 38],
    ['be_and', 'RSC Anderlecht', 'AND', '#7e22ce', '#ffffff', 77, 28],
    ['be_usg', 'Union Saint-Gilloise', 'USG', '#facc15', '#1d4ed8', 77, 26],
    ['be_gnk', 'KRC Genk', 'GNK', '#2563eb', '#ffffff', 76, 24],
    ['be_gnt', 'KAA Gent', 'GNT', '#1d4ed8', '#ffffff', 75, 20],
    ['be_ant', 'Royal Antwerp', 'ANT', '#dc2626', '#ffffff', 75, 20],
    ['be_sta', 'Standard Lutych', 'STA', '#dc2626', '#ffffff', 72, 12],
    ['be_mec', 'KV Mechelen', 'MEC', '#facc15', '#dc2626', 72, 11],
    ['be_cha', 'Sporting Charleroi', 'CHA', '#111827', '#ffffff', 71, 10],
    ['be_cer', 'Cercle Brugge', 'CER', '#16a34a', '#111827', 71, 10],
    ['be_wes', 'KVC Westerlo', 'WES', '#facc15', '#1d4ed8', 70, 9],
    ['be_ohl', 'OH Leuven', 'OHL', '#f8fafc', '#111827', 69, 8]
  ],
  BEL_2: [
    ['be_zwa', 'Zulte Waregem', 'ZWA', '#dc2626', '#16a34a', 67, 5],
    ['be_rwm', 'RWDM', 'RWD', '#dc2626', '#111827', 66, 4.5],
    ['be_bev', 'SK Beveren', 'BEV', '#facc15', '#1d4ed8', 66, 4],
    ['be_lom', 'Lommel SK', 'LOM', '#16a34a', '#ffffff', 65, 4],
    ['be_eup', 'KAS Eupen', 'EUP', '#111827', '#ffffff', 65, 3.8],
    ['be_lie', 'Lierse SK', 'LIE', '#facc15', '#111827', 64, 3.2],
    ['be_pat', 'Patro Eisden', 'PAT', '#7e22ce', '#ffffff', 64, 3.2],
    ['be_dei', 'KMSK Deinze', 'DEI', '#f97316', '#111827', 64, 3],
    ['be_lou', 'RAAL La Louvière', 'LOU', '#16a34a', '#ffffff', 63, 2.8],
    ['be_ser', 'RFC Seraing', 'SER', '#dc2626', '#111827', 63, 2.8],
    ['be_fra', 'Francs Borains', 'FRA', '#16a34a', '#ffffff', 62, 2.5],
    ['be_lok', 'Sporting Lokeren', 'LOK', '#f8fafc', '#111827', 62, 2.5]
  ],
  TUR_1: [
    ['tr_gal', 'Galatasaray SK', 'GAL', '#dc2626', '#facc15', 81, 55],
    ['tr_fen', 'Fenerbahçe SK', 'FEN', '#facc15', '#1e3a8a', 80, 52],
    ['tr_bes', 'Beşiktaş JK', 'BES', '#111827', '#ffffff', 78, 35],
    ['tr_tra', 'Trabzonspor', 'TRA', '#7f1d1d', '#38bdf8', 76, 24],
    ['tr_bas', 'İstanbul Başakşehir', 'BAS', '#f97316', '#1e3a8a', 75, 20],
    ['tr_sam', 'Samsunspor', 'SAM', '#dc2626', '#ffffff', 73, 14],
    ['tr_goz', 'Göztepe SK', 'GOZ', '#facc15', '#dc2626', 73, 13],
    ['tr_kas', 'Kasımpaşa', 'KAS', '#1d4ed8', '#ffffff', 72, 11],
    ['tr_ant', 'Antalyaspor', 'ANT', '#dc2626', '#ffffff', 71, 10],
    ['tr_kon', 'Konyaspor', 'KON', '#16a34a', '#ffffff', 71, 10],
    ['tr_siv', 'Sivasspor', 'SIV', '#dc2626', '#ffffff', 70, 9],
    ['tr_ala', 'Alanyaspor', 'ALA', '#f97316', '#16a34a', 70, 9]
  ],
  TUR_2: [
    ['tr_koc', 'Kocaelispor', 'KOC', '#16a34a', '#111827', 67, 5],
    ['tr_ank', 'MKE Ankaragücü', 'ANK', '#facc15', '#1e3a8a', 67, 5],
    ['tr_kar', 'Fatih Karagümrük', 'KAR', '#dc2626', '#111827', 67, 5],
    ['tr_gen', 'Gençlerbirliği', 'GEN', '#dc2626', '#111827', 66, 4.5],
    ['tr_ist', 'İstanbulspor', 'IST', '#facc15', '#111827', 66, 4],
    ['tr_erz', 'Erzurumspor', 'ERZ', '#2563eb', '#ffffff', 65, 3.8],
    ['tr_pen', 'Pendikspor', 'PEN', '#dc2626', '#ffffff', 65, 3.8],
    ['tr_ban', 'Bandırmaspor', 'BAN', '#7f1d1d', '#ffffff', 65, 3.5],
    ['tr_cor', 'Çorum FK', 'COR', '#dc2626', '#111827', 64, 3.2],
    ['tr_sak', 'Sakaryaspor', 'SAK', '#16a34a', '#111827', 64, 3.2],
    ['tr_bol', 'Boluspor', 'BOL', '#dc2626', '#ffffff', 63, 3],
    ['tr_man', 'Manisa FK', 'MAN', '#111827', '#ffffff', 63, 3]
  ],
  SCO_1: [
    ['sc_cel', 'Celtic FC', 'CEL', '#15803d', '#ffffff', 78, 35],
    ['sc_ran', 'Rangers FC', 'RAN', '#1d4ed8', '#ffffff', 77, 30],
    ['sc_abe', 'Aberdeen FC', 'ABE', '#dc2626', '#ffffff', 72, 10],
    ['sc_hea', 'Heart of Midlothian', 'HEA', '#7f1d1d', '#ffffff', 72, 10],
    ['sc_hib', 'Hibernian FC', 'HIB', '#16a34a', '#ffffff', 71, 9],
    ['sc_dun', 'Dundee United', 'DUN', '#f97316', '#111827', 70, 7],
    ['sc_mot', 'Motherwell FC', 'MOT', '#facc15', '#7f1d1d', 69, 6],
    ['sc_kil', 'Kilmarnock FC', 'KIL', '#2563eb', '#ffffff', 69, 6],
    ['sc_stm', 'St Mirren', 'STM', '#111827', '#ffffff', 69, 6],
    ['sc_dde', 'Dundee FC', 'DDE', '#1e3a8a', '#ffffff', 68, 5.5],
    ['sc_ros', 'Ross County', 'ROS', '#1e3a8a', '#ffffff', 67, 5],
    ['sc_stj', 'St Johnstone', 'STJ', '#2563eb', '#ffffff', 67, 5]
  ],
  SCO_2: [
    ['sc_fal', 'Falkirk FC', 'FAL', '#1e3a8a', '#ffffff', 65, 3],
    ['sc_liv', 'Livingston FC', 'LIV', '#facc15', '#111827', 65, 3],
    ['sc_ayr', 'Ayr United', 'AYR', '#111827', '#ffffff', 64, 2.5],
    ['sc_par', 'Partick Thistle', 'PAR', '#facc15', '#dc2626', 64, 2.5],
    ['sc_rai', 'Raith Rovers', 'RAI', '#1e3a8a', '#ffffff', 63, 2.2],
    ['sc_qpa', 'Queen\'s Park', 'QPA', '#111827', '#ffffff', 63, 2.2],
    ['sc_mor', 'Greenock Morton', 'MOR', '#2563eb', '#ffffff', 62, 2],
    ['sc_dunf', 'Dunfermline', 'DNF', '#111827', '#ffffff', 62, 2],
    ['sc_ham', 'Hamilton Academical', 'HAM', '#dc2626', '#ffffff', 62, 2],
    ['sc_air', 'Airdrieonians', 'AIR', '#f8fafc', '#dc2626', 61, 1.8],
    ['sc_inv', 'Inverness CT', 'INV', '#dc2626', '#1d4ed8', 61, 1.8],
    ['sc_arb', 'Arbroath FC', 'ARB', '#7f1d1d', '#ffffff', 60, 1.5]
  ],
  AUT_1: [
    ['at_sal', 'RB Salzburg', 'SAL', '#dc2626', '#ffffff', 78, 38],
    ['at_stu', 'SK Sturm Graz', 'STU', '#111827', '#ffffff', 76, 22],
    ['at_rap', 'SK Rapid Vídeň', 'RAP', '#15803d', '#ffffff', 75, 18],
    ['at_aus', 'FK Austria Vídeň', 'AUS', '#7e22ce', '#ffffff', 74, 15],
    ['at_las', 'LASK Linz', 'LAS', '#111827', '#ffffff', 74, 15],
    ['at_wac', 'Wolfsberger AC', 'WAC', '#111827', '#ffffff', 72, 10],
    ['at_har', 'TSV Hartberg', 'HAR', '#2563eb', '#ffffff', 70, 7],
    ['at_bwl', 'Blau-Weiß Linz', 'BWL', '#2563eb', '#ffffff', 70, 7],
    ['at_kla', 'Austria Klagenfurt', 'KLA', '#7e22ce', '#ffffff', 69, 6],
    ['at_wsg', 'WSG Tirol', 'WSG', '#16a34a', '#ffffff', 68, 5.5],
    ['at_alt', 'SCR Altach', 'ALT', '#111827', '#ffffff', 68, 5.5],
    ['at_gak', 'Grazer AK', 'GAK', '#dc2626', '#ffffff', 68, 5.5]
  ],
  AUT_2: [
    ['at_adm', 'Admira Wacker', 'ADM', '#111827', '#dc2626', 66, 3.5],
    ['at_rie', 'SV Ried', 'RIE', '#16a34a', '#111827', 66, 3.5],
    ['at_stp', 'SKN St. Pölten', 'STP', '#facc15', '#1d4ed8', 65, 3],
    ['at_vie', 'First Vienna FC', 'VIE', '#facc15', '#1d4ed8', 65, 3],
    ['at_lus', 'Austria Lustenau', 'LUS', '#16a34a', '#ffffff', 64, 2.8],
    ['at_fac', 'FAC Wien', 'FAC', '#2563eb', '#ffffff', 64, 2.5],
    ['at_kap', 'Kapfenberger SV', 'KAP', '#dc2626', '#ffffff', 63, 2.2],
    ['at_ams', 'SKU Amstetten', 'AMS', '#2563eb', '#ffffff', 63, 2.2],
    ['at_bre', 'SW Bregenz', 'BRE', '#111827', '#ffffff', 63, 2],
    ['at_hor', 'SV Horn', 'HOR', '#2563eb', '#ffffff', 62, 1.8],
    ['at_laf', 'SV Lafnitz', 'LAF', '#facc15', '#1d4ed8', 62, 1.8],
    ['at_voi', 'ASK Voitsberg', 'VOI', '#111827', '#facc15', 61, 1.6]
  ],
  SUI_1: [
    ['ch_yb', 'BSC Young Boys', 'YB', '#facc15', '#111827', 76, 25],
    ['ch_bas', 'FC Basilej', 'BAS', '#dc2626', '#1d4ed8', 75, 22],
    ['ch_lug', 'FC Lugano', 'LUG', '#111827', '#ffffff', 75, 18],
    ['ch_ser', 'Servette FC', 'SER', '#7f1d1d', '#ffffff', 74, 16],
    ['ch_zur', 'FC Curych', 'ZUR', '#f8fafc', '#2563eb', 74, 15],
    ['ch_stg', 'FC St. Gallen', 'STG', '#16a34a', '#ffffff', 73, 13],
    ['ch_luz', 'FC Luzern', 'LUZ', '#2563eb', '#ffffff', 72, 12],
    ['ch_lau', 'FC Lausanne-Sport', 'LAU', '#2563eb', '#ffffff', 71, 10],
    ['ch_sio', 'FC Sion', 'SIO', '#dc2626', '#ffffff', 70, 9],
    ['ch_gcz', 'Grasshopper Curych', 'GCZ', '#2563eb', '#ffffff', 70, 9],
    ['ch_win', 'FC Winterthur', 'WIN', '#dc2626', '#ffffff', 69, 7],
    ['ch_yve', 'Yverdon Sport', 'YVE', '#16a34a', '#ffffff', 68, 6.5]
  ],
  SUI_2: [
    ['ch_thu', 'FC Thun', 'THU', '#dc2626', '#ffffff', 67, 4.5],
    ['ch_aar', 'FC Aarau', 'AAR', '#111827', '#dc2626', 66, 4],
    ['ch_eto', 'Étoile Carouge', 'ETO', '#2563eb', '#ffffff', 65, 3.2],
    ['ch_slo', 'Stade Lausanne', 'SLO', '#dc2626', '#ffffff', 65, 3.2],
    ['ch_xam', 'Neuchâtel Xamax', 'XAM', '#dc2626', '#111827', 65, 3.2],
    ['ch_vad', 'FC Vaduz', 'VAD', '#dc2626', '#ffffff', 64, 3],
    ['ch_wil', 'FC Wil 1900', 'WIL', '#111827', '#ffffff', 64, 2.8],
    ['ch_bel', 'AC Bellinzona', 'BEL', '#7f1d1d', '#ffffff', 63, 2.5],
    ['ch_sch', 'FC Schaffhausen', 'SCH', '#facc15', '#111827', 63, 2.5],
    ['ch_nyo', 'Stade Nyonnais', 'NYO', '#facc15', '#111827', 62, 2],
    ['ch_kri', 'SC Kriens', 'KRI', '#16a34a', '#ffffff', 61, 1.8],
    ['ch_bie', 'FC Biel-Bienne', 'BIE', '#dc2626', '#ffffff', 61, 1.8]
  ],
  POL_1: [
    ['pl_leg', 'Legia Varšava', 'LEG', '#15803d', '#ffffff', 75, 18],
    ['pl_lec', 'Lech Poznań', 'LEC', '#1d4ed8', '#ffffff', 75, 17],
    ['pl_rak', 'Raków Częstochowa', 'RAK', '#dc2626', '#1e3a8a', 75, 16],
    ['pl_jag', 'Jagiellonia Białystok', 'JAG', '#facc15', '#dc2626', 74, 14],
    ['pl_pog', 'Pogoń Szczecin', 'POG', '#7f1d1d', '#1e3a8a', 73, 12],
    ['pl_cra', 'Cracovia Krakov', 'CRA', '#dc2626', '#ffffff', 72, 10],
    ['pl_gor', 'Górnik Zabrze', 'GOR', '#f8fafc', '#1d4ed8', 72, 10],
    ['pl_wid', 'Widzew Łódź', 'WID', '#dc2626', '#ffffff', 71, 9],
    ['pl_pia', 'Piast Gliwice', 'PIA', '#dc2626', '#1d4ed8', 70, 8],
    ['pl_zag', 'Zagłębie Lubin', 'ZAG', '#f97316', '#ffffff', 70, 8],
    ['pl_sla', 'Śląsk Wrocław', 'SLA', '#16a34a', '#ffffff', 70, 8],
    ['pl_kor', 'Korona Kielce', 'KOR', '#facc15', '#dc2626', 69, 7]
  ],
  POL_2: [
    ['pl_wis', 'Wisła Krakov', 'WIS', '#dc2626', '#1d4ed8', 68, 5],
    ['pl_ark', 'Arka Gdynia', 'ARK', '#facc15', '#1d4ed8', 67, 4.5],
    ['pl_ter', 'Bruk-Bet Termalica', 'TER', '#f97316', '#1d4ed8', 67, 4.2],
    ['pl_mie', 'Miedź Legnica', 'MIE', '#1d4ed8', '#16a34a', 66, 3.8],
    ['pl_ruc', 'Ruch Chorzów', 'RUC', '#2563eb', '#ffffff', 66, 4],
    ['pl_plo', 'Wisła Płock', 'PLO', '#2563eb', '#ffffff', 66, 3.8],
    ['pl_lks', 'ŁKS Łódź', 'LKS', '#f8fafc', '#dc2626', 65, 3.5],
    ['pl_pol', 'Polonia Varšava', 'POL', '#111827', '#dc2626', 65, 3.5],
    ['pl_tyc', 'GKS Tychy', 'TYC', '#16a34a', '#111827', 64, 3],
    ['pl_zpr', 'Znicz Pruszków', 'ZPR', '#facc15', '#dc2626', 63, 2.5],
    ['pl_odr', 'Odra Opole', 'ODR', '#1d4ed8', '#dc2626', 63, 2.5],
    ['pl_war', 'Warta Poznań', 'WAR', '#16a34a', '#ffffff', 63, 2.5]
  ],
  GRE_1: [
    ['gr_oly', 'Olympiakos Pireus', 'OLY', '#dc2626', '#ffffff', 79, 36],
    ['gr_pao', 'Panathinaikos', 'PAO', '#15803d', '#ffffff', 78, 30],
    ['gr_aek', 'AEK Athény', 'AEK', '#facc15', '#111827', 78, 28],
    ['gr_pak', 'PAOK Soluň', 'PAK', '#111827', '#ffffff', 78, 28],
    ['gr_ari', 'Aris Soluň', 'ARI', '#facc15', '#111827', 74, 14],
    ['gr_ast', 'Asteras Tripolis', 'AST', '#facc15', '#1d4ed8', 71, 8],
    ['gr_ofi', 'OFI Kréta', 'OFI', '#111827', '#ffffff', 71, 8],
    ['gr_atr', 'Atromitos', 'ATR', '#2563eb', '#ffffff', 70, 7],
    ['gr_pan', 'Panetolikos', 'PAN', '#facc15', '#1d4ed8', 70, 7],
    ['gr_vol', 'Volos NFC', 'VOL', '#dc2626', '#1d4ed8', 69, 6],
    ['gr_lev', 'Levadiakos', 'LEV', '#16a34a', '#2563eb', 68, 5.5],
    ['gr_lam', 'PAS Lamia', 'LAM', '#2563eb', '#ffffff', 68, 5.5]
  ],
  GRE_2: [
    ['gr_ael', 'AE Larissa', 'AEL', '#7f1d1d', '#ffffff', 66, 3.5],
    ['gr_ira', 'Iraklis Soluň', 'IRA', '#2563eb', '#ffffff', 66, 3.5],
    ['gr_kif', 'Kifisia FC', 'KIF', '#1d4ed8', '#ffffff', 65, 3],
    ['gr_kal', 'Kalamata FC', 'KAL', '#111827', '#ffffff', 65, 3],
    ['gr_pas', 'PAS Giannina', 'PAS', '#2563eb', '#ffffff', 65, 3],
    ['gr_pnn', 'Panionios', 'PNN', '#dc2626', '#1d4ed8', 65, 3],
    ['gr_cha', 'Chania FC', 'CHA', '#2563eb', '#ffffff', 64, 2.5],
    ['gr_mac', 'Makedonikos', 'MAC', '#16a34a', '#ffffff', 63, 2.2],
    ['gr_ega', 'Egaleo FC', 'EGA', '#2563eb', '#ffffff', 63, 2.2],
    ['gr_nik', 'Niki Volos', 'NIK', '#2563eb', '#ffffff', 63, 2.2],
    ['gr_ili', 'Ilioupoli', 'ILI', '#dc2626', '#2563eb', 62, 2],
    ['gr_kav', 'AO Kavala', 'KAV', '#2563eb', '#ffffff', 62, 2]
  ]
};

// Curated marquee players for realism & fun transfer hunting
export const STAR_PLAYERS = {
  cz_sla: [
    { name: 'Tomáš Chorý', pos: 'ST', age: 29, ovr: 78, pot: 78, nat: 'CZ', flag: '🇨🇿' },
    { name: 'Lukáš Provod', pos: 'CAM', age: 27, ovr: 79, pot: 80, nat: 'CZ', flag: '🇨🇿' },
    { name: 'El Hadji Malick Diouf', pos: 'LB', age: 20, ovr: 77, pot: 85, nat: 'INT', flag: '🌍' },
    { name: 'Oscar Dorley', pos: 'CDM', age: 26, ovr: 78, pot: 80, nat: 'INT', flag: '🌍' }
  ],
  cz_spa: [
    { name: 'Veljko Birmančević', pos: 'LW', age: 26, ovr: 79, pot: 81, nat: 'INT', flag: '🌍' },
    { name: 'Lukáš Haraslín', pos: 'RW', age: 28, ovr: 79, pot: 80, nat: 'INT', flag: '🌍' },
    { name: 'Martin Vitík', pos: 'CB', age: 21, ovr: 77, pot: 85, nat: 'CZ', flag: '🇨🇿' },
    { name: 'Peter Vindahl', pos: 'GK', age: 26, ovr: 77, pot: 80, nat: 'INT', flag: '🌍' }
  ],
  cz_plz: [
    { name: 'Pavel Šulc', pos: 'CAM', age: 24, ovr: 78, pot: 84, nat: 'CZ', flag: '🇨🇿' },
    { name: 'Rafiu Durosinmi', pos: 'ST', age: 22, ovr: 75, pot: 83, nat: 'INT', flag: '🌍' },
    { name: 'Lukáš Červ', pos: 'CM', age: 23, ovr: 75, pot: 81, nat: 'CZ', flag: '🇨🇿' }
  ],
  cz_ban: [
    { name: 'Ewerton', pos: 'LW', age: 27, ovr: 76, pot: 77, nat: 'INT', flag: '🌍' },
    { name: 'Matěj Šín', pos: 'CAM', age: 20, ovr: 72, pot: 83, nat: 'CZ', flag: '🇨🇿' }
  ],
  en_mci: [
    { name: 'Erling Haaland', pos: 'ST', age: 24, ovr: 91, pot: 94, nat: 'INT', flag: '🌍' },
    { name: 'Rodri', pos: 'CDM', age: 28, ovr: 91, pot: 91, nat: 'ESP', flag: '🇪🇸' },
    { name: 'Phil Foden', pos: 'CAM', age: 24, ovr: 88, pot: 91, nat: 'ENG', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' }
  ],
  en_ars: [
    { name: 'Bukayo Saka', pos: 'RW', age: 23, ovr: 88, pot: 92, nat: 'ENG', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
    { name: 'Martin Ødegaard', pos: 'CAM', age: 26, ovr: 89, pot: 90, nat: 'INT', flag: '🌍' },
    { name: 'William Saliba', pos: 'CB', age: 23, ovr: 88, pot: 92, nat: 'FRA', flag: '🇫🇷' }
  ],
  en_liv: [
    { name: 'Mohamed Salah', pos: 'RW', age: 32, ovr: 89, pot: 89, nat: 'INT', flag: '🌍' },
    { name: 'Virgil van Dijk', pos: 'CB', age: 33, ovr: 89, pot: 89, nat: 'INT', flag: '🌍' },
    { name: 'Alexis Mac Allister', pos: 'CM', age: 26, ovr: 86, pot: 88, nat: 'INT', flag: '🌍' }
  ],
  en_che: [
    { name: 'Cole Palmer', pos: 'CAM', age: 22, ovr: 87, pot: 92, nat: 'ENG', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
    { name: 'Moisés Caicedo', pos: 'CDM', age: 23, ovr: 84, pot: 89, nat: 'INT', flag: '🌍' }
  ],
  es_rma: [
    { name: 'Kylian Mbappé', pos: 'ST', age: 26, ovr: 91, pot: 94, nat: 'FRA', flag: '🇫🇷' },
    { name: 'Vinícius Júnior', pos: 'LW', age: 24, ovr: 90, pot: 93, nat: 'INT', flag: '🌍' },
    { name: 'Jude Bellingham', pos: 'CAM', age: 21, ovr: 90, pot: 94, nat: 'ENG', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' }
  ],
  es_bar: [
    { name: 'Lamine Yamal', pos: 'RW', age: 17, ovr: 85, pot: 95, nat: 'ESP', flag: '🇪🇸' },
    { name: 'Pedri', pos: 'CM', age: 22, ovr: 87, pot: 92, nat: 'ESP', flag: '🇪🇸' },
    { name: 'Robert Lewandowski', pos: 'ST', age: 36, ovr: 88, pot: 88, nat: 'INT', flag: '🌍' }
  ],
  de_bay: [
    { name: 'Harry Kane', pos: 'ST', age: 31, ovr: 90, pot: 90, nat: 'ENG', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
    { name: 'Jamal Musiala', pos: 'CAM', age: 21, ovr: 88, pot: 94, nat: 'GER', flag: '🇩🇪' },
    { name: 'Joshua Kimmich', pos: 'CDM', age: 29, ovr: 87, pot: 87, nat: 'GER', flag: '🇩🇪' }
  ],
  de_lev: [
    { name: 'Florian Wirtz', pos: 'CAM', age: 21, ovr: 89, pot: 94, nat: 'GER', flag: '🇩🇪' },
    { name: 'Patrik Schick', pos: 'ST', age: 28, ovr: 82, pot: 82, nat: 'CZ', flag: '🇨🇿' },
    { name: 'Matěj Kovář', pos: 'GK', age: 24, ovr: 78, pot: 84, nat: 'CZ', flag: '🇨🇿' }
  ],
  it_int: [
    { name: 'Lautaro Martínez', pos: 'ST', age: 27, ovr: 89, pot: 90, nat: 'INT', flag: '🌍' },
    { name: 'Nicolò Barella', pos: 'CM', age: 27, ovr: 87, pot: 88, nat: 'ITA', flag: '🇮🇹' }
  ],
  fr_psg: [
    { name: 'Ousmane Dembélé', pos: 'RW', age: 27, ovr: 87, pot: 88, nat: 'FRA', flag: '🇫🇷' },
    { name: 'Vitinha', pos: 'CM', age: 24, ovr: 86, pot: 90, nat: 'INT', flag: '🌍' },
    { name: 'Warren Zaïre-Emery', pos: 'CM', age: 18, ovr: 81, pot: 91, nat: 'FRA', flag: '🇫🇷' }
  ]
};

export const FORMATIONS = {
  // === 4 OBRÁNCI (26) ===
  '4-3-3': {
    name: '4-3-3 Útočná',
    slots: [
      { role: 'GK', x: 50, y: 90 },
      { role: 'LB', x: 15, y: 72 }, { role: 'CB', x: 38, y: 75 }, { role: 'CB', x: 62, y: 75 }, { role: 'RB', x: 85, y: 72 },
      { role: 'CM', x: 26, y: 48 }, { role: 'CAM', x: 50, y: 38 }, { role: 'CM', x: 74, y: 48 },
      { role: 'LW', x: 18, y: 22 }, { role: 'ST', x: 50, y: 15 }, { role: 'RW', x: 82, y: 22 }
    ]
  },
  '4-3-3-flat': {
    name: '4-3-3 Klasická (Plochá)',
    slots: [
      { role: 'GK', x: 50, y: 90 },
      { role: 'LB', x: 15, y: 73 }, { role: 'CB', x: 38, y: 76 }, { role: 'CB', x: 62, y: 76 }, { role: 'RB', x: 85, y: 73 },
      { role: 'CM', x: 24, y: 49 }, { role: 'CM', x: 50, y: 49 }, { role: 'CM', x: 76, y: 49 },
      { role: 'LW', x: 18, y: 22 }, { role: 'ST', x: 50, y: 15 }, { role: 'RW', x: 82, y: 22 }
    ]
  },
  '4-3-3-hold': {
    name: '4-3-3 Stahovací (1 DZ)',
    slots: [
      { role: 'GK', x: 50, y: 90 },
      { role: 'LB', x: 15, y: 73 }, { role: 'CB', x: 38, y: 76 }, { role: 'CB', x: 62, y: 76 }, { role: 'RB', x: 85, y: 73 },
      { role: 'CM', x: 28, y: 45 }, { role: 'CDM', x: 50, y: 57 }, { role: 'CM', x: 72, y: 45 },
      { role: 'LW', x: 18, y: 22 }, { role: 'ST', x: 50, y: 15 }, { role: 'RW', x: 82, y: 22 }
    ]
  },
  '4-3-3-def': {
    name: '4-3-3 Obranná (2 DZ)',
    slots: [
      { role: 'GK', x: 50, y: 90 },
      { role: 'LB', x: 15, y: 74 }, { role: 'CB', x: 38, y: 77 }, { role: 'CB', x: 62, y: 77 }, { role: 'RB', x: 85, y: 74 },
      { role: 'CDM', x: 34, y: 56 }, { role: 'CDM', x: 66, y: 56 }, { role: 'CM', x: 50, y: 42 },
      { role: 'LW', x: 18, y: 24 }, { role: 'ST', x: 50, y: 15 }, { role: 'RW', x: 82, y: 24 }
    ]
  },
  '4-3-3-f9': {
    name: '4-3-3 Falešná 9',
    slots: [
      { role: 'GK', x: 50, y: 90 },
      { role: 'LB', x: 15, y: 73 }, { role: 'CB', x: 38, y: 76 }, { role: 'CB', x: 62, y: 76 }, { role: 'RB', x: 85, y: 73 },
      { role: 'CM', x: 28, y: 46 }, { role: 'CDM', x: 50, y: 58 }, { role: 'CM', x: 72, y: 46 },
      { role: 'LW', x: 18, y: 20 }, { role: 'CAM', x: 50, y: 26 }, { role: 'RW', x: 82, y: 20 }
    ]
  },
  '4-2-3-1': {
    name: '4-2-3-1 Moderní (Široká)',
    slots: [
      { role: 'GK', x: 50, y: 90 },
      { role: 'LB', x: 15, y: 74 }, { role: 'CB', x: 38, y: 77 }, { role: 'CB', x: 62, y: 77 }, { role: 'RB', x: 85, y: 74 },
      { role: 'CDM', x: 36, y: 57 }, { role: 'CDM', x: 64, y: 57 },
      { role: 'LW', x: 16, y: 34 }, { role: 'CAM', x: 50, y: 36 }, { role: 'RW', x: 84, y: 34 },
      { role: 'ST', x: 50, y: 14 }
    ]
  },
  '4-2-3-1-nar': {
    name: '4-2-3-1 Úzká (3 OZ)',
    slots: [
      { role: 'GK', x: 50, y: 90 },
      { role: 'LB', x: 15, y: 74 }, { role: 'CB', x: 38, y: 77 }, { role: 'CB', x: 62, y: 77 }, { role: 'RB', x: 85, y: 74 },
      { role: 'CDM', x: 36, y: 57 }, { role: 'CDM', x: 64, y: 57 },
      { role: 'CAM', x: 26, y: 35 }, { role: 'CAM', x: 50, y: 36 }, { role: 'CAM', x: 74, y: 35 },
      { role: 'ST', x: 50, y: 14 }
    ]
  },
  '4-2-2-2': {
    name: '4-2-2-2 (Dva podhroty)',
    slots: [
      { role: 'GK', x: 50, y: 90 },
      { role: 'LB', x: 15, y: 74 }, { role: 'CB', x: 38, y: 77 }, { role: 'CB', x: 62, y: 77 }, { role: 'RB', x: 85, y: 74 },
      { role: 'CDM', x: 36, y: 56 }, { role: 'CDM', x: 64, y: 56 },
      { role: 'CAM', x: 24, y: 36 }, { role: 'CAM', x: 76, y: 36 },
      { role: 'ST', x: 36, y: 16 }, { role: 'ST', x: 64, y: 16 }
    ]
  },
  '4-2-2-2-w': {
    name: '4-2-2-2 Křídelní',
    slots: [
      { role: 'GK', x: 50, y: 90 },
      { role: 'LB', x: 15, y: 74 }, { role: 'CB', x: 38, y: 77 }, { role: 'CB', x: 62, y: 77 }, { role: 'RB', x: 85, y: 74 },
      { role: 'CDM', x: 36, y: 56 }, { role: 'CDM', x: 64, y: 56 },
      { role: 'LW', x: 15, y: 34 }, { role: 'RW', x: 85, y: 34 },
      { role: 'ST', x: 36, y: 16 }, { role: 'ST', x: 64, y: 16 }
    ]
  },
  '4-2-1-3': {
    name: '4-2-1-3 (2 DZ + Desítka)',
    slots: [
      { role: 'GK', x: 50, y: 90 },
      { role: 'LB', x: 15, y: 74 }, { role: 'CB', x: 38, y: 77 }, { role: 'CB', x: 62, y: 77 }, { role: 'RB', x: 85, y: 74 },
      { role: 'CDM', x: 35, y: 57 }, { role: 'CDM', x: 65, y: 57 },
      { role: 'CAM', x: 50, y: 39 },
      { role: 'LW', x: 18, y: 22 }, { role: 'ST', x: 50, y: 14 }, { role: 'RW', x: 82, y: 22 }
    ]
  },
  '4-2-4': {
    name: '4-2-4 Vabank',
    slots: [
      { role: 'GK', x: 50, y: 90 },
      { role: 'LB', x: 15, y: 74 }, { role: 'CB', x: 38, y: 77 }, { role: 'CB', x: 62, y: 77 }, { role: 'RB', x: 85, y: 74 },
      { role: 'CM', x: 36, y: 50 }, { role: 'CM', x: 64, y: 50 },
      { role: 'LW', x: 14, y: 24 }, { role: 'ST', x: 38, y: 16 }, { role: 'ST', x: 62, y: 16 }, { role: 'RW', x: 86, y: 24 }
    ]
  },
  '4-4-2': {
    name: '4-4-2 Klasická',
    slots: [
      { role: 'GK', x: 50, y: 90 },
      { role: 'LB', x: 15, y: 73 }, { role: 'CB', x: 38, y: 76 }, { role: 'CB', x: 62, y: 76 }, { role: 'RB', x: 85, y: 73 },
      { role: 'LW', x: 15, y: 46 }, { role: 'CM', x: 38, y: 50 }, { role: 'CM', x: 62, y: 50 }, { role: 'RW', x: 85, y: 46 },
      { role: 'ST', x: 37, y: 18 }, { role: 'ST', x: 63, y: 18 }
    ]
  },
  '4-4-2-hold': {
    name: '4-4-2 Obranná (2 DZ)',
    slots: [
      { role: 'GK', x: 50, y: 90 },
      { role: 'LB', x: 15, y: 74 }, { role: 'CB', x: 38, y: 77 }, { role: 'CB', x: 62, y: 77 }, { role: 'RB', x: 85, y: 74 },
      { role: 'LW', x: 15, y: 46 }, { role: 'CDM', x: 38, y: 55 }, { role: 'CDM', x: 62, y: 55 }, { role: 'RW', x: 85, y: 46 },
      { role: 'ST', x: 37, y: 18 }, { role: 'ST', x: 63, y: 18 }
    ]
  },
  '4-4-2-dia': {
    name: '4-4-2 Diamant (Úzký)',
    slots: [
      { role: 'GK', x: 50, y: 90 },
      { role: 'LB', x: 15, y: 73 }, { role: 'CB', x: 38, y: 76 }, { role: 'CB', x: 62, y: 76 }, { role: 'RB', x: 85, y: 73 },
      { role: 'CDM', x: 50, y: 58 }, { role: 'CM', x: 28, y: 46 }, { role: 'CM', x: 72, y: 46 }, { role: 'CAM', x: 50, y: 33 },
      { role: 'ST', x: 36, y: 16 }, { role: 'ST', x: 64, y: 16 }
    ]
  },
  '4-1-2-1-2-w': {
    name: '4-1-2-1-2 Široký diamant',
    slots: [
      { role: 'GK', x: 50, y: 90 },
      { role: 'LB', x: 15, y: 73 }, { role: 'CB', x: 38, y: 76 }, { role: 'CB', x: 62, y: 76 }, { role: 'RB', x: 85, y: 73 },
      { role: 'CDM', x: 50, y: 59 }, { role: 'LW', x: 14, y: 44 }, { role: 'RW', x: 86, y: 44 }, { role: 'CAM', x: 50, y: 33 },
      { role: 'ST', x: 36, y: 16 }, { role: 'ST', x: 64, y: 16 }
    ]
  },
  '4-4-1-1': {
    name: '4-4-1-1 Podhrotová',
    slots: [
      { role: 'GK', x: 50, y: 90 },
      { role: 'LB', x: 15, y: 74 }, { role: 'CB', x: 38, y: 77 }, { role: 'CB', x: 62, y: 77 }, { role: 'RB', x: 85, y: 74 },
      { role: 'LW', x: 14, y: 47 }, { role: 'CM', x: 38, y: 51 }, { role: 'CM', x: 62, y: 51 }, { role: 'RW', x: 86, y: 47 },
      { role: 'CAM', x: 50, y: 31 }, { role: 'ST', x: 50, y: 14 }
    ]
  },
  '4-4-1-1-att': {
    name: '4-4-1-1 Útočná',
    slots: [
      { role: 'GK', x: 50, y: 90 },
      { role: 'LB', x: 15, y: 73 }, { role: 'CB', x: 38, y: 76 }, { role: 'CB', x: 62, y: 76 }, { role: 'RB', x: 85, y: 73 },
      { role: 'LW', x: 14, y: 40 }, { role: 'CM', x: 38, y: 48 }, { role: 'CM', x: 62, y: 48 }, { role: 'RW', x: 86, y: 40 },
      { role: 'CAM', x: 50, y: 29 }, { role: 'ST', x: 50, y: 14 }
    ]
  },
  '4-1-4-1': {
    name: '4-1-4-1 Kompaktní',
    slots: [
      { role: 'GK', x: 50, y: 90 },
      { role: 'LB', x: 15, y: 74 }, { role: 'CB', x: 38, y: 77 }, { role: 'CB', x: 62, y: 77 }, { role: 'RB', x: 85, y: 74 },
      { role: 'CDM', x: 50, y: 59 },
      { role: 'LW', x: 14, y: 39 }, { role: 'CM', x: 38, y: 42 }, { role: 'CM', x: 62, y: 42 }, { role: 'RW', x: 86, y: 39 },
      { role: 'ST', x: 50, y: 15 }
    ]
  },
  '4-1-3-2': {
    name: '4-1-3-2 Přechodová',
    slots: [
      { role: 'GK', x: 50, y: 90 },
      { role: 'LB', x: 15, y: 74 }, { role: 'CB', x: 38, y: 77 }, { role: 'CB', x: 62, y: 77 }, { role: 'RB', x: 85, y: 74 },
      { role: 'CDM', x: 50, y: 58 },
      { role: 'LW', x: 16, y: 40 }, { role: 'CM', x: 50, y: 42 }, { role: 'RW', x: 84, y: 40 },
      { role: 'ST', x: 36, y: 17 }, { role: 'ST', x: 64, y: 17 }
    ]
  },
  '4-1-3-2-def': {
    name: '4-1-3-2 Protiútok',
    slots: [
      { role: 'GK', x: 50, y: 90 },
      { role: 'LB', x: 15, y: 75 }, { role: 'CB', x: 38, y: 78 }, { role: 'CB', x: 62, y: 78 }, { role: 'RB', x: 85, y: 75 },
      { role: 'CDM', x: 50, y: 61 },
      { role: 'CM', x: 24, y: 46 }, { role: 'CAM', x: 50, y: 38 }, { role: 'CM', x: 76, y: 46 },
      { role: 'ST', x: 36, y: 17 }, { role: 'ST', x: 64, y: 17 }
    ]
  },
  '4-3-1-2': {
    name: '4-3-1-2 Středová',
    slots: [
      { role: 'GK', x: 50, y: 90 },
      { role: 'LB', x: 15, y: 73 }, { role: 'CB', x: 38, y: 76 }, { role: 'CB', x: 62, y: 76 }, { role: 'RB', x: 85, y: 73 },
      { role: 'CM', x: 26, y: 52 }, { role: 'CDM', x: 50, y: 55 }, { role: 'CM', x: 74, y: 52 },
      { role: 'CAM', x: 50, y: 34 },
      { role: 'ST', x: 36, y: 16 }, { role: 'ST', x: 64, y: 16 }
    ]
  },
  '4-3-2-1': {
    name: '4-3-2-1 Vánoční stromeček',
    slots: [
      { role: 'GK', x: 50, y: 90 },
      { role: 'LB', x: 15, y: 74 }, { role: 'CB', x: 38, y: 77 }, { role: 'CB', x: 62, y: 77 }, { role: 'RB', x: 85, y: 74 },
      { role: 'CM', x: 25, y: 52 }, { role: 'CDM', x: 50, y: 56 }, { role: 'CM', x: 75, y: 52 },
      { role: 'CAM', x: 32, y: 31 }, { role: 'CAM', x: 68, y: 31 },
      { role: 'ST', x: 50, y: 14 }
    ]
  },
  '4-5-1': {
    name: '4-5-1 (Dvě desítky)',
    slots: [
      { role: 'GK', x: 50, y: 90 },
      { role: 'LB', x: 15, y: 74 }, { role: 'CB', x: 38, y: 77 }, { role: 'CB', x: 62, y: 77 }, { role: 'RB', x: 85, y: 74 },
      { role: 'LW', x: 13, y: 45 }, { role: 'CM', x: 50, y: 53 }, { role: 'RW', x: 87, y: 45 },
      { role: 'CAM', x: 33, y: 33 }, { role: 'CAM', x: 67, y: 33 },
      { role: 'ST', x: 50, y: 14 }
    ]
  },
  '4-5-1-flat': {
    name: '4-5-1 Plochá (Defenzivní)',
    slots: [
      { role: 'GK', x: 50, y: 90 },
      { role: 'LB', x: 15, y: 75 }, { role: 'CB', x: 38, y: 78 }, { role: 'CB', x: 62, y: 78 }, { role: 'RB', x: 85, y: 75 },
      { role: 'LW', x: 12, y: 49 }, { role: 'CM', x: 31, y: 51 }, { role: 'CDM', x: 50, y: 55 }, { role: 'CM', x: 69, y: 51 }, { role: 'RW', x: 88, y: 49 },
      { role: 'ST', x: 50, y: 16 }
    ]
  },
  '4-1-2-3': {
    name: '4-1-2-3 Vysoký presink',
    slots: [
      { role: 'GK', x: 50, y: 90 },
      { role: 'LB', x: 15, y: 70 }, { role: 'CB', x: 38, y: 74 }, { role: 'CB', x: 62, y: 74 }, { role: 'RB', x: 85, y: 70 },
      { role: 'CDM', x: 50, y: 57 }, { role: 'CM', x: 32, y: 41 }, { role: 'CM', x: 68, y: 41 },
      { role: 'LW', x: 18, y: 20 }, { role: 'ST', x: 50, y: 14 }, { role: 'RW', x: 82, y: 20 }
    ]
  },
  '4-3-3-asym': {
    name: '4-3-3 Asymetrická',
    slots: [
      { role: 'GK', x: 50, y: 90 },
      { role: 'LB', x: 15, y: 72 }, { role: 'CB', x: 38, y: 76 }, { role: 'CB', x: 62, y: 76 }, { role: 'RB', x: 85, y: 74 },
      { role: 'CDM', x: 40, y: 56 }, { role: 'CM', x: 68, y: 48 }, { role: 'CAM', x: 36, y: 36 },
      { role: 'LW', x: 16, y: 22 }, { role: 'ST', x: 52, y: 15 }, { role: 'RW', x: 84, y: 26 }
    ]
  },

  // === 3 OBRÁNCI (9) ===
  '3-4-2-1': {
    name: '3-4-2-1 (Sparta styl)',
    slots: [
      { role: 'GK', x: 50, y: 90 },
      { role: 'CB', x: 24, y: 75 }, { role: 'CB', x: 50, y: 77 }, { role: 'CB', x: 76, y: 75 },
      { role: 'LB', x: 13, y: 50 }, { role: 'CM', x: 38, y: 54 }, { role: 'CM', x: 62, y: 54 }, { role: 'RB', x: 87, y: 50 },
      { role: 'LW', x: 30, y: 30 }, { role: 'RW', x: 70, y: 30 },
      { role: 'ST', x: 50, y: 14 }
    ]
  },
  '3-5-2': {
    name: '3-5-2 Křídelní',
    slots: [
      { role: 'GK', x: 50, y: 90 },
      { role: 'CB', x: 24, y: 75 }, { role: 'CB', x: 50, y: 77 }, { role: 'CB', x: 76, y: 75 },
      { role: 'LB', x: 13, y: 48 }, { role: 'CDM', x: 36, y: 54 }, { role: 'CAM', x: 50, y: 38 }, { role: 'CM', x: 64, y: 54 }, { role: 'RB', x: 87, y: 48 },
      { role: 'ST', x: 36, y: 17 }, { role: 'ST', x: 64, y: 17 }
    ]
  },
  '3-4-3': {
    name: '3-4-3 Totální',
    slots: [
      { role: 'GK', x: 50, y: 90 },
      { role: 'CB', x: 24, y: 75 }, { role: 'CB', x: 50, y: 77 }, { role: 'CB', x: 76, y: 75 },
      { role: 'LB', x: 14, y: 48 }, { role: 'CM', x: 38, y: 50 }, { role: 'CM', x: 62, y: 50 }, { role: 'RB', x: 86, y: 48 },
      { role: 'LW', x: 18, y: 21 }, { role: 'ST', x: 50, y: 15 }, { role: 'RW', x: 82, y: 21 }
    ]
  },
  '3-4-3-dia': {
    name: '3-4-3 Diamant',
    slots: [
      { role: 'GK', x: 50, y: 90 },
      { role: 'CB', x: 24, y: 75 }, { role: 'CB', x: 50, y: 77 }, { role: 'CB', x: 76, y: 75 },
      { role: 'CDM', x: 50, y: 58 }, { role: 'CM', x: 24, y: 45 }, { role: 'CM', x: 76, y: 45 }, { role: 'CAM', x: 50, y: 34 },
      { role: 'LW', x: 18, y: 20 }, { role: 'ST', x: 50, y: 14 }, { role: 'RW', x: 82, y: 20 }
    ]
  },
  '3-4-1-2': {
    name: '3-4-1-2 Útočná',
    slots: [
      { role: 'GK', x: 50, y: 90 },
      { role: 'CB', x: 24, y: 75 }, { role: 'CB', x: 50, y: 77 }, { role: 'CB', x: 76, y: 75 },
      { role: 'LB', x: 13, y: 48 }, { role: 'CM', x: 38, y: 52 }, { role: 'CM', x: 62, y: 52 }, { role: 'RB', x: 87, y: 48 },
      { role: 'CAM', x: 50, y: 34 },
      { role: 'ST', x: 36, y: 16 }, { role: 'ST', x: 64, y: 16 }
    ]
  },
  '3-1-4-2': {
    name: '3-1-4-2 Dynamická',
    slots: [
      { role: 'GK', x: 50, y: 90 },
      { role: 'CB', x: 24, y: 75 }, { role: 'CB', x: 50, y: 77 }, { role: 'CB', x: 76, y: 75 },
      { role: 'CDM', x: 50, y: 60 },
      { role: 'LW', x: 13, y: 42 }, { role: 'CM', x: 36, y: 43 }, { role: 'CM', x: 64, y: 43 }, { role: 'RW', x: 87, y: 42 },
      { role: 'ST', x: 36, y: 16 }, { role: 'ST', x: 64, y: 16 }
    ]
  },
  '3-5-1-1': {
    name: '3-5-1-1 Kontrolovaná',
    slots: [
      { role: 'GK', x: 50, y: 90 },
      { role: 'CB', x: 24, y: 76 }, { role: 'CB', x: 50, y: 78 }, { role: 'CB', x: 76, y: 76 },
      { role: 'LB', x: 13, y: 50 }, { role: 'CM', x: 34, y: 52 }, { role: 'CDM', x: 50, y: 58 }, { role: 'CM', x: 66, y: 52 }, { role: 'RB', x: 87, y: 50 },
      { role: 'CAM', x: 50, y: 32 }, { role: 'ST', x: 50, y: 15 }
    ]
  },
  '3-2-4-1': {
    name: '3-2-4-1 Guardiola (Box)',
    slots: [
      { role: 'GK', x: 50, y: 90 },
      { role: 'CB', x: 24, y: 76 }, { role: 'CB', x: 50, y: 78 }, { role: 'CB', x: 76, y: 76 },
      { role: 'CDM', x: 36, y: 57 }, { role: 'CDM', x: 64, y: 57 },
      { role: 'LW', x: 13, y: 36 }, { role: 'CAM', x: 36, y: 37 }, { role: 'CAM', x: 64, y: 37 }, { role: 'RW', x: 87, y: 36 },
      { role: 'ST', x: 50, y: 14 }
    ]
  },
  '3-3-1-3': {
    name: '3-3-1-3 Bielsa styl',
    slots: [
      { role: 'GK', x: 50, y: 90 },
      { role: 'CB', x: 24, y: 74 }, { role: 'CB', x: 50, y: 77 }, { role: 'CB', x: 76, y: 74 },
      { role: 'LB', x: 16, y: 52 }, { role: 'CDM', x: 50, y: 55 }, { role: 'RB', x: 84, y: 52 },
      { role: 'CAM', x: 50, y: 36 },
      { role: 'LW', x: 18, y: 20 }, { role: 'ST', x: 50, y: 14 }, { role: 'RW', x: 82, y: 20 }
    ]
  },

  // === 5 OBRÁNCŮ (7) ===
  '5-3-2': {
    name: '5-3-2 Obranná',
    slots: [
      { role: 'GK', x: 50, y: 90 },
      { role: 'LB', x: 12, y: 68 }, { role: 'CB', x: 31, y: 76 }, { role: 'CB', x: 50, y: 78 }, { role: 'CB', x: 69, y: 76 }, { role: 'RB', x: 88, y: 68 },
      { role: 'CM', x: 28, y: 48 }, { role: 'CDM', x: 50, y: 52 }, { role: 'CM', x: 72, y: 48 },
      { role: 'ST', x: 37, y: 18 }, { role: 'ST', x: 63, y: 18 }
    ]
  },
  '5-2-3': {
    name: '5-2-3 Protiútok',
    slots: [
      { role: 'GK', x: 50, y: 90 },
      { role: 'LB', x: 12, y: 68 }, { role: 'CB', x: 31, y: 76 }, { role: 'CB', x: 50, y: 78 }, { role: 'CB', x: 69, y: 76 }, { role: 'RB', x: 88, y: 68 },
      { role: 'CM', x: 37, y: 49 }, { role: 'CM', x: 63, y: 49 },
      { role: 'LW', x: 18, y: 22 }, { role: 'ST', x: 50, y: 15 }, { role: 'RW', x: 82, y: 22 }
    ]
  },
  '5-2-1-2': {
    name: '5-2-1-2 Podhrotová',
    slots: [
      { role: 'GK', x: 50, y: 90 },
      { role: 'LB', x: 12, y: 68 }, { role: 'CB', x: 31, y: 76 }, { role: 'CB', x: 50, y: 78 }, { role: 'CB', x: 69, y: 76 }, { role: 'RB', x: 88, y: 68 },
      { role: 'CM', x: 36, y: 52 }, { role: 'CM', x: 64, y: 52 },
      { role: 'CAM', x: 50, y: 34 },
      { role: 'ST', x: 36, y: 16 }, { role: 'ST', x: 64, y: 16 }
    ]
  },
  '5-4-1': {
    name: '5-4-1 Beton (Plochá)',
    slots: [
      { role: 'GK', x: 50, y: 90 },
      { role: 'LB', x: 12, y: 70 }, { role: 'CB', x: 31, y: 77 }, { role: 'CB', x: 50, y: 79 }, { role: 'CB', x: 69, y: 77 }, { role: 'RB', x: 88, y: 70 },
      { role: 'LW', x: 14, y: 47 }, { role: 'CM', x: 38, y: 50 }, { role: 'CM', x: 62, y: 50 }, { role: 'RW', x: 86, y: 47 },
      { role: 'ST', x: 50, y: 17 }
    ]
  },
  '5-4-1-dia': {
    name: '5-4-1 Diamant',
    slots: [
      { role: 'GK', x: 50, y: 90 },
      { role: 'LB', x: 12, y: 70 }, { role: 'CB', x: 31, y: 77 }, { role: 'CB', x: 50, y: 79 }, { role: 'CB', x: 69, y: 77 }, { role: 'RB', x: 88, y: 70 },
      { role: 'CDM', x: 50, y: 59 }, { role: 'CM', x: 26, y: 46 }, { role: 'CM', x: 74, y: 46 }, { role: 'CAM', x: 50, y: 34 },
      { role: 'ST', x: 50, y: 16 }
    ]
  },
  '5-1-2-2': {
    name: '5-1-2-2 S čistou šestkou',
    slots: [
      { role: 'GK', x: 50, y: 90 },
      { role: 'LB', x: 12, y: 69 }, { role: 'CB', x: 31, y: 77 }, { role: 'CB', x: 50, y: 79 }, { role: 'CB', x: 69, y: 77 }, { role: 'RB', x: 88, y: 69 },
      { role: 'CDM', x: 50, y: 59 }, { role: 'CM', x: 33, y: 43 }, { role: 'CM', x: 67, y: 43 },
      { role: 'ST', x: 36, y: 17 }, { role: 'ST', x: 64, y: 17 }
    ]
  },
  '5-2-2-1': {
    name: '5-2-2-1 Moderní wingbeci',
    slots: [
      { role: 'GK', x: 50, y: 90 },
      { role: 'LB', x: 12, y: 65 }, { role: 'CB', x: 31, y: 76 }, { role: 'CB', x: 50, y: 78 }, { role: 'CB', x: 69, y: 76 }, { role: 'RB', x: 88, y: 65 },
      { role: 'CDM', x: 36, y: 53 }, { role: 'CDM', x: 64, y: 53 },
      { role: 'CAM', x: 32, y: 32 }, { role: 'CAM', x: 68, y: 32 },
      { role: 'ST', x: 50, y: 15 }
    ]
  }
};

export const POS_GROUPS = {
  GK: 'BR',
  CB: 'OB', LB: 'OB', RB: 'OB',
  CDM: 'ZÁL', CM: 'ZÁL', CAM: 'ZÁL',
  LW: 'ÚT', RW: 'ÚT', ST: 'ÚT'
};

export const POS_LABELS_CZ = {
  GK: 'BR', CB: 'SO', LB: 'LO', RB: 'PO',
  CDM: 'DZ', CM: 'SZ', CAM: 'OZ',
  LW: 'LK', RW: 'PK', ST: 'ÚT'
};
