// Verified 2026/27 real player rosters (audited against Transfermarkt.co.uk, Dec 2026)
// Format: [name, pos, age, ovr, pot, flag, ego?]

export const REAL_SQUADS = {
  cz_ban: [
    ['Michal Frydrych', 'CB', 34, 71, 71, '🇨🇿', 60],
    ['Matěj Chaluš', 'CB', 26, 72, 75, '🇨🇿', 58],
    ['Jiří Boula', 'CDM', 25, 73, 78, '🇨🇿', 58],
    ['Filip Kubala', 'ST', 25, 72, 77, '🇨🇿', 58]
  ],
  cz_boh: [
    ['Dominik Javorček', 'LB', 23, 75, 83, '🇸🇰', 60],
    ['Václav Pilař', 'LW', 36, 71, 71, '🇨🇿', 64],
    ['Michal Reichl', 'GK', 32, 70, 70, '🇨🇿', 54],
    ['Jan Matoušek', 'RW', 26, 72, 75, '🇨🇿', 60]
  ],
  cz_duk: [
    ['Hugo Jan Bačkovský', 'GK', 25, 71, 76, '🇨🇿', 55]
  ],
  cz_hkr: [
    ['Tom Slončík', 'CAM', 21, 72, 83, '🇨🇿', 58],
    ['Adam Zadražil', 'GK', 24, 72, 78, '🇨🇿', 55],
    ['Filip Čihák', 'CB', 25, 71, 75, '🇨🇿', 56],
    ['Adam Vlkanova', 'CAM', 30, 72, 72, '🇨🇿', 62]
  ],
  cz_jab: [
    ['Filip Zorvan', 'CAM', 28, 73, 74, '🇨🇿', 60]
  ],
  cz_kar: [
    ['Radim Breite', 'CDM', 35, 71, 71, '🇨🇿', 60]
  ],
  cz_lib: [
    ['Jan Bořil', 'LB', 35, 74, 74, '🇨🇿', 72],
    ['Matěj Mikulenka', 'RW', 20, 69, 80, '🇨🇿', 56],
    ['Lukáš Masopust', 'RW', 31, 73, 73, '🇨🇿', 64],
    ['Vasil Kušej', 'LW', 25, 76, 81, '🇨🇿', 66],
    ['Lukáš Hůlka', 'CB', 29, 71, 71, '🇨🇿', 58]
  ],
  cz_lis: [
    ['Youssoupha Sanyang', 'RW', 20, 72, 83, '🇬🇲', 60],
    ['Karel Pojezný', 'CB', 23, 72, 79, '🇨🇿', 55],
    ['Dominik Plechatý', 'CB', 25, 71, 75, '🇨🇿', 56]
  ],
  cz_olo: [
    ['Jan Kliment', 'ST', 31, 75, 75, '🇨🇿', 66],
    ['Jan Král', 'CB', 25, 72, 76, '🇨🇿', 58]
  ],
  cz_par: [
    ['Aleš Mandous', 'GK', 32, 75, 75, '🇨🇿', 58],
    ['Michal Hlavatý', 'CM', 26, 73, 76, '🇨🇿', 62]
  ],
  cz_plz: [
    ['Florian Wiegele', 'GK', 25, 74, 79, '🇦🇹', 56],
    ['Viktor Baier', 'GK', 21, 72, 82, '🇨🇿', 54],
    ['Marián Tvrdoň', 'GK', 32, 72, 72, '🇸🇰', 54],
    ['Denis Vavro', 'CB', 30, 78, 78, '🇸🇰', 68],
    ['Sampson Dweh', 'CB', 25, 77, 83, '🇱🇷', 64],
    ['Václav Jemelka', 'CB', 31, 75, 75, '🇨🇿', 58],
    ['Karel Spáčil', 'CB', 23, 73, 81, '🇨🇿', 56],
    ['Jan Paluska', 'CB', 21, 71, 82, '🇨🇿', 55],
    ['Adam Gabriel', 'RB', 25, 74, 78, '🇨🇿', 58],
    ['Merchas Doski', 'LB', 26, 74, 78, '🇮🇶', 58],
    ['Cheick Souaré', 'LB', 24, 74, 81, '🇫🇷', 58],
    ['Lukáš Červ', 'CM', 25, 77, 82, '🇨🇿', 64],
    ['Patrik Hrošovský', 'CDM', 34, 76, 76, '🇸🇰', 64],
    ['Filip Prebsl', 'CDM', 23, 73, 80, '🇨🇿', 56],
    ['Tomáš Ladra', 'CAM', 29, 74, 75, '🇨🇿', 60],
    ['Amar Memić', 'RW', 25, 75, 80, '🇧🇦', 60],
    ['Denis Višinský', 'LW', 23, 73, 81, '🇨🇿', 58],
    ['Jiří Maxim Panoš', 'CAM', 19, 70, 84, '🇨🇿', 56],
    ['Prince Kwabena Adu', 'ST', 23, 76, 84, '🇬🇭', 66],
    ['Christophe Kabongo', 'ST', 23, 73, 81, '🇨🇿', 58],
    ['Matěj Vydra', 'ST', 34, 75, 75, '🇨🇿', 68]
  ],
  cz_sla: [
    ['Jakub Markovič', 'GK', 25, 76, 81, '🇨🇿', 58],
    ['Nazar Domchak', 'GK', 20, 70, 82, '🇺🇦', 52],
    ['Tomáš Holeš', 'CB', 33, 77, 77, '🇨🇿', 66],
    ['David Zima', 'CB', 26, 76, 82, '🇨🇿', 62],
    ['Igoh Ogbu', 'CB', 26, 78, 82, '🇳🇬', 66],
    ['Štěpán Chaloupek', 'CB', 23, 74, 83, '🇨🇿', 58],
    ['Tomáš Vlček', 'CB', 25, 75, 81, '🇨🇿', 58],
    ['Mikuláš Konečný', 'CB', 20, 71, 83, '🇨🇿', 54],
    ['David Jurásek', 'LB', 26, 78, 83, '🇨🇿', 66],
    ['Samuel Isife', 'RB', 21, 73, 83, '🇳🇬', 58],
    ['Ange N\'Guessan', 'CB', 23, 73, 81, '🇨🇮', 58],
    ['Michal Sadílek', 'CDM', 27, 79, 81, '🇨🇿', 68],
    ['David Moses', 'CDM', 22, 74, 83, '🇳🇬', 58],
    ['Mubarak Suleiman', 'CM', 21, 73, 83, '🇳🇬', 58],
    ['Lukáš Provod', 'CAM', 29, 80, 80, '🇨🇿', 68],
    ['Danijel Sturm', 'LW', 27, 75, 77, '🇸🇮', 60],
    ['Ivan Schranz', 'RW', 33, 75, 75, '🇸🇰', 62],
    ['Emmanuel Ayaosi', 'RW', 21, 73, 83, '🇳🇬', 58],
    ['Tomáš Chorý', 'ST', 31, 79, 79, '🇨🇿', 74],
    ['Mojmír Chytil', 'ST', 27, 77, 80, '🇨🇿', 64]
  ],
  cz_slb: [
    ['Marek Suchý', 'CB', 38, 71, 71, '🇨🇿', 64]
  ],
  cz_slo: [
    ['Milan Heča', 'GK', 35, 71, 71, '🇨🇿', 58],
    ['Michal Trávník', 'CM', 32, 72, 72, '🇨🇿', 62],
    ['Marek Havlík', 'CM', 31, 74, 74, '🇨🇿', 62]
  ],
  cz_spa: [
    ['Krisztián Hegyi', 'GK', 24, 74, 81, '🇭🇺', 56],
    ['Jakub Surovčík', 'GK', 24, 71, 77, '🇸🇰', 54],
    ['Elias Cobbaut', 'CB', 29, 75, 77, '🇧🇪', 60],
    ['Jakub Martinec', 'CB', 28, 75, 76, '🇨🇿', 60],
    ['Emmanuel Uchenna', 'CB', 22, 74, 82, '🇳🇬', 58],
    ['Adam Ševínský', 'CB', 22, 72, 81, '🇨🇿', 55],
    ['Jaroslav Zelený', 'LB', 34, 74, 74, '🇨🇿', 60],
    ['Matěj Ryneš', 'LB', 25, 76, 82, '🇨🇿', 60],
    ['Pavel Kadeřábek', 'RB', 34, 76, 76, '🇨🇿', 68],
    ['Ki-Jana Hoever', 'RB', 24, 75, 81, '🇳🇱', 62],
    ['Martin Suchomel', 'RB', 24, 73, 79, '🇨🇿', 56],
    ['Sivert Mannsverk', 'CDM', 24, 76, 83, '🇳🇴', 64],
    ['Magnus Kofod Andersen', 'CM', 27, 76, 79, '🇩🇰', 60],
    ['Andy Irving', 'CM', 26, 75, 79, '🏴󠁧󠁢󠁳󠁣󠁴󠁿', 60],
    ['Patrik Vydra', 'CM', 23, 74, 82, '🇨🇿', 58],
    ['Santiago Eneme', 'CM', 26, 74, 78, '🇬🇶', 58],
    ['Adam Karabec', 'CAM', 23, 76, 84, '🇨🇿', 64],
    ['Matěj Jurásek', 'RW', 23, 75, 84, '🇨🇿', 66],
    ['Josimar Alcócer', 'LW', 22, 76, 85, '🇨🇷', 68],
    ['John Mercado', 'RW', 24, 76, 83, '🇪🇨', 66],
    ['João Grimaldo', 'RW', 23, 75, 83, '🇵🇪', 64],
    ['Jonatan Braut Brunes', 'ST', 26, 78, 84, '🇳🇴', 70],
    ['Ebrima Singhateh', 'ST', 23, 73, 81, '🇬🇲', 58],
    ['Matyáš Vojta', 'ST', 22, 73, 83, '🇨🇿', 58]
  ],
  cz_tep: [
    ['Matouš Trmal', 'GK', 26, 72, 76, '🇨🇿', 58]
  ],
  cz_zbr: [
    ['Petr Ševčík', 'CM', 31, 74, 74, '🇨🇿', 60],
    ['Daniel Vašulín', 'ST', 28, 74, 76, '🇨🇿', 60]
  ],
  en_ars: [
    ['Piero Hincapié', 'CB', 24, 83, 88, '🇪🇨', 68],
    ['David Raya', 'GK', 31, 86, 86, '🇪🇸', 74],
    ['William Saliba', 'CB', 25, 88, 92, '🇫🇷', 80],
    ['Gabriel Magalhães', 'CB', 29, 87, 88, '🇧🇷', 78],
    ['Ben White', 'RB', 29, 84, 85, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 74],
    ['Jurriën Timber', 'LB', 25, 82, 88, '🇳🇱', 70],
    ['Declan Rice', 'CDM', 27, 88, 90, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 80],
    ['Martín Zubimendi', 'CDM', 27, 85, 88, '🇪🇸', 74],
    ['Martin Ødegaard', 'CAM', 28, 89, 91, '🇳🇴', 82],
    ['Mikel Merino', 'CM', 30, 83, 83, '🇪🇸', 72],
    ['Bukayo Saka', 'RW', 25, 88, 92, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 82],
    ['Viktor Gyökeres', 'ST', 28, 88, 90, '🇸🇪', 84],
    ['Kai Havertz', 'ST', 27, 84, 87, '🇩🇪', 78],
    ['Bruno Guimarães', 'CDM', 29, 86, 87, '🇧🇷', 82],
    ['Christos Tzolis', 'LW', 24, 79, 85, '🇬🇷', 72]
  ],
  en_avl: [
    ['Leon Goretzka', 'CM', 29, 83, 83, '🇩🇪', 78],
    ['Nicolas Jackson', 'ST', 23, 82, 87, '🇸🇳', 76],
    ['Alejandro Garnacho', 'LW', 20, 81, 89, '🇦🇷', 82]
  ],
  en_bha: [
    ['Charalampos Kostoulas', 'ST', 19, 73, 86, '🇬🇷', 62]
  ],
  en_bou: [
    ['Michele Di Gregorio', 'GK', 27, 82, 85, '🇮🇹', 68],
    ['António Silva', 'CB', 22, 82, 89, '🇵🇹', 72]
  ],
  en_bur: [
    ['Oliver Sonne', 'RB', 25, 76, 81, '🇵🇪', 64],
    ['Kyle Walker', 'RB', 34, 82, 82, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 80]
  ],
  en_che: [
    ['Jamie Gittens', 'LW', 22, 80, 89, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 72],
    ['Levi Colwill', 'CB', 23, 81, 88, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 70],
    ['Reece James', 'RB', 27, 84, 87, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 78],
    ['Moisés Caicedo', 'CDM', 25, 85, 90, '🇪🇨', 76],
    ['Cole Palmer', 'CAM', 24, 88, 93, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 84],
    ['Pedro Neto', 'RW', 26, 82, 86, '🇵🇹', 74],
    ['Emiliano Martínez', 'GK', 34, 87, 87, '🇦🇷', 88],
    ['Morgan Rogers', 'CAM', 24, 81, 88, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 70],
    ['Jorrel Hato', 'LB', 20, 80, 91, '🇳🇱', 70],
    ['Geovany Quenda', 'RW', 19, 79, 92, '🇵🇹', 72],
    ['Estêvão Willian', 'RW', 19, 81, 93, '🇧🇷', 76]
  ],
  en_cry: [
    ['Quinten Timber', 'CM', 25, 81, 86, '🇳🇱', 72]
  ],
  en_ful: [
    ['Hugo Larsson', 'CM', 22, 78, 88, '🇸🇪', 64]
  ],
  en_liv: [
    ['Ronald Araújo', 'CB', 27, 86, 89, '🇺🇾', 80],
    ['Alisson Becker', 'GK', 34, 89, 89, '🇧🇷', 82],
    ['Virgil van Dijk', 'CB', 35, 89, 89, '🇳🇱', 86],
    ['Jeremie Frimpong', 'RB', 26, 85, 89, '🇳🇱', 78],
    ['Ryan Gravenberch', 'CDM', 24, 84, 89, '🇳🇱', 74],
    ['Alexis Mac Allister', 'CM', 28, 86, 88, '🇦🇷', 78],
    ['Florian Wirtz', 'CAM', 23, 90, 95, '🇩🇪', 84],
    ['Dominik Szoboszlai', 'CAM', 26, 83, 87, '🇭🇺', 78],
    ['Cody Gakpo', 'LW', 27, 84, 87, '🇳🇱', 74],
    ['Hugo Ekitike', 'ST', 24, 83, 89, '🇫🇷', 76],
    ['Alexander Isak', 'ST', 27, 87, 91, '🇸🇪', 82],
    ['Bradley Barcola', 'LW', 24, 84, 90, '🇫🇷', 78]
  ],
  en_mci: [
    ['Gianluigi Donnarumma', 'GK', 27, 88, 90, '🇮🇹', 86],
    ['Joško Gvardiol', 'LB', 24, 85, 91, '🇭🇷', 76],
    ['Rúben Dias', 'CB', 29, 88, 89, '🇵🇹', 82],
    ['Ayyoub Bouaddi', 'CM', 19, 82, 93, '🇫🇷', 72],
    ['Enzo Fernández', 'CM', 25, 85, 89, '🇦🇷', 82],
    ['Mateo Kovačić', 'CM', 32, 83, 83, '🇭🇷', 74],
    ['Phil Foden', 'CAM', 26, 88, 92, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 84],
    ['Jérémy Doku', 'LW', 24, 82, 88, '🇧🇪', 78],
    ['Iliman Ndiaye', 'LW', 26, 81, 84, '🇸🇳', 74],
    ['Erling Haaland', 'ST', 26, 92, 95, '🇳🇴', 92]
  ],
  en_mun: [
    ['Senne Lammens', 'GK', 24, 81, 87, '🇧🇪', 66],
    ['Matthijs de Ligt', 'CB', 27, 84, 87, '🇳🇱', 78],
    ['Lisandro Martínez', 'CB', 28, 84, 86, '🇦🇷', 80],
    ['Andrey Santos', 'CDM', 22, 81, 89, '🇧🇷', 70],
    ['Kobbie Mainoo', 'CM', 21, 83, 91, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 74],
    ['Youri Tielemans', 'CM', 29, 83, 84, '🇧🇪', 74],
    ['Bruno Fernandes', 'CAM', 32, 87, 87, '🇵🇹', 88],
    ['Matheus Cunha', 'CAM', 27, 84, 86, '🇧🇷', 78],
    ['Bryan Mbeumo', 'RW', 27, 84, 86, '🇨🇲', 76],
    ['Amad Diallo', 'RW', 24, 82, 88, '🇨🇮', 74],
    ['Benjamin Šeško', 'ST', 23, 84, 90, '🇸🇮', 76],
    ['Joshua Zirkzee', 'ST', 25, 81, 85, '🇳🇱', 74]
  ],
  en_new: [
    ['Nick Pope', 'GK', 32, 83, 83, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 70]
  ],
  en_sto: [
    ['Tomáš Rigo', 'CM', 23, 75, 83, '🇸🇰', 62]
  ],
  en_sun: [
    ['Granit Xhaka', 'CDM', 32, 86, 86, '🇨🇭', 82],
    ['Brian Brobbey', 'ST', 24, 79, 85, '🇳🇱', 74]
  ],
  en_tot: [
    ['Xavi Simons', 'CAM', 21, 85, 92, '🇳🇱', 82],
    ['Conor Gallagher', 'CM', 24, 81, 85, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 70],
    ['Savinho', 'RW', 20, 82, 90, '🇧🇷', 74],
    ['Omar Marmoush', 'LW', 25, 84, 88, '🇪🇬', 78],
    ['Andy Robertson', 'LB', 30, 84, 84, '🏴󠁧󠁢󠁳󠁣󠁴󠁿', 76],
    ['Micky van de Ven', 'CB', 23, 83, 89, '🇳🇱', 72],
    ['James Maddison', 'CAM', 28, 84, 84, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 82],
    ['Dejan Kulusevski', 'RW', 24, 84, 87, '🇸🇪', 74],
    ['Dominic Solanke', 'ST', 27, 82, 83, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 72],
    ['Sandro Tonali', 'CM', 24, 84, 88, '🇮🇹', 76],
    ['Mohammed Kudus', 'CAM', 24, 83, 88, '🇬🇭', 80]
  ],
  en_whu: [
    ['Tomáš Souček', 'CDM', 29, 81, 81, '🇨🇿', 68],
    ['Jarrod Bowen', 'RW', 28, 84, 84, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 76]
  ],
  en_wol: [
    ['Ladislav Krejčí', 'CB', 25, 79, 84, '🇨🇿', 68]
  ],
  es_ath: [
    ['Unai Simón', 'GK', 27, 85, 86, '🇪🇸', 74],
    ['Nico Williams', 'LW', 22, 86, 92, '🇪🇸', 82],
    ['Iñaki Williams', 'RW', 30, 83, 83, '🇬🇭', 76],
    ['Oihan Sancet', 'CAM', 24, 83, 87, '🇪🇸', 72]
  ],
  es_atm: [
    ['Alejandro Grimaldo', 'LB', 29, 86, 86, '🇪🇸', 78],
    ['Jan Oblak', 'GK', 31, 88, 88, '🇸🇮', 82],
    ['Robin Le Normand', 'CB', 28, 83, 84, '🇪🇸', 70],
    ['Marcos Llorente', 'RB', 29, 84, 84, '🇪🇸', 74],
    ['Koke', 'CDM', 32, 82, 82, '🇪🇸', 76],
    ['Julián Álvarez', 'ST', 24, 86, 91, '🇦🇷', 80],
    ['Alexander Sørloth', 'ST', 29, 83, 83, '🇳🇴', 74],
    ['Cristian Romero', 'CB', 26, 85, 87, '🇦🇷', 82],
    ['Ademola Lookman', 'LW', 27, 85, 86, '🇳🇬', 80],
    ['Jonathan David', 'ST', 24, 83, 86, '🇨🇦', 76],
    ['Dávid Hancko', 'CB', 28, 83, 84, '🇸🇰', 70],
    ['Morten Hjulmand', 'CDM', 27, 83, 86, '🇩🇰', 74]
  ],
  es_bar: [
    ['Karim Adeyemi', 'RW', 24, 81, 87, '🇩🇪', 76],
    ['Jules Koundé', 'RB', 28, 86, 88, '🇫🇷', 78],
    ['Pau Cubarsí', 'CB', 19, 83, 92, '🇪🇸', 66],
    ['Alejandro Balde', 'LB', 23, 82, 89, '🇪🇸', 72],
    ['Pedri', 'CM', 24, 88, 93, '🇪🇸', 78],
    ['Gavi', 'CM', 22, 84, 91, '🇪🇸', 78],
    ['Frenkie de Jong', 'CM', 29, 86, 87, '🇳🇱', 82],
    ['Dani Olmo', 'CAM', 28, 85, 87, '🇪🇸', 78],
    ['Lamine Yamal', 'RW', 19, 90, 97, '🇪🇸', 86],
    ['Raphinha', 'LW', 30, 87, 87, '🇧🇷', 82],
    ['Rodri', 'CDM', 30, 91, 91, '🇪🇸', 86],
    ['Anthony Gordon', 'LW', 25, 83, 88, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 78],
    ['Dominik Livaković', 'GK', 31, 81, 81, '🇭🇷', 70]
  ],
  es_dep: [
    ['Marc Casadó', 'CDM', 23, 79, 87, '🇪🇸', 62],
    ['José María Giménez', 'CB', 31, 84, 84, '🇺🇾', 76]
  ],
  es_get: [
    ['Dani Carvajal', 'RB', 34, 85, 85, '🇪🇸', 80]
  ],
  es_rma: [
    ['Thibaut Courtois', 'GK', 34, 89, 89, '🇧🇪', 86],
    ['Andriy Lunin', 'GK', 27, 81, 86, '🇺🇦', 66],
    ['Trent Alexander-Arnold', 'RB', 28, 87, 89, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 86],
    ['Antonio Rüdiger', 'CB', 33, 88, 88, '🇩🇪', 84],
    ['Éder Militão', 'CB', 28, 86, 88, '🇧🇷', 78],
    ['Ferland Mendy', 'LB', 31, 83, 83, '🇫🇷', 72],
    ['Federico Valverde', 'CM', 28, 89, 91, '🇺🇾', 80],
    ['Aurélien Tchouaméni', 'CDM', 26, 85, 89, '🇫🇷', 78],
    ['Eduardo Camavinga', 'CM', 24, 84, 90, '🇫🇷', 76],
    ['Jude Bellingham', 'CAM', 23, 90, 95, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 88],
    ['Arda Güler', 'CAM', 21, 82, 91, '🇹🇷', 74],
    ['Vinícius Júnior', 'LW', 26, 91, 94, '🇧🇷', 94],
    ['Rodrygo', 'RW', 25, 86, 90, '🇧🇷', 82],
    ['Kylian Mbappé', 'ST', 28, 92, 94, '🇫🇷', 96],
    ['Endrick', 'ST', 20, 80, 91, '🇧🇷', 76],
    ['Brahim Díaz', 'CAM', 27, 83, 86, '🇲🇦', 74],
    ['Bernardo Silva', 'CM', 32, 87, 87, '🇵🇹', 80],
    ['Ibrahima Konaté', 'CB', 27, 85, 88, '🇫🇷', 76],
    ['Marc Cucurella', 'LB', 28, 82, 84, '🇪🇸', 74],
    ['Denzel Dumfries', 'RB', 30, 83, 83, '🇳🇱', 74]
  ],
  es_rso: [
    ['Álex Remiro', 'GK', 29, 83, 83, '🇪🇸', 68],
    ['Takefusa Kubo', 'RW', 23, 83, 88, '🇯🇵', 76],
    ['Mikel Oyarzabal', 'ST', 27, 83, 84, '🇪🇸', 74]
  ],
  es_vil: [
    ['Péter Gulácsi', 'GK', 34, 82, 82, '🇭🇺', 68]
  ],
  de_bay: [
    ['Manuel Neuer', 'GK', 40, 85, 85, '🇩🇪', 88],
    ['Alphonso Davies', 'LB', 26, 85, 89, '🇨🇦', 80],
    ['Dayot Upamecano', 'CB', 28, 84, 87, '🇫🇷', 74],
    ['Jonathan Tah', 'CB', 30, 86, 86, '🇩🇪', 78],
    ['Kim Min-jae', 'CB', 30, 84, 85, '🇰🇷', 72],
    ['Konrad Laimer', 'RB', 29, 82, 83, '🇦🇹', 66],
    ['Josip Stanišić', 'RB', 26, 80, 84, '🇭🇷', 62],
    ['Joshua Kimmich', 'CDM', 31, 88, 88, '🇩🇪', 86],
    ['Aleksandar Pavlović', 'CDM', 22, 81, 89, '🇩🇪', 65],
    ['Jamal Musiala', 'CAM', 23, 89, 95, '🇩🇪', 82],
    ['Michael Olise', 'RW', 25, 86, 91, '🇫🇷', 76],
    ['Serge Gnabry', 'LW', 31, 83, 83, '🇩🇪', 78],
    ['Harry Kane', 'ST', 33, 91, 91, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 86],
    ['Luis Díaz', 'LW', 29, 85, 86, '🇨🇴', 80]
  ],
  de_bvb: [
    ['Gregor Kobel', 'GK', 27, 87, 89, '🇨🇭', 76],
    ['Nico Schlotterbeck', 'CB', 25, 85, 88, '🇩🇪', 74],
    ['Waldemar Anton', 'CB', 28, 82, 82, '🇩🇪', 66],
    ['Julian Ryerson', 'RB', 27, 80, 81, '🇳🇴', 62],
    ['Felix Nmecha', 'CM', 24, 80, 85, '🇩🇪', 66],
    ['Marcel Sabitzer', 'CM', 30, 82, 82, '🇦🇹', 74],
    ['Serhou Guirassy', 'ST', 28, 85, 85, '🇬🇳', 78],
    ['Ethan Nwaneri', 'CAM', 17, 76, 90, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 66],
    ['Joey Veerman', 'CM', 27, 81, 83, '🇳🇱', 72]
  ],
  de_hof: [
    ['Adam Hložek', 'ST', 22, 77, 84, '🇨🇿', 66],
    ['Andrej Kramarić', 'CAM', 33, 81, 81, '🇭🇷', 74],
    ['Vladimír Coufal', 'RB', 32, 77, 77, '🇨🇿', 64]
  ],
  de_lev: [
    ['Edmond Tapsoba', 'CB', 25, 84, 87, '🇧🇫', 70],
    ['Patrik Schick', 'ST', 28, 83, 83, '🇨🇿', 76],
    ['Victor Boniface', 'ST', 24, 83, 88, '🇳🇬', 78],
    ['Lucas Vázquez', 'RB', 33, 81, 81, '🇪🇸', 68],
    ['Miguel Gutiérrez', 'LB', 23, 81, 86, '🇪🇸', 68],
    ['Malik Tillman', 'CAM', 24, 80, 86, '🇺🇸', 70]
  ],
  de_rbl: [
    ['Castello Lukeba', 'CB', 22, 81, 88, '🇫🇷', 68],
    ['David Raum', 'LB', 26, 82, 84, '🇩🇪', 70],
    ['Johan Bakayoko', 'RW', 22, 82, 88, '🇧🇪', 74]
  ],
  de_stu: [
    ['Angelo Stiller', 'CDM', 23, 82, 87, '🇩🇪', 66],
    ['Deniz Undav', 'ST', 28, 82, 82, '🇩🇪', 70]
  ],
  it_ata: [
    ['Éderson', 'CDM', 25, 84, 87, '🇧🇷', 72],
    ['Charles De Ketelaere', 'CAM', 23, 82, 87, '🇧🇪', 72]
  ],
  it_bol: [
    ['Artem Dovbyk', 'ST', 27, 83, 85, '🇺🇦', 76]
  ],
  it_com: [
    ['Robert Sánchez', 'GK', 27, 80, 82, '🇪🇸', 68]
  ],
  it_fio: [
    ['Franco Mastantuono', 'CAM', 17, 76, 91, '🇦🇷', 72]
  ],
  it_int: [
    ['Manuel Akanji', 'CB', 31, 84, 84, '🇨🇭', 72],
    ['Alessandro Bastoni', 'CB', 27, 88, 90, '🇮🇹', 78],
    ['Federico Dimarco', 'LB', 29, 86, 87, '🇮🇹', 76],
    ['Hakan Çalhanoğlu', 'CDM', 32, 86, 86, '🇹🇷', 82],
    ['Nicolò Barella', 'CM', 29, 88, 89, '🇮🇹', 80],
    ['Marcus Thuram', 'ST', 29, 86, 87, '🇫🇷', 80],
    ['Lautaro Martínez', 'ST', 29, 89, 90, '🇦🇷', 88]
  ],
  it_juv: [
    ['Guglielmo Vicario', 'GK', 30, 84, 85, '🇮🇹', 72],
    ['Bremer', 'CB', 29, 86, 87, '🇧🇷', 76],
    ['Lloyd Kelly', 'CB', 28, 79, 81, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 66],
    ['Teun Koopmeiners', 'CAM', 28, 84, 86, '🇳🇱', 76],
    ['Francisco Conceição', 'RW', 24, 82, 88, '🇵🇹', 74],
    ['Kenan Yıldız', 'LW', 21, 83, 92, '🇹🇷', 76]
  ],
  it_laz: [
    ['Kenneth Taylor', 'CM', 24, 79, 84, '🇳🇱', 68]
  ],
  it_mil: [
    ['Mike Maignan', 'GK', 31, 87, 88, '🇫🇷', 82],
    ['Luka Modrić', 'CM', 41, 84, 84, '🇭🇷', 82],
    ['Adrien Rabiot', 'CM', 31, 83, 83, '🇫🇷', 84],
    ['Alphadjo Cisse', 'CAM', 20, 77, 88, '🇮🇹', 66],
    ['Christian Pulisic', 'RW', 28, 85, 86, '🇺🇸', 78],
    ['Omari Hutchinson', 'RW', 23, 79, 86, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 70]
  ],
  it_nap: [
    ['Kevin De Bruyne', 'CAM', 33, 89, 89, '🇧🇪', 88],
    ['Rasmus Højlund', 'ST', 21, 80, 88, '🇩🇰', 74],
    ['Alex Meret', 'GK', 27, 82, 84, '🇮🇹', 68],
    ['Alessandro Buongiorno', 'CB', 25, 84, 87, '🇮🇹', 72],
    ['Scott McTominay', 'CM', 28, 83, 83, '🏴󠁧󠁢󠁳󠁣󠁴󠁿', 74],
    ['Stanislav Lobotka', 'CDM', 30, 84, 84, '🇸🇰', 70]
  ],
  it_rom: [
    ['Nahuel Molina', 'RB', 26, 81, 83, '🇦🇷', 70],
    ['Paulo Dybala', 'CAM', 31, 86, 86, '🇦🇷', 86],
    ['Rodrigo Mora', 'CAM', 19, 76, 90, '🇵🇹', 66]
  ],
  it_sam: [
    ['Peter Vindahl', 'GK', 28, 77, 79, '🇩🇰', 64]
  ],
  fr_mon: [
    ['Lukáš Hrádecký', 'GK', 35, 83, 83, '🇫🇮', 72],
    ['Aleksandr Golovin', 'CAM', 28, 82, 82, '🇷🇺', 74]
  ],
  fr_ol: [
    ['Loïs Openda', 'ST', 24, 85, 89, '🇧🇪', 78]
  ],
  fr_om: [
    ['Igor Paixão', 'LW', 26, 80, 84, '🇧🇷', 72]
  ],
  fr_pfc: [
    ['Kevin Trapp', 'GK', 34, 81, 81, '🇩🇪', 72]
  ],
  fr_psg: [
    ['Achraf Hakimi', 'RB', 28, 87, 88, '🇲🇦', 84],
    ['Marquinhos', 'CB', 32, 87, 87, '🇧🇷', 82],
    ['Nuno Mendes', 'LB', 24, 85, 90, '🇵🇹', 78],
    ['Vitinha', 'CM', 26, 87, 90, '🇵🇹', 78],
    ['João Neves', 'CDM', 22, 84, 91, '🇵🇹', 74],
    ['Warren Zaïre-Emery', 'CM', 20, 82, 92, '🇫🇷', 72],
    ['Khvicha Kvaratskhelia', 'LW', 25, 87, 91, '🇬🇪', 84],
    ['Ousmane Dembélé', 'RW', 29, 88, 88, '🇫🇷', 88],
    ['Lucas Chevalier', 'GK', 25, 82, 88, '🇫🇷', 68],
    ['Maghnes Akliouche', 'RW', 24, 80, 88, '🇫🇷', 72]
  ],
  fr_ren: [
    ['Sebastian Szymański', 'CAM', 27, 80, 83, '🇵🇱', 70]
  ],
  nl_ado: [
    ['Matěj Šín', 'CAM', 21, 74, 85, '🇨🇿', 64]
  ],
  nl_aja: [
    ['Julian Brandt', 'CAM', 28, 84, 84, '🇩🇪', 74],
    ['Marc-André ter Stegen', 'GK', 32, 88, 88, '🇩🇪', 84],
    ['Oscar Gloukh', 'CAM', 22, 79, 88, '🇮🇱', 72]
  ],
  nl_nec: [
    ['Dušan Tadić', 'LW', 37, 80, 80, '🇷🇸', 80]
  ],
  nl_psv: [
    ['Matěj Kovář', 'GK', 24, 78, 84, '🇨🇿', 60],
    ['Ricardo Pepi', 'ST', 23, 79, 86, '🇺🇸', 70]
  ],
  pt_ben: [
    ['João Palhinha', 'CDM', 29, 84, 84, '🇵🇹', 72],
    ['Vangelis Pavlidis', 'ST', 27, 81, 83, '🇬🇷', 70],
    ['Claudio Echeverri', 'CAM', 19, 77, 90, '🇦🇷', 74]
  ],
  pt_por: [
    ['Diogo Costa', 'GK', 27, 86, 89, '🇵🇹', 76],
    ['Samu Aghehowa', 'ST', 22, 82, 91, '🇪🇸', 74],
    ['Santiago Giménez', 'ST', 24, 82, 87, '🇲🇽', 76]
  ],
  pt_scp: [
    ['Gonçalo Inácio', 'CB', 25, 82, 87, '🇵🇹', 70]
  ],
  be_bru: [
    ['Yann Sommer', 'GK', 36, 85, 85, '🇨🇭', 74],
    ['Hans Vanaken', 'CAM', 34, 80, 80, '🇧🇪', 70]
  ],
  tr_bes: [
    ['Alexander Nübel', 'GK', 28, 81, 83, '🇩🇪', 68],
    ['Dušan Vlahović', 'ST', 24, 84, 88, '🇷🇸', 84],
    ['Orkun Kökçü', 'CM', 25, 82, 86, '🇹🇷', 76]
  ],
  tr_fen: [
    ['Ederson', 'GK', 31, 87, 87, '🇧🇷', 80],
    ['Romelu Lukaku', 'ST', 31, 83, 83, '🇧🇪', 86],
    ['Mason Greenwood', 'RW', 23, 82, 87, '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 80],
    ['N\'Golo Kanté', 'CDM', 33, 85, 85, '🇫🇷', 55]
  ],
  tr_gal: [
    ['Leroy Sané', 'RW', 28, 85, 85, '🇩🇪', 84],
    ['Rafael Leão', 'LW', 25, 86, 90, '🇵🇹', 88],
    ['Victor Osimhen', 'ST', 27, 87, 89, '🇳🇬', 90],
    ['Lucas Torreira', 'CDM', 30, 82, 82, '🇺🇾', 74],
    ['Barış Alper Yılmaz', 'RW', 26, 79, 84, '🇹🇷', 74]
  ],
  tr_tra: [
    ['Mohamed Salah', 'RW', 32, 90, 90, '🇪🇬', 92],
    ['André Onana', 'GK', 28, 83, 84, '🇨🇲', 80]
  ],
  sc_cel: [
    ['Kasper Schmeichel', 'GK', 39, 78, 78, '🇩🇰', 76],
    ['Callum McGregor', 'CM', 33, 78, 78, '🏴󠁧󠁢󠁳󠁣󠁴󠁿', 66]
  ],
  at_sal: [
    ['Karim Konaté', 'ST', 22, 77, 87, '🇨🇮', 70]
  ],
  pl_gor: [
    ['Erik Prekop', 'ST', 27, 73, 75, '🇸🇰', 60]
  ],
  pl_kor: [
    ['Ondřej Lingr', 'CAM', 28, 76, 78, '🇨🇿', 64]
  ],
  pl_leg: [
    ['Jan Kuchta', 'ST', 29, 77, 77, '🇨🇿', 76]
  ],
  gr_aek: [
    ['Kaan Kairinen', 'CDM', 27, 79, 81, '🇫🇮', 66]
  ],
  gr_oly: [
    ['Ayoub El Kaabi', 'ST', 33, 79, 79, '🇲🇦', 72]
  ],
  gr_pak: [
    ['Christos Zafeiris', 'CM', 23, 78, 85, '🇬🇷', 68]
  ]
};

// Real players from non-playable leagues around the world (verified Dec 2026)
export const REST_OF_WORLD_PLAYERS = [
  { name: 'Asger Sørensen', pos: 'CB', age: 30, ovr: 76, pot: 76, flag: '🇩🇰', ego: 60, extClub: 'F.C. København (DEN)' },
  { name: 'Dominik Holec', pos: 'GK', age: 30, ovr: 72, pot: 73, flag: '🇸🇰', ego: 56, extClub: 'Garudayaksa (IDN)' },
  { name: 'Júsuf Hilál', pos: 'ST', age: 31, ovr: 72, pot: 72, flag: '🇧🇭', ego: 64, extClub: 'Al-Salmiya SC (KUW)' },
  { name: 'Daniel Peretz', pos: 'GK', age: 24, ovr: 76, pot: 83, flag: '🇮🇱', ego: 55, extClub: 'Southampton FC (ENG)' },
  { name: 'Thomas Müller', pos: 'CAM', age: 35, ovr: 82, pot: 82, flag: '🇩🇪', ego: 80, extClub: 'Vancouver Whitecaps (MLS)' },
  { name: 'Kingsley Coman', pos: 'LW', age: 28, ovr: 84, pot: 84, flag: '🇫🇷', ego: 80, extClub: 'Al-Nassr (SAU)' },
  { name: 'Exequiel Palacios', pos: 'CM', age: 26, ovr: 84, pot: 86, flag: '🇦🇷', ego: 72, extClub: 'Ipswich Town (ENG)' },
  { name: 'Enzo Millot', pos: 'CAM', age: 22, ovr: 80, pot: 87, flag: '🇫🇷', ego: 70, extClub: 'Al-Diriyah (SAU)' },
  { name: 'Robert Lewandowski', pos: 'ST', age: 36, ovr: 88, pot: 88, flag: '🇵🇱', ego: 88, extClub: 'Chicago Fire (MLS)' },
  { name: 'Rodrigo De Paul', pos: 'CM', age: 30, ovr: 84, pot: 84, flag: '🇦🇷', ego: 82, extClub: 'Inter Miami (MLS)' },
  { name: 'Samuel Lino', pos: 'LW', age: 25, ovr: 82, pot: 86, flag: '🇧🇷', ego: 70, extClub: 'Flamengo (BRA)' },
  { name: 'Antoine Griezmann', pos: 'CAM', age: 33, ovr: 87, pot: 87, flag: '🇫🇷', ego: 84, extClub: 'Orlando City (MLS)' },
  { name: 'Gabriel Martinelli', pos: 'LW', age: 23, ovr: 84, pot: 88, flag: '🇧🇷', ego: 76, extClub: 'Al-Hilal (SAU)' },
  { name: 'Son Heung-min', pos: 'LW', age: 32, ovr: 87, pot: 87, flag: '🇰🇷', ego: 82, extClub: 'Los Angeles FC (MLS)' },
  { name: 'Ollie Watkins', pos: 'ST', age: 29, ovr: 85, pot: 85, flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', ego: 76, extClub: 'Al-Hilal (SAU)' },
  { name: 'Theo Hernández', pos: 'LB', age: 27, ovr: 87, pot: 88, flag: '🇫🇷', ego: 86, extClub: 'Al-Hilal (SAU)' },
  { name: 'Tijjani Reijnders', pos: 'CM', age: 26, ovr: 84, pot: 87, flag: '🇳🇱', ego: 74, extClub: 'Al-Qadsiah (SAU)' },
  { name: 'Mateo Retegui', pos: 'ST', age: 25, ovr: 83, pot: 86, flag: '🇮🇹', ego: 76, extClub: 'Al-Qadsiah (SAU)' },
  { name: 'Youssef En-Nesyri', pos: 'ST', age: 29, ovr: 81, pot: 81, flag: '🇲🇦', ego: 76, extClub: 'Al-Ittihad (SAU)' },
  { name: 'Daizen Maeda', pos: 'LW', age: 28, ovr: 78, pot: 79, flag: '🇯🇵', ego: 64, extClub: 'Ipswich Town (ENG)' },
  { name: 'Miguel Borja', pos: 'ST', age: 31, ovr: 78, pot: 78, flag: '🇨🇴', ego: 76, extClub: 'Club América (MEX)' },
  { name: 'Edinson Cavani', pos: 'ST', age: 37, ovr: 79, pot: 79, flag: '🇺🇾', ego: 84, extClub: 'Boca Juniors (ARG)' },
  { name: 'Kevin Zenón', pos: 'LW', age: 23, ovr: 77, pot: 84, flag: '🇦🇷', ego: 68, extClub: 'Atlas (MEX)' },
  { name: 'Thiago Almada', pos: 'CAM', age: 23, ovr: 81, pot: 87, flag: '🇦🇷', ego: 76, extClub: 'River Plate (ARG)' },
  { name: 'Pedro', pos: 'ST', age: 27, ovr: 81, pot: 82, flag: '🇧🇷', ego: 76, extClub: 'Flamengo (BRA)' },
  { name: 'Giorgian de Arrascaeta', pos: 'CAM', age: 30, ovr: 82, pot: 82, flag: '🇺🇾', ego: 80, extClub: 'Flamengo (BRA)' },
  { name: 'Neymar Jr.', pos: 'LW', age: 34, ovr: 84, pot: 84, flag: '🇧🇷', ego: 98, extClub: 'Santos FC (BRA)' },
  { name: 'Memphis Depay', pos: 'ST', age: 32, ovr: 81, pot: 81, flag: '🇳🇱', ego: 86, extClub: 'Corinthians (BRA)' },
  { name: 'Lionel Messi', pos: 'RW', age: 39, ovr: 87, pot: 87, flag: '🇦🇷', ego: 95, extClub: 'Inter Miami (MLS)' },
  { name: 'Luis Suárez', pos: 'ST', age: 39, ovr: 80, pot: 80, flag: '🇺🇾', ego: 86, extClub: 'Inter Miami (MLS)' },
  { name: 'Riqui Puig', pos: 'CM', age: 27, ovr: 80, pot: 84, flag: '🇪🇸', ego: 76, extClub: 'LA Galaxy (MLS)' },
  { name: 'Marco Reus', pos: 'CAM', age: 37, ovr: 78, pot: 78, flag: '🇩🇪', ego: 78, extClub: 'LA Galaxy (MLS)' },
  { name: 'Cristiano Ronaldo', pos: 'ST', age: 41, ovr: 85, pot: 85, flag: '🇵🇹', ego: 99, extClub: 'Al-Nassr (SAU)' },
  { name: 'Sadio Mané', pos: 'LW', age: 34, ovr: 82, pot: 82, flag: '🇸🇳', ego: 84, extClub: 'Al-Nassr (SAU)' },
  { name: 'Aleksandar Mitrović', pos: 'ST', age: 32, ovr: 84, pot: 84, flag: '🇷🇸', ego: 82, extClub: 'Al-Rayyan (QAT)' },
  { name: 'Rúben Neves', pos: 'CDM', age: 29, ovr: 84, pot: 85, flag: '🇵🇹', ego: 80, extClub: 'Al-Hilal (SAU)' },
  { name: 'Sergej Milinković-Savić', pos: 'CM', age: 31, ovr: 85, pot: 85, flag: '🇷🇸', ego: 84, extClub: 'Al-Hilal (SAU)' },
  { name: 'Ángel Di María', pos: 'RW', age: 38, ovr: 82, pot: 82, flag: '🇦🇷', ego: 85, extClub: 'Rosario Central (ARG)' },
  { name: 'Kyogo Furuhashi', pos: 'ST', age: 31, ovr: 79, pot: 79, flag: '🇯🇵', ego: 66, extClub: 'LA Galaxy (MLS)' },
  { name: 'Ewerton', pos: 'LW', age: 28, ovr: 77, pot: 78, flag: '🇧🇷', ego: 74, extClub: 'Pyramids FC (EGY)' },
  { name: 'Lukáš Haraslín', pos: 'LW', age: 30, ovr: 79, pot: 79, flag: '🇸🇰', ego: 76, extClub: 'Al-Fateh (SAU)' },
  { name: 'Albion Rrahmani', pos: 'ST', age: 26, ovr: 77, pot: 82, flag: '🇽🇰', ego: 72, extClub: 'Venezia FC (ITA)' },
  { name: 'Veljko Birmančević', pos: 'LW', age: 28, ovr: 78, pot: 79, flag: '🇷🇸', ego: 78, extClub: 'Ferencváros (HUN)' }
];
