// Clean country-specific procedural name pools (no famous real player surnames)

export const NAME_POOLS = {
  CZ: {
    first: ['Jan', 'Tomáš', 'Lukáš', 'Jakub', 'Matěj', 'Ondřej', 'Filip', 'Adam', 'Václav', 'David', 'Martin', 'Petr', 'Marek', 'Michal', 'Pavel', 'Daniel', 'Štěpán', 'Vojtěch', 'Dominik', 'Patrik', 'Jiří', 'Karel', 'Jaroslav', 'Kryštof', 'Radek', 'Aleš'],
    last: ['Novák', 'Svoboda', 'Novotný', 'Dvořák', 'Černý', 'Procházka', 'Kučera', 'Veselý', 'Horák', 'Němec', 'Marek', 'Pospíšil', 'Pokorný', 'Hájek', 'Král', 'Jelínek', 'Růžička', 'Beneš', 'Fiala', 'Sedláček', 'Doležal', 'Zeman', 'Kolář', 'Navrátil', 'Čermák', 'Vaněk', 'Urban', 'Blažek', 'Kříž', 'Kovář', 'Tichý', 'Bartoš', 'Vlček', 'Štěpánek', 'Holub']
  },
  ENG: {
    first: ['Jack', 'Oliver', 'George', 'Noah', 'Charlie', 'James', 'Liam', 'Mason', 'Callum', 'Ben', 'Sam', 'Luke', 'Ethan', 'Alfie', 'Toby', 'Harvey', 'Lewis', 'Owen', 'Ryan', 'Connor', 'Nathan', 'Max', 'Jake', 'Dylan'],
    last: ['Smith', 'Jones', 'Taylor', 'Brown', 'Williams', 'Wilson', 'Johnson', 'Davies', 'Robinson', 'Wright', 'Thompson', 'Evans', 'Walker', 'White', 'Roberts', 'Green', 'Hall', 'Wood', 'Jackson', 'Clarke', 'Ward', 'Turner', 'Carter', 'Phillips', 'Mitchell', 'Cook', 'Bailey', 'Cooper', 'Richardson', 'Brooks', 'Harrison', 'Bennett']
  },
  ESP: {
    first: ['Carlos', 'Alejandro', 'Pablo', 'Diego', 'Javier', 'Sergio', 'Álvaro', 'Iker', 'Marc', 'Pau', 'Raúl', 'David', 'Miguel', 'Hugo', 'Adrián', 'Lucas', 'Martín', 'Mateo', 'Daniel', 'Mario', 'Iván', 'Rubén', 'Jorge', 'Óscar'],
    last: ['García', 'Rodríguez', 'González', 'Fernández', 'López', 'Martínez', 'Sánchez', 'Pérez', 'Gómez', 'Martín', 'Jiménez', 'Ruiz', 'Hernández', 'Díaz', 'Moreno', 'Muñoz', 'Álvarez', 'Romero', 'Alonso', 'Gutiérrez', 'Navarro', 'Torres', 'Domínguez', 'Vázquez', 'Ramos', 'Gil', 'Serrano', 'Blanco', 'Molina', 'Castro', 'Ortega']
  },
  GER: {
    first: ['Lukas', 'Leon', 'Finn', 'Jonas', 'Noah', 'Elias', 'Paul', 'Felix', 'Maximilian', 'Julian', 'Florian', 'Kai', 'Timo', 'Niclas', 'Robin', 'Moritz', 'Niklas', 'Tobias', 'Jan', 'Tim', 'David', 'Philipp', 'Sebastian', 'Fabian'],
    last: ['Schmidt', 'Schneider', 'Fischer', 'Weber', 'Meyer', 'Wagner', 'Becker', 'Schulz', 'Hoffmann', 'Schäfer', 'Koch', 'Bauer', 'Richter', 'Klein', 'Wolf', 'Schröder', 'Neumann', 'Schwarz', 'Zimmermann', 'Braun', 'Krüger', 'Hofmann', 'Hartmann', 'Lange', 'Schmitt', 'Krause', 'Meier', 'Keller', 'Vogel', 'Fuchs']
  },
  ITA: {
    first: ['Lorenzo', 'Matteo', 'Alessandro', 'Andrea', 'Marco', 'Luca', 'Federico', 'Davide', 'Simone', 'Nicolò', 'Giacomo', 'Riccardo', 'Francesco', 'Tommaso', 'Edoardo', 'Gabriele', 'Filippo', 'Mattia', 'Stefano', 'Daniele', 'Gianluca', 'Pietro', 'Alberto', 'Samuele'],
    last: ['Rossi', 'Russo', 'Ferrari', 'Esposito', 'Bianchi', 'Romano', 'Colombo', 'Ricci', 'Marino', 'Greco', 'Bruno', 'Gallo', 'Conti', 'De Luca', 'Mancini', 'Costa', 'Giordano', 'Rizzo', 'Lombardi', 'Moretti', 'Barbieri', 'Fontana', 'Santoro', 'Mariani', 'Rinaldi', 'Caruso', 'Ferrara', 'Galli', 'Martini', 'Leone']
  },
  FRA: {
    first: ['Lucas', 'Léo', 'Gabriel', 'Raphaël', 'Arthur', 'Louis', 'Jules', 'Adam', 'Hugo', 'Théo', 'Antoine', 'Enzo', 'Mathis', 'Nathan', 'Maxime', 'Clément', 'Baptiste', 'Romain', 'Julien', 'Quentin', 'Florian', 'Alexis', 'Yanis', 'Nolan'],
    last: ['Martin', 'Bernard', 'Thomas', 'Petit', 'Robert', 'Richard', 'Durand', 'Dubois', 'Moreau', 'Laurent', 'Simon', 'Michel', 'Lefebvre', 'Leroy', 'Roux', 'David', 'Bertrand', 'Morel', 'Fournier', 'Girard', 'Bonnet', 'Dupont', 'Lambert', 'Fontaine', 'Rousseau', 'Vincent', 'Chevalier', 'Mercier', 'Blanc', 'Garnier']
  },
  INT: {
    first: ['Mateo', 'Thiago', 'Gabriel', 'Rodrigo', 'Bruno', 'Diogo', 'Rafael', 'Ivan', 'Viktor', 'Sadio', 'Daan', 'Marek', 'Dávid', 'Piotr', 'Miloš', 'Stefan', 'Emil', 'Kasper', 'Youssef', 'Kofi', 'Renato', 'Tiago', 'Bram', 'Sander'],
    last: ['Silva', 'Santos', 'Oliveira', 'Souza', 'Pereira', 'Costa', 'Mendes', 'Teixeira', 'Ribeiro', 'Nogueira', 'Babic', 'Horvat', 'Kovac', 'Jansen', 'Bakker', 'Visser', 'Smit', 'Kowalski', 'Nowak', 'Wisniewski', 'Varga', 'Toth', 'Nagy', 'Hansen', 'Nielsen', 'Lind', 'Berg', 'Traoré', 'Diallo', 'Mensah', 'Boateng', 'Tanaka', 'Sato']
  }
};

