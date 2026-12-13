export interface Game {
  id: number;
  title: string;
  category: string;
  rating: number;
  iconPath?: string;
  badge?: {
    text: string;
    color: string;
  };
}

export interface FrontPageConfig {
  type: 'frontpage';
  background: string;
  profilePicture: string;
  title: string;
  description: string;
}

export interface PageConfig {
  type?: 'games';
  title: string;
  background: string;
  tilesPerPage: number;
  games: Game[];
}

export type PageItem = FrontPageConfig | PageConfig;

export const pagesConfig: PageItem[] = [
  {
    type: 'frontpage',
    background: '#000000',
    profilePicture: '/fav-games/images/crab-rave.gif',
    title: 'Mi Games',
    description: 'mijn games',
  },
  {
    title: "Wii U",
    background: "#000000",
    tilesPerPage: 5,
    games: [
      {
        id: 1,
        title: 'Pokkén Tournament',
        category: 'de og pokemon game',
        rating: 9.8,
        iconPath: '/fav-games/images/pokkentournament.jpg',
      },
      {
        id: 2,
        title: 'Poképark',
        category: 'gewoon een klassieker',
        rating: 9,
        iconPath: '/fav-games/images/pokepark.png',
      },
      {
        id: 3,
        title: 'The Legend of Zelda: The Wind Waker',
        category: 'enige zelda game die ik ooit gespeeld heb',
        rating: 6,
        iconPath: '/fav-games/images/zeldawindwaker.jpg',
      },
      {
        id: 4,
        title: 'Paper Mario: Color Splash',
        category: 'leuke story, uniek, ook leuke combat',
        rating: 7,
        iconPath: '/fav-games/images/papermariocolorsplash.jpg',
      },
      {
        id: 5,
        title: 'LEGO Marvels Avengers',
        category: 'eerste open world game hit toch wel wat different',
        rating: 9.8,
        iconPath: '/fav-games/images/legomarvelavengers.png',
      },
    ]
  },
  {
    title: "Bioshock",
    background: "#000000",
    tilesPerPage: 1,
    games: [
      {
        id: 7,
        title: 'BioShock Remastered',
        category: 'eerste pc story game, beetje matig, oude graphics, kon story niet echt appreciëren',
        rating: 5.4,
        iconPath: '/fav-games/images/bioshockremaster.jpg',
      },
    ]
  },
  {
    title: "Tomb Raider Trilogy",
    background: "#000000",
    tilesPerPage: 3,
    games: [
      {
        id: 8,
        title: 'Tomb Raider',
        category: 'beste combat, sluipen, goeie story',
        rating: 9.1,
        iconPath: '/fav-games/images/tombraider.jpg',
      },
      {
        id: 9,
        title: 'Rise of the Tomb Raider',
        category: 'beste combat, sluipen, goeie story',
        rating: 9.1,
        iconPath: '/fav-games/images/riseofthetombraider.png',
      },
      {
        id: 10,
        title: 'Shadow of the Tomb Raider',
        category: 'beste combat, sluipen, goeie story',
        rating: 9.1,
        iconPath: '/fav-games/images/shadowofthetombraider.jpg',
      },
    ]
  },
  {
    title: "33",
    background: "#000000",
    tilesPerPage: 2,
    games: [
      {
        id: 11,
        title: 'Fallout 3',
        category: 'leuk idee, grote map maar ben er halverwege mee gestopt omdat het saaie story had',
        rating: 4,
        iconPath: '/fav-games/images/fallout3.png',
      },
      {
        id: 12,
        title: 'Borderlands 3',
        category: 'nice artstyle, maar na een tijd een beetje eentonig met gewoon van boss naar boss te gaan',
        rating: 6,
        iconPath: '/fav-games/images/borderlands3.jpg',
      },
    ]
  },
  {
    title: "SWTD",
    background: "#000000",
    tilesPerPage: 1,
    games: [
      {
        id: 13,
        title: 'Still Wakes the Deep',
        category: 'toen net uitgekomen, nice story, goede graphics ',
        rating: 8,
        iconPath: '/fav-games/images/stillwakesthedeep.jpg',
      },
    ]
  },
  {
    title: "Firewatch",
    background: "#000000",
    tilesPerPage: 1,
    games: [
      {
        id: 14,
        title: 'Firewatch',
        category: 'zomer 2025 vibes, mooie graphics, leuk, kort',
        rating: 8.5,
        iconPath: '/fav-games/images/firewatch.jpg',
      },
    ]
  },
  {
    title: "Resident Evil",
    background: "#000000", // black
    tilesPerPage: 4,
    games: [
      {
        id: 15,
        title: 'Resident Evil 0',
        category: 'echt wel leuke puzzels die goed in elkaar zitten, maar je ziet wel echt aan alles dat het spel gewoon oud is en geen goede animaties heeft wat de story wel hard raakt',
        rating: 5.7,
        badge: {
          text: '(12/ʼ26)',
          color: '#ffd700'
        },
        iconPath: '/fav-games/images/re0.jpg',
      },
      {
        id: 15,
        title: 'Resident Evil 7: Biohazard',
        category: 'ok story, goed einde, goede graphics',
        rating: 7,
        iconPath: '/fav-games/images/residentevil7.jpg',
      },
      {
        id: 15,
        title: 'Resident Evil 8: Village',
        category: 'ik vond hem beter als de vorige omdat ik de story beter kon volgen, ik vond het echt wel een engaging verhaal, soms oprecht eng, leuke puzzels',
        rating: 7.8,
        badge: {
          text: '(09/ʼ26)',
          color: '#ffd700'
        },
        iconPath: '/fav-games/images/residentevil8.jpg',
      },
            {
        id: 15,
        title: 'Resident Evil 9: Requiem',
        category: 'oprecht goed, leuke mix van karakters, leuke gameplay',
        rating: 7.7,
        badge: {
          text: '(10/ʼ26)',
          color: '#ffd700'
        },
        iconPath: '/fav-games/images/residentevil9.jpg',
      },
    ]
  },
  {
    title: "The Evil Within",
    background: "#000000", // black
    tilesPerPage: 1,
    games: [
      {
        id: 16,
        title: 'The Evil Within 2',
        category: 'soms oprecht eng, nice einde, nice story, beste bosses',
        rating: 8.5,
        iconPath: '/fav-games/images/evilwithin2.jpg', // Empty = use default Ethereum icon
      },
    ]
  },
  {
    title: "Red Dead Redemption",
    background: "#000000", // black
    tilesPerPage: 1,
    games: [
      {
        id: 17,
        title: 'Red Dead Redemption 2',
        category: 'een van de beste games die ik al heb gespeeld, mooie graphics zeker voor 2018, kapot nice story',
        rating: 10,
        iconPath: '/fav-games/images/rdr2.jpg', // Empty = use default Ethereum icon
      },
    ]
  },
  {
    title: "Split-Screen Games",
    background: "#000000", // black
    tilesPerPage: 3,
    games: [
      {
        id: 18,
        title: 'It Takes Two',
        category: 'super nice minigames, puzzels maar tering rare story(niet echt zo goed gevolgd), wel heel leuk om samen te spelen',
        rating: 8.5,
        iconPath: '/fav-games/images/ittakestwo.jpg', // Empty = use default Ethereum icon
      },
      {
        id: 19,
        title: 'A Way Out',
        category: 'een beetje een klassieker, sterke story, leuk om samen te doen',
        rating: 8.5,
        iconPath: '/fav-games/images/awayout.jpg',
      },
      {
        id: 19,
        title: 'Reanimal (08/ʼ26)',
        category: 'vage story (bijna geen) maar na achteraf op te zoeken snap je het, coole vibe en monsters, leuke puzzels',
        rating: 6.5,
        badge: {
          text: '(08/ʼ26)',
          color: '#ffd700'
        },
        iconPath: '/fav-games/images/reanimal.jpg',
      },
    ]
  },
  {
    title: "The Last of Us",
    background: "#000000",
    tilesPerPage: 2,
    games: [
      {
        id: 20,
        title: 'The Last of Us Part 1 (Remastered)',
        category: 'een van de beste games die ik ooit heb gespeeld, kapot nice story, w graphics, beetje evil within achtige gameplay',
        rating: 10,
        iconPath: '/fav-games/images/lastofuspart1.jpg', // Empty = use default Ethereum icon
      },
      {
        id: 21,
        title: 'The Last of Us Part 2',
        category: 'een van de beste games die ik ooit heb gespeeld, kapot nice story, w graphics, beetje evil within achtige gameplay',
        rating: 10,
        iconPath: '/fav-games/images/lastofuspart2.jpg',
      },
    ]
  },
  {
    title: "The Stanley Parable",
    background: "#000000", // black
    tilesPerPage: 1,
    games: [
      {
        id: 22,
        title: 'The Stanley Parable',
        category: 'kort maar leuk, beetje existentieel en grappig, eens iets anders',
        rating: 7,
        iconPath: '/fav-games/images/stanleyparable.jpg', // Empty = use default Ethereum icon
      },
    ]
  },
  {
    title: "Spider-Man Games",
    background: "#000000", // black
    tilesPerPage: 3,
    games: [
      {
        id: 23,
        title: 'Marvels Spider-Man Remastered',
        category: 'zit goed in elkaar maar echt een rare en beetje onoriginele story met vlakke karakters',
        rating: 6,
        iconPath: '/fav-games/images/spidermanremaster.png', // Empty = use default Ethereum ic
      },
      {
        id: 24,
        title: 'Marvels Spider-Man Miles Morales',
        category: 'betere combat dan eerste game, iets betere story',
        rating: 6.9,
        iconPath: '/fav-games/images/marvelspidermanmilesmorales.jpg',
      },
      {
        id: 25,
        title: 'Marvels Spider-Man 2',
        category: 'er zijn 2 stories naast elkaar dus nooit saai, maar voelt wel soms alsof gebeurtenissen niet echt veel gewicht hebben in het verhaal, wel goed en spannend einde',
        rating: 6.7,
        iconPath: '/fav-games/images/marvelsspiderman2.jpg',
      },
    ]
  },
  {
    title: "Road 96",
    background: "#000000", // black
    tilesPerPage: 1,
    games: [
      {
        id: 26,
        title: 'Road 96',
        category: 'soms wel goed, beetje firewatch vibe, oldschool graphics, maar sommige dingen aan de story kloppen gewoon niet',
        rating: 5.9,
        iconPath: '/fav-games/images/road96.jpg', // Empty = use default Ethereum ic
      },
    ]
  },
  {
    title: "Far Cry",
    background: "#000000", // black
    tilesPerPage: 1,
    games: [
      {
        id: 26,
        title: 'Far Cry 6',
        category: 'super mooie graphics en wereld en oprecht leuke gameplay(amigos en autos), matige algemene story en slecht einde(gewoon waarom?????) ',
        rating: 7.2,
        iconPath: '/fav-games/images/farcry6.png', // Empty = use default Ethereum ic
      },
    ]
  },
  {
    title: "Alan Wake",
    background: "#000000",
    tilesPerPage: 1,
    games: [
      {
        id: 26,
        title: 'Alan Wake 2',
        category: 'origineel idee, ok einde, goede spanningsopbouw en soundeffects, rare overgang irl deeltjes en ingame deeltjes, geen spel voor hartpatiënten',
        rating: 8.7,
        iconPath: '/fav-games/images/alanwake2.jpg',
      },
    ]
  },
  {
    title: "Detroit: Become Human",
    background: "#000000",
    tilesPerPage: 1,
    games: [
      {
        id: 26,
        title: 'Detroit: Become Human',
        category: 'cool dat je het verhaal kunt bepalen, je geeft veel om de karakters, goed einde, alles is interactief ook het main menu',
        rating: 9,
        iconPath: '/fav-games/images/detroitbecomehuman.jpg',
      },
    ]
  },
    {
    title: "Until Dawn",
    background: "#000000",
    tilesPerPage: 1,
    games: [
      {
        id: 26,
        title: 'Until Dawn',
        category: 'sterke story, op sommige momenten echt wel een grof spel, speelt heel vloeiend met goede cutscenes, wel echt gwn minpunten voor het feit dat de game until dawn heet maar dan geen zieke zonsopgangsscene heeft',
        rating: 8.6,
        iconPath: '/fav-games/images/untildawn.jpg',
      },
    ]
  },
];
