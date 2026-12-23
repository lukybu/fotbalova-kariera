// Authentic 2025/26 real player rosters for top clubs + Chance Liga + Rest of World stars
// Format: [name, pos, age, ovr, pot, flag, ego?]

export const REAL_SQUADS = {
  // ==================== CHANCE LIGA (CZ) – 2026 ====================
  cz_sla: [
    ['Aleš Mandous', 'GK', 32, 75, 75, '🇨🇿', 58],
    ['Jakub Markovič', 'GK', 25, 76, 81, '🇨🇿', 58],
    ['Tomáš Holeš', 'CB', 33, 77, 77, '🇨🇿', 66],
    ['David Zima', 'CB', 25, 76, 82, '🇨🇿', 62],
    ['Igoh Ogbu', 'CB', 26, 78, 82, '🇳🇬', 66],
    ['Štěpán Chaloupek', 'CB', 22, 74, 83, '🇨🇿', 58],
    ['Tomáš Vlček', 'CB', 24, 75, 81, '🇨🇿', 58],
    ['Jan Bořil', 'LB', 35, 74, 74, '🇨🇿', 72],
    ['David Jurásek', 'LB', 25, 78, 83, '🇨🇿', 66],
    ['Dominik Javorček', 'LB', 23, 75, 83, '🇸🇰', 60],
    ['Michal Sadílek', 'CDM', 27, 79, 81, '🇨🇿', 68],
    ['Christos Zafeiris', 'CM', 23, 78, 85, '🇬🇷', 68],
    ['Petr Ševčík', 'CM', 31, 74, 74, '🇨🇿', 60],
    ['Lukáš Provod', 'CAM', 29, 80, 80, '🇨🇿', 68],
    ['Ondřej Lingr', 'CAM', 28, 76, 78, '🇨🇿', 64],
    ['Matěj Jurásek', 'RW', 22, 75, 84, '🇨🇿', 66],
    ['Youssoupha Sanyang', 'RW', 20, 72, 83, '🇬🇲', 60],
    ['Ivan Schranz', 'RW', 33, 75, 75, '🇸🇰', 62],
    ['Tomáš Chorý', 'ST', 31, 79, 79, '🇨🇿', 74],
    ['Mojmír Chytil', 'ST', 27, 77, 80, '🇨🇿', 64]
  ],
  cz_spa: [
    ['Peter Vindahl', 'GK', 28, 77, 79, '🇩🇰', 64],
    ['Jakub Surovčík', 'GK', 24, 71, 77, '🇸🇰', 54],
    ['Filip Panák', 'CB', 31, 77, 77, '🇨🇿', 62],
    ['Asger Sørensen', 'CB', 30, 76, 76, '🇩🇰', 60],
    ['Elias Cobbaut', 'CB', 28, 75, 77, '🇧🇪', 60],
    ['Emmanuel Uchenna', 'CB', 22, 74, 82, '🇳🇬', 58],
    ['Adam Ševínský', 'CB', 22, 72, 81, '🇨🇿', 55],
    ['Jaroslav Zelený', 'LB', 34, 74, 74, '🇨🇿', 60],
    ['Matěj Ryneš', 'LB', 25, 76, 82, '🇨🇿', 60],
    ['Pavel Kadeřábek', 'RB', 34, 76, 76, '🇨🇿', 68],
    ['Oliver Sonne', 'RB', 25, 76, 81, '🇵🇪', 64],
    ['Kaan Kairinen', 'CDM', 27, 79, 81, '🇫🇮', 66],
    ['Sivert Mannsverk', 'CDM', 24, 76, 83, '🇳🇴', 64],
    ['Magnus Kofod Andersen', 'CM', 27, 76, 79, '🇩🇰', 60],
    ['Andy Irving', 'CM', 26, 75, 79, '🏴󠁧󠁢󠁳󠁣󠁴󠁿', 60],
    ['Patrik Vydra', 'CM', 23, 74, 82, '🇨🇿', 58],
    ['Josimar Alcócer', 'LW', 22, 76, 85, '🇨🇷', 68],
    ['John Mercado', 'RW', 24, 76, 83, '🇪🇨', 66],
    ['João Grimaldo', 'RW', 23, 75, 83, '🇵🇪', 64],
    ['Jonatan Braut Brunes', 'ST', 25, 78, 84, '🇳🇴', 70],
    ['Jan Kuchta', 'ST', 29, 77, 77, '🇨🇿', 76],
    ['Matyáš Vojta', 'ST', 22, 73, 83, '🇨🇿', 58]
  ],
  cz_plz: [
    ['Viktor Baier', 'GK', 21, 72, 82, '🇨🇿', 54],
    ['Marián Tvrdoň', 'GK', 32, 72, 72, '🇸🇰', 54],
    ['Denis Vavro', 'CB', 30, 78, 78, '🇸🇰', 68],
    ['Sampson Dweh', 'CB', 25, 77, 83, '🇱🇷', 64],
    ['Václav Jemelka', 'CB', 31, 75, 75, '🇨🇿', 58],
    ['Karel Spáčil', 'CB', 23, 73, 81, '🇨🇿', 56],
    ['Jan Paluska', 'CB', 21, 71, 82, '🇨🇿', 55],
    ['Merchas Doski', 'LB', 26, 74, 78, '🇮🇶', 58],
    ['Cheick Souaré', 'LB', 24, 74, 81, '🇫🇷', 58],
    ['Lukáš Červ', 'CM', 25, 77, 82, '🇨🇿', 64],
    ['Patrik Hrošovský', 'CDM', 34, 76, 76, '🇸🇰', 64],
    ['Tomáš Ladra', 'CAM', 29, 74, 75, '🇨🇿', 60],
    ['Tom Slončík', 'CAM', 21, 72, 83, '🇨🇿', 58],
    ['Denis Višinský', 'LW', 23, 73, 81, '🇨🇿', 58],
    ['Jiří Maxim Panoš', 'CAM', 19, 70, 84, '🇨🇿', 56],
    ['Prince Kwabena Adu', 'ST', 23, 76, 84, '🇬🇭', 66],
    ['Matěj Vydra', 'ST', 34, 75, 75, '🇨🇿', 68],
    ['Daniel Vašulín', 'ST', 28, 74, 76, '🇨🇿', 60]
  ],
  cz_ban: [
    ['Dominik Holec', 'GK', 30, 72, 73, '🇸🇰', 56],
    ['Michal Frydrych', 'CB', 34, 71, 71, '🇨🇿', 60],
    ['Karel Pojezný', 'CB', 23, 72, 79, '🇨🇿', 55],
    ['Matěj Chaluš', 'CB', 26, 72, 75, '🇨🇿', 58],
    ['Jiří Boula', 'CDM', 25, 73, 78, '🇨🇿', 58],
    ['Erik Prekop', 'ST', 27, 73, 75, '🇸🇰', 60],
    ['Filip Kubala', 'ST', 25, 72, 77, '🇨🇿', 58]
  ],
  cz_olo: [
    ['Jan Kliment', 'ST', 31, 75, 75, '🇨🇿', 66],
    ['Filip Zorvan', 'CAM', 28, 73, 74, '🇨🇿', 60],
    ['Jan Král', 'CB', 25, 72, 76, '🇨🇿', 58],
    ['Radim Breite', 'CDM', 35, 71, 71, '🇨🇿', 60],
    ['Matěj Mikulenka', 'RW', 20, 69, 80, '🇨🇿', 56]
  ],
  cz_lib: [
    ['Hugo Jan Bačkovský', 'GK', 25, 71, 76, '🇨🇿', 55],
    ['Dominik Plechatý', 'CB', 25, 71, 75, '🇨🇿', 56],
    ['Michal Hlavatý', 'CM', 26, 73, 76, '🇨🇿', 62],
    ['Lukáš Masopust', 'RW', 31, 73, 73, '🇨🇿', 64],
    ['Vasil Kušej', 'LW', 25, 76, 81, '🇨🇿', 66]
  ],
  cz_mbo: [
    ['Matouš Trmal', 'GK', 26, 72, 76, '🇨🇿', 58],
    ['Marek Suchý', 'CB', 36, 71, 71, '🇨🇿', 64]
  ],
  cz_hkr: [
    ['Adam Zadražil', 'GK', 24, 72, 78, '🇨🇿', 55],
    ['Filip Čihák', 'CB', 25, 71, 75, '🇨🇿', 56],
    ['Adam Vlkanova', 'CAM', 30, 72, 72, '🇨🇿', 62],
    ['Václav Pilař', 'LW', 36, 71, 71, '🇨🇿', 64]
  ],
  cz_boh: [
    ['Michal Reichl', 'GK', 32, 70, 70, '🇨🇿', 54],
    ['Lukáš Hůlka', 'CB', 29, 71, 71, '🇨🇿', 58],
    ['Jan Matoušek', 'RW', 26, 72, 75, '🇨🇿', 60],
    ['Júsuf Hilál', 'ST', 31, 72, 72, '🇧🇭', 64]
  ],
  cz_slo: [
    ['Milan Heča', 'GK', 33, 71, 71, '🇨🇿', 58],
    ['Michal Trávník', 'CM', 30, 72, 72, '🇨🇿', 62],
    ['Marek Havlík', 'CM', 29, 74, 74, '🇨🇿', 62],
    ['Milan Petržela', 'RW', 41, 69, 69, '🇨🇿', 65]
  ],

  // ==================== BUNDESLIGA (GER) ====================
  de_bay: [
    ['Manuel Neuer', 'GK', 38, 86, 86, '🇩🇪', 88],
    ['Daniel Peretz', 'GK', 24, 76, 83, '🇮🇱', 55],
    ['Alphonso Davies', 'LB', 24, 85, 89, '🇨🇦', 80],
    ['Dayot Upamecano', 'CB', 26, 84, 87, '🇫🇷', 74],
    ['Jonathan Tah', 'CB', 29, 86, 86, '🇩🇪', 78],
    ['Kim Min-jae', 'CB', 28, 84, 85, '🇰🇷', 72],
    ['Konrad Laimer', 'RB', 27, 82, 83, '🇦🇹', 66],
    ['Josip Stanišić', 'RB', 24, 80, 84, '🇭🇷', 62],
    ['Joshua Kimmich', 'CDM', 29, 88, 88, '🇩🇪', 86],
    ['Aleksandar Pavlović', 'CDM', 20, 80, 89, '🇩🇪', 65],
    ['Leon Goretzka', 'CM', 29, 83, 83, '🇩🇪', 78],
    ['João Palhinha', 'CDM', 29, 84, 84, '🇵🇹', 72],
    ['Jamal Musiala', 'CAM', 21, 89, 95, '🇩🇪', 82],
    ['Thomas Müller', 'CAM', 35, 82, 82, '🇩🇪', 80],
    ['Michael Olise', 'RW', 23, 85, 91, '🇫🇷', 76],
    ['Leroy Sané', 'RW', 28, 85, 85, '🇩🇪', 84],
    ['Serge Gnabry', 'LW', 29, 83, 83, '🇩🇪', 78],
    ['Kingsley Coman', 'LW', 28, 84, 84, '🇫🇷', 80],
    ['Harry Kane', 'ST', 31, 91, 91, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 86]
  ],
  de_lev: [
    ['Lukáš Hrádecký', 'GK', 35, 83, 83, '🇫🇮', 72],
    ['Matěj Kovář', 'GK', 24, 78, 84, '🇨🇿', 60],
    ['Edmond Tapsoba', 'CB', 25, 84, 87, '🇧🇫', 70],
    ['Piero Hincapié', 'CB', 22, 83, 88, '🇪🇨', 68],
    ['Alejandro Grimaldo', 'LB', 29, 86, 86, '🇪🇸', 78],
    ['Granit Xhaka', 'CDM', 32, 86, 86, '🇨🇭', 82],
    ['Exequiel Palacios', 'CM', 26, 84, 86, '🇦🇷', 72],
    ['Patrik Schick', 'ST', 28, 83, 83, '🇨🇿', 76],
    ['Victor Boniface', 'ST', 24, 83, 88, '🇳🇬', 78]
  ],
  de_bvb: [
    ['Gregor Kobel', 'GK', 27, 87, 89, '🇨🇭', 76],
    ['Nico Schlotterbeck', 'CB', 25, 85, 88, '🇩🇪', 74],
    ['Waldemar Anton', 'CB', 28, 82, 82, '🇩🇪', 66],
    ['Julian Ryerson', 'RB', 27, 80, 81, '🇳🇴', 62],
    ['Felix Nmecha', 'CM', 24, 80, 85, '🇩🇪', 66],
    ['Marcel Sabitzer', 'CM', 30, 82, 82, '🇦🇹', 74],
    ['Julian Brandt', 'CAM', 28, 84, 84, '🇩🇪', 74],
    ['Jamie Gittens', 'LW', 20, 80, 89, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 72],
    ['Karim Adeyemi', 'RW', 22, 81, 87, '🇩🇪', 76],
    ['Serhou Guirassy', 'ST', 28, 85, 85, '🇬🇳', 78]
  ],
  de_rbl: [
    ['Péter Gulácsi', 'GK', 34, 82, 82, '🇭🇺', 68],
    ['Castello Lukeba', 'CB', 22, 81, 88, '🇫🇷', 68],
    ['David Raum', 'LB', 26, 82, 84, '🇩🇪', 70],
    ['Xavi Simons', 'CAM', 21, 85, 92, '🇳🇱', 82],
    ['Loïs Openda', 'ST', 24, 85, 89, '🇧🇪', 78]
  ],
  de_stu: [
    ['Alexander Nübel', 'GK', 28, 81, 83, '🇩🇪', 68],
    ['Angelo Stiller', 'CDM', 23, 82, 87, '🇩🇪', 66],
    ['Enzo Millot', 'CAM', 22, 80, 87, '🇫🇷', 70],
    ['Deniz Undav', 'ST', 28, 82, 82, '🇩🇪', 70]
  ],
  de_sge: [
    ['Kevin Trapp', 'GK', 34, 81, 81, '🇩🇪', 72],
    ['Hugo Larsson', 'CM', 20, 78, 88, '🇸🇪', 64]
  ],
  de_hof: [
    ['Adam Hložek', 'ST', 22, 77, 84, '🇨🇿', 66],
    ['Andrej Kramarić', 'CAM', 33, 81, 81, '🇭🇷', 74]
  ],

  // ==================== LA LIGA (ESP) ====================
  es_rma: [
    ['Thibaut Courtois', 'GK', 32, 89, 89, '🇧🇪', 86],
    ['Andriy Lunin', 'GK', 25, 81, 86, '🇺🇦', 66],
    ['Trent Alexander-Arnold', 'RB', 27, 87, 89, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 86],
    ['Dani Carvajal', 'RB', 32, 86, 86, '🇪🇸', 80],
    ['Antonio Rüdiger', 'CB', 31, 88, 88, '🇩🇪', 84],
    ['Éder Militão', 'CB', 26, 86, 88, '🇧🇷', 78],
    ['Ferland Mendy', 'LB', 29, 83, 83, '🇫🇷', 72],
    ['Federico Valverde', 'CM', 26, 89, 91, '🇺🇾', 80],
    ['Aurélien Tchouaméni', 'CDM', 24, 85, 89, '🇫🇷', 78],
    ['Eduardo Camavinga', 'CM', 22, 84, 90, '🇫🇷', 76],
    ['Luka Modrić', 'CM', 39, 85, 85, '🇭🇷', 82],
    ['Jude Bellingham', 'CAM', 21, 90, 95, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 88],
    ['Arda Güler', 'CAM', 19, 80, 91, '🇹🇷', 74],
    ['Vinícius Júnior', 'LW', 24, 91, 94, '🇧🇷', 94],
    ['Rodrygo', 'RW', 23, 86, 90, '🇧🇷', 82],
    ['Kylian Mbappé', 'ST', 26, 92, 94, '🇫🇷', 96],
    ['Endrick', 'ST', 18, 78, 91, '🇧🇷', 76],
    ['Lucas Vázquez', 'RB', 33, 81, 81, '🇪🇸', 68],
    ['Brahim Díaz', 'CAM', 25, 83, 86, '🇲🇦', 74]
  ],
  es_bar: [
    ['Marc-André ter Stegen', 'GK', 32, 88, 88, '🇩🇪', 84],
    ['Jules Koundé', 'RB', 26, 86, 88, '🇫🇷', 78],
    ['Pau Cubarsí', 'CB', 18, 82, 92, '🇪🇸', 66],
    ['Ronald Araújo', 'CB', 25, 86, 89, '🇺🇾', 80],
    ['Alejandro Balde', 'LB', 21, 82, 89, '🇪🇸', 72],
    ['Marc Casadó', 'CDM', 21, 79, 87, '🇪🇸', 62],
    ['Pedri', 'CM', 22, 88, 93, '🇪🇸', 78],
    ['Gavi', 'CM', 20, 84, 91, '🇪🇸', 78],
    ['Frenkie de Jong', 'CM', 27, 86, 87, '🇳🇱', 82],
    ['Dani Olmo', 'CAM', 26, 85, 87, '🇪🇸', 78],
    ['Lamine Yamal', 'RW', 19, 90, 97, '🇪🇸', 86],
    ['Raphinha', 'LW', 28, 87, 87, '🇧🇷', 82],
    ['Robert Lewandowski', 'ST', 36, 88, 88, '🇵🇱', 88]
  ],
  es_atm: [
    ['Jan Oblak', 'GK', 31, 88, 88, '🇸🇮', 82],
    ['José María Giménez', 'CB', 29, 84, 84, '🇺🇾', 76],
    ['Robin Le Normand', 'CB', 28, 83, 84, '🇪🇸', 70],
    ['Marcos Llorente', 'RB', 29, 84, 84, '🇪🇸', 74],
    ['Nahuel Molina', 'RB', 26, 81, 83, '🇦🇷', 70],
    ['Rodrigo De Paul', 'CM', 30, 84, 84, '🇦🇷', 82],
    ['Koke', 'CDM', 32, 82, 82, '🇪🇸', 76],
    ['Conor Gallagher', 'CM', 24, 81, 85, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 70],
    ['Samuel Lino', 'LW', 25, 82, 86, '🇧🇷', 70],
    ['Antoine Griezmann', 'CAM', 33, 87, 87, '🇫🇷', 84],
    ['Julián Álvarez', 'ST', 24, 86, 91, '🇦🇷', 80],
    ['Alexander Sørloth', 'ST', 29, 83, 83, '🇳🇴', 74]
  ],
  es_ath: [
    ['Unai Simón', 'GK', 27, 85, 86, '🇪🇸', 74],
    ['Nico Williams', 'LW', 22, 86, 92, '🇪🇸', 82],
    ['Iñaki Williams', 'RW', 30, 83, 83, '🇬🇭', 76],
    ['Oihan Sancet', 'CAM', 24, 83, 87, '🇪🇸', 72]
  ],
  es_rso: [
    ['Álex Remiro', 'GK', 29, 83, 83, '🇪🇸', 68],
    ['Takefusa Kubo', 'RW', 23, 83, 88, '🇯🇵', 76],
    ['Mikel Oyarzabal', 'ST', 27, 83, 84, '🇪🇸', 74]
  ],
  es_gir: [
    ['Ladislav Krejčí', 'CB', 25, 79, 84, '🇨🇿', 68],
    ['Miguel Gutiérrez', 'LB', 23, 81, 86, '🇪🇸', 68]
  ],

  // ==================== PREMIER LEAGUE (ENG) ====================
  en_mci: [
    ['Ederson', 'GK', 31, 87, 87, '🇧🇷', 80],
    ['Joško Gvardiol', 'LB', 22, 85, 91, '🇭🇷', 76],
    ['Rúben Dias', 'CB', 27, 88, 89, '🇵🇹', 82],
    ['Manuel Akanji', 'CB', 29, 84, 84, '🇨🇭', 72],
    ['Kyle Walker', 'RB', 34, 82, 82, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 80],
    ['Rodri', 'CDM', 28, 91, 91, '🇪🇸', 86],
    ['Mateo Kovačić', 'CM', 30, 83, 83, '🇭🇷', 74],
    ['Kevin De Bruyne', 'CAM', 33, 89, 89, '🇧🇪', 88],
    ['Bernardo Silva', 'CM', 30, 87, 87, '🇵🇹', 80],
    ['Phil Foden', 'CAM', 24, 88, 92, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 84],
    ['Savinho', 'RW', 20, 82, 90, '🇧🇷', 74],
    ['Jérémy Doku', 'LW', 22, 82, 88, '🇧🇪', 78],
    ['Omar Marmoush', 'LW', 25, 84, 88, '🇪🇬', 78],
    ['Erling Haaland', 'ST', 24, 92, 95, '🇳🇴', 92]
  ],
  en_ars: [
    ['David Raya', 'GK', 29, 86, 86, '🇪🇸', 74],
    ['William Saliba', 'CB', 23, 88, 92, '🇫🇷', 80],
    ['Gabriel Magalhães', 'CB', 27, 87, 88, '🇧🇷', 78],
    ['Ben White', 'RB', 27, 84, 85, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 74],
    ['Jurriën Timber', 'LB', 23, 82, 88, '🇳🇱', 70],
    ['Declan Rice', 'CDM', 25, 88, 90, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 80],
    ['Martín Zubimendi', 'CDM', 26, 85, 88, '🇪🇸', 74],
    ['Martin Ødegaard', 'CAM', 26, 89, 91, '🇳🇴', 82],
    ['Mikel Merino', 'CM', 28, 83, 83, '🇪🇸', 72],
    ['Bukayo Saka', 'RW', 23, 88, 92, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 82],
    ['Gabriel Martinelli', 'LW', 23, 84, 88, '🇧🇷', 76],
    ['Viktor Gyökeres', 'ST', 27, 88, 90, '🇸🇪', 84],
    ['Kai Havertz', 'ST', 25, 84, 87, '🇩🇪', 78],
    ['Ethan Nwaneri', 'CAM', 17, 76, 90, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 66]
  ],
  en_liv: [
    ['Alisson Becker', 'GK', 32, 89, 89, '🇧🇷', 82],
    ['Virgil van Dijk', 'CB', 33, 89, 89, '🇳🇱', 86],
    ['Ibrahima Konaté', 'CB', 25, 85, 88, '🇫🇷', 76],
    ['Jeremie Frimpong', 'RB', 25, 85, 89, '🇳🇱', 78],
    ['Andy Robertson', 'LB', 30, 84, 84, '🏴󠁧󠁢󠁳󠁣󠁴󠁿', 76],
    ['Ryan Gravenberch', 'CDM', 22, 84, 89, '🇳🇱', 74],
    ['Alexis Mac Allister', 'CM', 26, 86, 88, '🇦🇷', 78],
    ['Florian Wirtz', 'CAM', 22, 90, 95, '🇩🇪', 84],
    ['Dominik Szoboszlai', 'CAM', 24, 83, 87, '🇭🇺', 78],
    ['Mohamed Salah', 'RW', 32, 90, 90, '🇪🇬', 92],
    ['Luis Díaz', 'LW', 27, 85, 86, '🇨🇴', 80],
    ['Cody Gakpo', 'LW', 25, 84, 87, '🇳🇱', 74],
    ['Hugo Ekitike', 'ST', 23, 83, 89, '🇫🇷', 76],
    ['Diogo Jota', 'ST', 28, 85, 85, '🇵🇹', 76]
  ],
  en_che: [
    ['Robert Sánchez', 'GK', 27, 80, 82, '🇪🇸', 68],
    ['Levi Colwill', 'CB', 21, 81, 88, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 70],
    ['Reece James', 'RB', 25, 84, 87, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 78],
    ['Marc Cucurella', 'LB', 26, 82, 84, '🇪🇸', 74],
    ['Moisés Caicedo', 'CDM', 23, 85, 90, '🇪🇨', 76],
    ['Enzo Fernández', 'CM', 23, 84, 89, '🇦🇷', 82],
    ['Cole Palmer', 'CAM', 22, 88, 93, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 84],
    ['Pedro Neto', 'RW', 24, 82, 86, '🇵🇹', 74],
    ['Nicolas Jackson', 'ST', 23, 82, 87, '🇸🇳', 76]
  ],
  en_mun: [
    ['André Onana', 'GK', 28, 83, 84, '🇨🇲', 80],
    ['Matthijs de Ligt', 'CB', 25, 84, 87, '🇳🇱', 78],
    ['Lisandro Martínez', 'CB', 26, 84, 86, '🇦🇷', 80],
    ['Kobbie Mainoo', 'CM', 19, 80, 90, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 72],
    ['Bruno Fernandes', 'CAM', 30, 87, 87, '🇵🇹', 88],
    ['Amad Diallo', 'RW', 22, 81, 88, '🇨🇮', 74],
    ['Alejandro Garnacho', 'LW', 20, 81, 89, '🇦🇷', 82],
    ['Benjamin Šeško', 'ST', 22, 83, 90, '🇸🇮', 76],
    ['Rasmus Højlund', 'ST', 21, 80, 88, '🇩🇰', 74]
  ],
  en_tot: [
    ['Guglielmo Vicario', 'GK', 28, 84, 85, '🇮🇹', 72],
    ['Cristian Romero', 'CB', 26, 85, 87, '🇦🇷', 82],
    ['Micky van de Ven', 'CB', 23, 83, 89, '🇳🇱', 72],
    ['James Maddison', 'CAM', 28, 84, 84, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 82],
    ['Dejan Kulusevski', 'RW', 24, 84, 87, '🇸🇪', 74],
    ['Son Heung-min', 'LW', 32, 87, 87, '🇰🇷', 82],
    ['Dominic Solanke', 'ST', 27, 82, 83, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 72]
  ],
  en_new: [
    ['Nick Pope', 'GK', 32, 83, 83, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 70],
    ['Bruno Guimarães', 'CDM', 27, 86, 87, '🇧🇷', 82],
    ['Sandro Tonali', 'CM', 24, 84, 88, '🇮🇹', 76],
    ['Anthony Gordon', 'LW', 23, 83, 88, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 78],
    ['Alexander Isak', 'ST', 25, 87, 91, '🇸🇪', 82]
  ],
  en_avl: [
    ['Emiliano Martínez', 'GK', 32, 87, 87, '🇦🇷', 88],
    ['Youri Tielemans', 'CM', 27, 83, 84, '🇧🇪', 74],
    ['Morgan Rogers', 'CAM', 22, 80, 88, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 70],
    ['Ollie Watkins', 'ST', 29, 85, 85, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 76]
  ],
  en_whu: [
    ['Tomáš Souček', 'CDM', 29, 81, 81, '🇨🇿', 68],
    ['Vladimír Coufal', 'RB', 32, 77, 77, '🇨🇿', 64],
    ['Jarrod Bowen', 'RW', 28, 84, 84, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 76],
    ['Mohammed Kudus', 'CAM', 24, 83, 88, '🇬🇭', 80]
  ],

  // ==================== SERIE A (ITA) ====================
  it_int: [
    ['Yann Sommer', 'GK', 36, 85, 85, '🇨🇭', 74],
    ['Alessandro Bastoni', 'CB', 25, 88, 90, '🇮🇹', 78],
    ['Federico Dimarco', 'LB', 27, 86, 87, '🇮🇹', 76],
    ['Denzel Dumfries', 'RB', 28, 83, 83, '🇳🇱', 74],
    ['Hakan Çalhanoğlu', 'CDM', 30, 86, 86, '🇹🇷', 82],
    ['Nicolò Barella', 'CM', 27, 88, 89, '🇮🇹', 80],
    ['Marcus Thuram', 'ST', 27, 86, 87, '🇫🇷', 80],
    ['Lautaro Martínez', 'ST', 27, 89, 90, '🇦🇷', 88]
  ],
  it_mil: [
    ['Mike Maignan', 'GK', 29, 87, 88, '🇫🇷', 82],
    ['Theo Hernández', 'LB', 27, 87, 88, '🇫🇷', 86],
    ['Tijjani Reijnders', 'CM', 26, 84, 87, '🇳🇱', 74],
    ['Christian Pulisic', 'RW', 26, 85, 86, '🇺🇸', 78],
    ['Rafael Leão', 'LW', 25, 86, 90, '🇵🇹', 88]
  ],
  it_juv: [
    ['Michele Di Gregorio', 'GK', 27, 82, 85, '🇮🇹', 68],
    ['Bremer', 'CB', 27, 86, 87, '🇧🇷', 76],
    ['Teun Koopmeiners', 'CAM', 26, 84, 86, '🇳🇱', 76],
    ['Kenan Yıldız', 'LW', 19, 80, 91, '🇹🇷', 76],
    ['Dušan Vlahović', 'ST', 24, 84, 88, '🇷🇸', 84]
  ],
  it_nap: [
    ['Alex Meret', 'GK', 27, 82, 84, '🇮🇹', 68],
    ['Alessandro Buongiorno', 'CB', 25, 84, 87, '🇮🇹', 72],
    ['Scott McTominay', 'CM', 28, 83, 83, '🏴󠁧󠁢󠁳󠁣󠁴󠁿', 74],
    ['Stanislav Lobotka', 'CDM', 30, 84, 84, '🇸🇰', 70],
    ['Romelu Lukaku', 'ST', 31, 83, 83, '🇧🇪', 86]
  ],
  it_ata: [
    ['Éderson', 'CDM', 25, 84, 87, '🇧🇷', 72],
    ['Charles De Ketelaere', 'CAM', 23, 82, 87, '🇧🇪', 72],
    ['Ademola Lookman', 'LW', 27, 85, 86, '🇳🇬', 80],
    ['Mateo Retegui', 'ST', 25, 83, 86, '🇮🇹', 76]
  ],
  it_rom: [
    ['Paulo Dybala', 'CAM', 31, 86, 86, '🇦🇷', 86],
    ['Artem Dovbyk', 'ST', 27, 83, 85, '🇺🇦', 76]
  ],

  // ==================== LIGUE 1 (FRA) ====================
  fr_psg: [
    ['Gianluigi Donnarumma', 'GK', 25, 88, 90, '🇮🇹', 86],
    ['Achraf Hakimi', 'RB', 26, 87, 88, '🇲🇦', 84],
    ['Marquinhos', 'CB', 30, 87, 87, '🇧🇷', 82],
    ['Nuno Mendes', 'LB', 22, 85, 90, '🇵🇹', 78],
    ['Vitinha', 'CM', 24, 87, 90, '🇵🇹', 78],
    ['João Neves', 'CDM', 20, 83, 91, '🇵🇹', 74],
    ['Warren Zaïre-Emery', 'CM', 18, 82, 92, '🇫🇷', 72],
    ['Khvicha Kvaratskhelia', 'LW', 23, 87, 91, '🇬🇪', 84],
    ['Bradley Barcola', 'LW', 22, 84, 90, '🇫🇷', 78],
    ['Ousmane Dembélé', 'RW', 27, 88, 88, '🇫🇷', 88]
  ],
  fr_om: [
    ['Adrien Rabiot', 'CM', 29, 83, 83, '🇫🇷', 84],
    ['Mason Greenwood', 'RW', 23, 82, 87, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 80]
  ],
  fr_lil: [
    ['Lucas Chevalier', 'GK', 23, 82, 88, '🇫🇷', 68],
    ['Jonathan David', 'ST', 24, 83, 86, '🇨🇦', 76]
  ],
  fr_mon: [
    ['Maghnes Akliouche', 'RW', 22, 80, 88, '🇫🇷', 72],
    ['Aleksandr Golovin', 'CAM', 28, 82, 82, '🇷🇺', 74]
  ],

  // ==================== DALŠÍ EVROPSKÉ LIGY (NED, POR, BEL, TUR, SCO, AUT, POL, GRE) ====================
  nl_psv: [
    ['Johan Bakayoko', 'RW', 22, 82, 88, '🇧🇪', 74],
    ['Joey Veerman', 'CM', 27, 81, 83, '🇳🇱', 72],
    ['Malik Tillman', 'CAM', 24, 80, 86, '🇺🇸', 70],
    ['Ricardo Pepi', 'ST', 23, 79, 86, '🇺🇸', 70]
  ],
  nl_aja: [
    ['Jorrel Hato', 'LB', 20, 80, 91, '🇳🇱', 70],
    ['Kenneth Taylor', 'CM', 24, 79, 84, '🇳🇱', 68],
    ['Brian Brobbey', 'ST', 24, 79, 85, '🇳🇱', 74]
  ],
  nl_fey: [
    ['Dávid Hancko', 'CB', 28, 83, 84, '🇸🇰', 70],
    ['Quinten Timber', 'CM', 25, 81, 86, '🇳🇱', 72],
    ['Igor Paixão', 'LW', 26, 80, 84, '🇧🇷', 72]
  ],
  pt_scp: [
    ['Geovany Quenda', 'RW', 19, 79, 92, '🇵🇹', 72],
    ['Morten Hjulmand', 'CDM', 27, 83, 86, '🇩🇰', 74],
    ['Gonçalo Inácio', 'CB', 25, 82, 87, '🇵🇹', 70]
  ],
  pt_ben: [
    ['António Silva', 'CB', 22, 82, 89, '🇵🇹', 72],
    ['Orkun Kökçü', 'CM', 25, 82, 86, '🇹🇷', 76],
    ['Vangelis Pavlidis', 'ST', 27, 81, 83, '🇬🇷', 70]
  ],
  pt_por: [
    ['Diogo Costa', 'GK', 27, 86, 89, '🇵🇹', 76],
    ['Samu Aghehowa', 'ST', 22, 82, 91, '🇪🇸', 74],
    ['Rodrigo Mora', 'CAM', 19, 76, 90, '🇵🇹', 66]
  ],
  be_bru: [
    ['Simon Mignolet', 'GK', 38, 78, 78, '🇧🇪', 70],
    ['Hans Vanaken', 'CAM', 34, 80, 80, '🇧🇪', 70],
    ['Christos Tzolis', 'LW', 24, 79, 85, '🇬🇷', 72]
  ],
  tr_gal: [
    ['Victor Osimhen', 'ST', 27, 87, 89, '🇳🇬', 90],
    ['Mauro Icardi', 'ST', 33, 82, 82, '🇦🇷', 91],
    ['Lucas Torreira', 'CDM', 30, 82, 82, '🇺🇾', 74],
    ['Barış Alper Yılmaz', 'RW', 26, 79, 84, '🇹🇷', 74]
  ],
  tr_fen: [
    ['Dominik Livaković', 'GK', 31, 81, 81, '🇭🇷', 70],
    ['Sebastian Szymański', 'CAM', 27, 80, 83, '🇵🇱', 70],
    ['Youssef En-Nesyri', 'ST', 29, 81, 81, '🇲🇦', 76]
  ],
  sc_cel: [
    ['Kasper Schmeichel', 'GK', 39, 78, 78, '🇩🇰', 76],
    ['Callum McGregor', 'CM', 33, 78, 78, '🏴󠁧󠁢󠁳󠁣󠁴󠁿', 66],
    ['Daizen Maeda', 'LW', 28, 78, 79, '🇯🇵', 64]
  ],
  at_sal: [
    ['Oscar Gloukh', 'CAM', 22, 79, 88, '🇮🇱', 72],
    ['Karim Konaté', 'ST', 22, 77, 87, '🇨🇮', 70]
  ],
  gr_oly: [
    ['Ayoub El Kaabi', 'ST', 33, 79, 79, '🇲🇦', 72],
    ['Charalampos Kostoulas', 'ST', 19, 73, 86, '🇬🇷', 62]
  ]
};