export const NATIONALITIES = [
  { code: 'CZ', flag: '🇨🇿', name: 'Česko' },
  { code: 'ENG', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', name: 'Anglie' },
  { code: 'ESP', flag: '🇪🇸', name: 'Španělsko' },
  { code: 'GER', flag: '🇩🇪', name: 'Německo' },
  { code: 'ITA', flag: '🇮🇹', name: 'Itálie' },
  { code: 'FRA', flag: '🇫🇷', name: 'Francie' },
  { code: 'INT', flag: '🌍', name: 'Mezinárodní' }
];

export function randomName(countryCode) {
  const useLocal = Math.random() < 0.74 && NAME_POOLS[countryCode];
  const poolKey = useLocal ? countryCode : (Math.random() < 0.55 ? 'INT' : Object.keys(NAME_POOLS)[Math.floor(Math.random() * 6)]);
  const pool = NAME_POOLS[poolKey] || NAME_POOLS.INT;
  const f = pool.first[Math.floor(Math.random() * pool.first.length)];
  const l = pool.last[Math.floor(Math.random() * pool.last.length)];
  const nat = NATIONALITIES.find(n => n.code === poolKey) || NATIONALITIES[6];
  return {
    name: `${f.charAt(0).toUpperCase() + f.slice(1)} ${l.charAt(0).toUpperCase() + l.slice(1)}`,
    nat: nat.code,
    flag: nat.flag
  };
}