// Real players from OTHER leagues around the world (Argentina, Brazil, MLS, Saudi Arabia, Portugal, Netherlands, Turkey, Scotland...)
// They appear on the transfer market & in scouting without simulating their leagues!
export const REST_OF_WORLD_PLAYERS = [
  // Argentina
  { name: 'Franco Mastantuono', pos: 'CAM', age: 17, ovr: 76, pot: 91, flag: '🇦🇷', ego: 72, extClub: 'River Plate (ARG)' },
  { name: 'Claudio Echeverri', pos: 'CAM', age: 19, ovr: 77, pot: 90, flag: '🇦🇷', ego: 74, extClub: 'River Plate (ARG)' },
  { name: 'Miguel Borja', pos: 'ST', age: 31, ovr: 78, pot: 78, flag: '🇨🇴', ego: 76, extClub: 'River Plate (ARG)' },
  { name: 'Edinson Cavani', pos: 'ST', age: 37, ovr: 79, pot: 79, flag: '🇺🇾', ego: 84, extClub: 'Boca Juniors (ARG)' },
  { name: 'Kevin Zenón', pos: 'LW', age: 23, ovr: 77, pot: 84, flag: '🇦🇷', ego: 68, extClub: 'Boca Juniors (ARG)' },
  { name: 'Thiago Almada', pos: 'CAM', age: 23, ovr: 81, pot: 87, flag: '🇦🇷', ego: 76, extClub: 'Botafogo (BRA)' },
  // Brazil
  { name: 'Estêvão Willian', pos: 'RW', age: 17, ovr: 79, pot: 93, flag: '🇧🇷', ego: 76, extClub: 'Palmeiras (BRA)' },
  { name: 'Pedro', pos: 'ST', age: 27, ovr: 81, pot: 82, flag: '🇧🇷', ego: 76, extClub: 'Flamengo (BRA)' },
  { name: 'Giorgian de Arrascaeta', pos: 'CAM', age: 30, ovr: 82, pot: 82, flag: '🇺🇾', ego: 80, extClub: 'Flamengo (BRA)' },
  { name: 'Neymar Jr.', pos: 'LW', age: 32, ovr: 85, pot: 85, flag: '🇧🇷', ego: 98, extClub: 'Santos FC (BRA)' },
  { name: 'Memphis Depay', pos: 'ST', age: 30, ovr: 81, pot: 81, flag: '🇳🇱', ego: 86, extClub: 'Corinthians (BRA)' },
  // MLS
  { name: 'Lionel Messi', pos: 'RW', age: 37, ovr: 88, pot: 88, flag: '🇦🇷', ego: 95, extClub: 'Inter Miami (MLS)' },
  { name: 'Luis Suárez', pos: 'ST', age: 37, ovr: 81, pot: 81, flag: '🇺🇾', ego: 86, extClub: 'Inter Miami (MLS)' },
  { name: 'Sergio Busquets', pos: 'CDM', age: 36, ovr: 80, pot: 80, flag: '🇪🇸', ego: 80, extClub: 'Inter Miami (MLS)' },
  { name: 'Riqui Puig', pos: 'CM', age: 25, ovr: 80, pot: 84, flag: '🇪🇸', ego: 76, extClub: 'LA Galaxy (MLS)' },
  { name: 'Marco Reus', pos: 'CAM', age: 35, ovr: 79, pot: 79, flag: '🇩🇪', ego: 78, extClub: 'LA Galaxy (MLS)' },
  // Saudi Pro League
  { name: 'Cristiano Ronaldo', pos: 'ST', age: 39, ovr: 86, pot: 86, flag: '🇵🇹', ego: 99, extClub: 'Al-Nassr (SAU)' },
  { name: 'Sadio Mané', pos: 'LW', age: 32, ovr: 83, pot: 83, flag: '🇸🇳', ego: 84, extClub: 'Al-Nassr (SAU)' },
  { name: 'Karim Benzema', pos: 'ST', age: 37, ovr: 85, pot: 85, flag: '🇫🇷', ego: 92, extClub: 'Al-Ittihad (SAU)' },
  { name: 'N\'Golo Kanté', pos: 'CDM', age: 33, ovr: 85, pot: 85, flag: '🇫🇷', ego: 55, extClub: 'Al-Ittihad (SAU)' },
  { name: 'Aleksandar Mitrović', pos: 'ST', age: 30, ovr: 84, pot: 84, flag: '🇷🇸', ego: 82, extClub: 'Al-Hilal (SAU)' },
  { name: 'Rúben Neves', pos: 'CDM', age: 27, ovr: 84, pot: 85, flag: '🇵🇹', ego: 80, extClub: 'Al-Hilal (SAU)' },
  { name: 'Sergej Milinković-Savić', pos: 'CM', age: 29, ovr: 85, pot: 85, flag: '🇷🇸', ego: 84, extClub: 'Al-Hilal (SAU)' },
  // Ex-Chance Liga & Other World Leagues (verified via transfermarkt.co.uk, no duplicates with playable leagues)
  { name: 'Ángel Di María', pos: 'RW', age: 36, ovr: 83, pot: 83, flag: '🇦🇷', ego: 85, extClub: 'Rosario Central (ARG)' },
  { name: 'Santiago Giménez', pos: 'ST', age: 24, ovr: 82, pot: 87, flag: '🇲🇽', ego: 76, extClub: 'AC Milan / MEX' },
  { name: 'Dušan Tadić', pos: 'LW', age: 37, ovr: 80, pot: 80, flag: '🇷🇸', ego: 80, extClub: 'Fenerbahçe (TUR)' },
  { name: 'Kyogo Furuhashi', pos: 'ST', age: 31, ovr: 79, pot: 79, flag: '🇯🇵', ego: 66, extClub: 'Stade Rennais (FRA)' },
  { name: 'Ewerton', pos: 'LW', age: 28, ovr: 77, pot: 78, flag: '🇧🇷', ego: 74, extClub: 'Pyramids FC (EGY)' },
  { name: 'Tomáš Rigo', pos: 'CM', age: 23, ovr: 75, pot: 83, flag: '🇸🇰', ego: 62, extClub: 'Stoke City (ENG)' },
  { name: 'Matěj Šín', pos: 'CAM', age: 21, ovr: 74, pot: 85, flag: '🇨🇿', ego: 64, extClub: 'AZ Alkmaar (NED)' },
  { name: 'Lukáš Haraslín', pos: 'LW', age: 30, ovr: 79, pot: 79, flag: '🇸🇰', ego: 76, extClub: 'Al-Fateh (SAU)' },
  { name: 'Albion Rrahmani', pos: 'ST', age: 26, ovr: 77, pot: 82, flag: '🇽🇰', ego: 72, extClub: 'Venezia FC (ITA)' },
  { name: 'Veljko Birmančević', pos: 'LW', age: 28, ovr: 78, pot: 79, flag: '🇷🇸', ego: 78, extClub: 'Ferencváros (HUN)' }
];
