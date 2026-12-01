const bords = [
  {
    image: "./borden/8.png",
    betekenis: "Verleen voorrang aan bestuurders op de kruisende weg",
  },
  {
    image: "./borden/9.png",
    betekenis: "Stop; verleen voorrang aan bestuurders op de kruisende weg",
    questions: [
      {
        question: "Note:",
        answer: "Geef voetgangers niet voorrang, ook als je moet stoppen",
      },
    ],
  },
  {
    image: "./borden/10.png",
    betekenis: "Voorrangskruispunt",
  },
  {
    image: "./borden/11.png",
    betekenis: "Gevaarlijk kruispunt",
  },
  {
    image: "./borden/12.png",
    betekenis:
      "Gesloten voor: trekkers, fietsen, snorfietsen, bromfietsen, brommobielen, en gehandicaptenvoertuigen, ruiters, vee,",
  },
  {
    image: "./borden/13.png",
    betekenis: "Gesloten voor: trekkers",
    questions: [
      {
        question: "Note:",
        answer:
          "Gesloten voor trekkers = Verboden voor langzaam rijdende voertuigen, bijv gehandicaptenvoertuigen",
      },
    ]
  },
  {
    image: "./borden/14.png",
    betekenis: "Voetpad",
  },
  {
    image: "./borden/15.png",
    betekenis: "Groot wild",
    questions: [
      {
        question:
          "Wanneer is het risico het grootst dat groot wild oversteekt?",
        answer: "In het donker",
      },
      {
        question: "Is het nu verstandig om grootlicht te voeren?",
        answer: "Nee",
      },
      {
        question: "Word je hier gewaarschuwd voor losloped vee?",
        answer: "Nee",
      },
    ],
  },
  {
    image: "./borden/16.png",
    betekenis: "Loslopend Vee",
  },
  {
    image: "./borden/17.png",
    betekenis: "File",
    questions: [
      {
        question:
          "Word je hier gewaarschuwd voor langzaam rijdende voertuigen?",
        answer: "Ja",
      },
    ],
  },
  {
    image: "./borden/18.png",
    betekenis: "in- en uitschuifbare paal",
    questions: [
      {
        question: "Word je hier gewaarschuwd voor een verkeersdrempel?",
        answer: "Nee",
      },
    ],
  },
  {
    image: "./borden/19.png",
    betekenis: "Vallende rotsen",
  },
  {
    image: "./borden/20.png",
    betekenis: "Rijbaanversmalling",
  },
  {
    image: "./borden/21.png",
    betekenis: "Gesloten voor alle motorvoertuigen",
  },
  {
    image: "./borden/22.png",
    betekenis: "Gesloten voor motorvoertuigen op meer dan twee wielen",
    questions: [
      {
        question: "Geldt ook voor een motor met een zijspan",
        answer: "Ja",
      },
    ],
  },
  {
    image: "./borden/23.png",
    betekenis:
      "Eenrichtingsweg, in deze richting gesloten voor voertuigen, ruiters en geleiders van rij- of trekdieren of vee",
  },
  {
    image: "./borden/24.png",
    betekenis: "Fietsstraat",
  },
  {
    image: "./borden/25.png",
    betekenis: "Ijzel of sneeuw",
    questions: [
      {
        question: "Waar waarschuwt dit bord je voor?",
        answer: "Een glad wegdek",
      },
    ],
  },
  {
    image: "./borden/26.png",
    betekenis: "Slecht zicht door sneeuw, regen of mist",
    questions: [
      {
        question: "Geldt deze waarschuwing alleen bij hevige regenval?",
        answer: "Nee",
      },
    ],
  },
  {
    image: "./borden/27.png",
    betekenis: "Slipgevaar",
    questions: [
      {
        question: "Geldt deze waarschuwing alleen als de weg nat is?",
        answer: "Nee",
      },
    ],
  },
  {
    image: "./borden/28.png",
    betekenis: "Zijwind",
    questions: [
      {
        question: "Je ziet dit bord. Wat doe je?",
        answer: "Snelheid verminderen",
      },
      {
        question: "Waar kun je dit waarschuwingsbord tegen komen?",
        answer: "Autosnelweg",
      },
    ],
  },
  {
    image: "./borden/29.png",
    betekenis: "Daling",
    questions: [
      {
        question: "Wat moet je doen bij een steile daling?",
        answer: "Terugschakelen",
      },
    ],
  },
  {
    image: "./borden/30.png",
    betekenis: "Bushalte / tramhalte",
  },
  {
    image: "./borden/31.png",
    betekenis: "Rijbaan of rijstrook voor bus en tram",
  },
  {
    image: "./borden/32.png",
    betekenis: "Verkeerstunnel",
    questions: [
      {
        question: "Waar staat het nummer voor?",
        answer: "Lengte van de tunnel",
      },
    ],
  },
  {
    image: "./borden/33.png",
    betekenis: "Overweg over 80/160/240",
    questions: [
      {
        question:
          "Hoe kunnen wij weten aan welke kant van de weg deze bord staat?",
        answer:
          "Onderkant van de lijn wijst naar de weg, zo kan je achterhalen aan welke kant van de weg (link/rechts) dit bord staat",
      },
      {
        question: "Aan welke kant rij je dit verkeersbord voorbij?",
        answer:
          "Met andere woorden: waar is je auto geplaatst als je het bord voorbij rijdt?",
      },
    ],
  },
  {
    image: "./borden/34.png",
    betekenis: "Uitwijkplaats rechts van de weg",
    questions: [
      {
        question: "Wat moet je doen?",
        answer: "Uitwijken voor tegenliggers",
      },
    ],
  },
  {
    image: "./borden/35.png",
    betekenis: "S-bocht(en), eerst naar links",
    questions: [
      {
        question: "Kun je eerst een bocht naar rechts verwachten?",
        answer: "Nee",
      },
    ],
  },
  {
    image: "./borden/36.png",
    betekenis: "Route voor bepaalde woonwijk",
  },
  {
    image: "./borden/37.png",
    betekenis: "Viaduct symbool (GEEN tunnel of wegversmalling)",
  },
  {
    image: "./borden/38.png",
    betekenis:
      "Vrachtwagens die gevaarlijke stoffen vervoeren, zijn verplicht deze rijstrook te gebruiken",
    questions: [
      {
        question: "Mag je op die weg rijden?",
        answer: "Je mag op weg met gevaarlijke stoffen bord rijden",
      },
    ],
  },
  {
    image: "./borden/39.png",
    betekenis: "Route voor het vervoer van bepaalde gevaarlijke stoffen",
  },
  {
    image: "./borden/40.png",
    betekenis: "Gesloten voor voertuigen met bepaalde gevaarlijke stoffen",
  },
  {
    image: "./borden/41.png",
    betekenis:
      "Verbod voor bestuurders door te gaan bij nadering van verkeer uit tegengestelde richting",
    questions: [
      {
        question: "Geeft dit bord een wegversmalling aan?",
        answer: "Ja",
      },
    ],
  },
  {
    image: "./borden/42.png",
    betekenis:
      "Bestuurders uit tegengestelde richting moeten verkeer dat van deze richting nadert voor laten gaan",
  },
  {
    image: "./borden/43.png",
    betekenis: "Bocht naar links",
    questions: [
      {
        question: "Note:",
        answer:
          "Bij dit bord moet je extra rekening houden met tegenliggers dan bij een bord met bocht naar rechts",
      },
    ],
  },
  {
    image: "./borden/44.png",
    betekenis: "Bocht naar rechts",
  },
  {
    image: "./borden/45.png",
    betekenis: "Overstekende kinderen",
  },
  {
    image: "./borden/46.png",
    betekenis: "Vluchthaven",
    questions: [
      {
        question: "Wanneer mag je vluchthaven gebruiken?",
        answer: "Op vluchthaven mag je staan alleen in geval van nood",
      },
    ],
  },
  {
    image: "./borden/47.png",
    betekenis: "Einde van alle door verkeersborden aangegeven verboden",
    questions: [
      {
        question: "Note:",
        answer: "Maar geldt niet voor de maximumsnelheden",
      },
    ],
  },
  {
    image: "./borden/48.png",
    betekenis:
      "Einde van alle op een elektronisch signaleringsbord aangegeven verboden",
    questions: [
      {
        question: "Note:",
        answer:
          "Geldt ook als de maximumsnelheid op de matrixbord is eerder aangegeven dan geldt dat niet meer",
      },
    ],
  },
  {
    image: "./borden/49.png",
    betekenis: "Eenrichtingsweg / Verplichte Rijrichting",
    questions: [
      {
        question: "Note:",
        answer:
          "Het verschil tussen deze twee borden is dat je bij het ronde borden (verplicht rijrichting) altijd een tegenligger verwachten",
      },
      {
        question: "Bij welke bord moet je verplicht rechtdoor rijden?",
        answer:
          "Bij het ronde bord (verplicht rijrichting) moet je verplicht rechtdoor rijden.",
      },
      {
        question: "Bij welke kant van een eenrichtingsweg mag je parkeren?",
        answer: "Aan beide richtingen",
      },
    ],
  },
  {
    image: "./borden/50.png",
    betekenis: "Weg omleidingsbord",
    questions: [
      {
        question: "Note:",
        answer:
          "Geel weg omleidingsbord. Bij gele weg omleidingsborden, mag alles, gebeurt alles, en kan je alles verwachten",
      },
    ],
  },
  {
    image: "./borden/53.png",
    betekenis: "Matrixbord Fileverkeer",
  },
  {
    image: "./borden/54.png",
    betekenis: "Matrixbord vertraging",
    questions: [
      {
        question: "Note:",
        answer:
          "Om te achterhalen welke weg meer vertraging heeft moet je niet de cijfers bij elkaar tellen, maar kijken wat na het plusje staat",
      },
    ],
  },
  {
    image: "./borden/55.svg",
    betekenis: "Maximumsnelheid",
    questions: [
      {
        question: "Note:",
        answer:
          "Als snelheid op de matrixborden staat, dan is dat de maximumsnelheid. Matrixborden geven nooit een advies snelheid.",
      },
    ],
  },
  {
    image: "./borden/57.jpg",
    betekenis: "Taperaansluiting",
    questions: [
      {
        question: "Note:",
        answer: "Geeft aan dat 4 rijstroken worden gemerged tot 3 rijstroken",
      },
    ],
  },
  {
    image: "./borden/58.jpg",
    betekenis: "Ruiterspad",
    questions: [
      {
        question: "Note:",
        answer:
          "Als dit op de weg staat dan moet een ruiter gebruik maken van het pad en niet van de rijbaan",
      },
    ],
  },
  {
    image: "./borden/59.jpg",
    betekenis: "Woonerf",
    questions: [
      {
        question:
          "Wie mogen binnen een erf de weg (de rijbaan) over de volle breedte gebruiken?",
        answer: "Voetgangers",
      },
    ],
  },
  {
    image: "./borden/60.jpg",
    betekenis: "Bebouwde kom",
    questions: [
      {
        question: "Geeft dit bord een maximale snelheid aan?",
        answer: "Ja 50km/h",
      },
    ],
  },
  {
    image: "./borden/61.png",
    betekenis: "Motorvoertuigen met een beperkte snelheid",
    questions: [
      {
        question: "Note:",
        answer:
          "Dit bord zie je niet op de weg, maar op de achterkant van de motorvoertuigen met beperkte snelheid",
      },
    ],
  },
  {
    image: "./borden/62.png",
    betekenis: "Maximumsnelheid 50 km/u",
  },
  {
    image: "./borden/63.png",
    betekenis: "Adviessnelheid 50 km/u",
  },
  {
    image: "./borden/64.png",
    betekenis: "Maximumsnelheid 100 km/u",
  },
  {
    image: "./borden/65.png",
    betekenis: "Deze rijstrook gaat sluiten, ga naar de rechter rijbaan",
    questions: [
      {
        question: "Word je hier gewaarschuwd voor een afgesloten rijstrook?",
        answer: "Ja",
      },
    ],
  },
  {
    image: "./borden/66.png",
    betekenis: "Deze rijstrook is gesloten, verboden voor verkeer",
  },
  {
    image: "./borden/67.png",
    betekenis: "Deze rijstrook is open voor verkeer",
  },
  {
    image: "./borden/68.png",
    betekenis: "Voorrangsweg",
  },
  {
    image: "./borden/69.png",
    betekenis: "Afbuigende voorrangsweg bij kruispunt",
  },
  {
    image: "./borden/70.png",
    betekenis: "Gesloten voor fietsen en gehandicaptvoertuigen zonder motor",
  },
  {
    image: "./borden/71.png",
    betekenis:
      "Gesloten voor fietsen, bromfietsen en gehandicaptvoertuigen zonder motor",
  },
  {
    image: "./borden/72.png",
    betekenis:
      "Gesloten voor bromfietsen, snorfietsen en gehandicaptvoertuigen met werkende motor",
  },
  {
    image: "./borden/73.png",
    betekenis:
      "Gesloten voor voertuigen (inclusief lading) langer dan aangegeven op het bord",
  },
  {
    image: "./borden/74.png",
    betekenis:
      "Gesloten voor voertuigen (inclusief lading) breder dan aangegeven op het bord",
  },
  {
    image: "./borden/75.png",
    betekenis:
      "Gesloten voor voertuigen (inclusief lading) hoger dan aangegeven op het bord",
  },
  {
    image: "./borden/76.png",
    betekenis:
      "Gesloten voor personen en bedrijfsautos of vrachtwagen met een dieselmotor vanwege milieuzone",
  },
  {
    image: "./borden/77.png",
    betekenis: "Begin milieuzone voor voertuigen met emissieklasse 3 en hoger",
  },
  {
    image: "./borden/78.png",
    betekenis: "Gesloten voor voertuigen zwaarder dan 5,4 ton",
  },
  {
    image: "./borden/79.png",
    betekenis: "Keerverbod",
  },
  {
    image: "./borden/80.png",
    betekenis: "Stoppen en halthouden",
  },
  {
    image: "./borden/81.png",
    betekenis: "Rijbaan of rijstrook alleen voor vrachtwagens",
  },
  {
    image: "./borden/82.png",
    betekenis: "Weg gesloten in beide richtingen",
  },
  {
    image: "./borden/83.png",
    betekenis: "Inrijden toegestaan",
  },
  {
    image: "./borden/84.png",
    betekenis: "Doorgaande rijstroken met einde rijstrook links",
  },
  {
    image: "./borden/85.png",
    betekenis: "Doorgaande rijstroken met splitsting naar rechts",
  },
  {
    image: "./borden/86.png",
    betekenis: "Bromfietsers moeten naar links",
  },
  {
    image: "./borden/87.png",
    betekenis: "Snorfietsers moeten naar links",
  },
  {
    image: "./borden/88.png",
    betekenis: "Verbod voor motorvoertuigen om elkaar in te halen",
    questions: [
      {
        question: "Note:",
        answer:
          "Hier mogen motorvoertuigen elkaar niet inhalen. Voor een brommobiel gelden dezelfde verkeersregels als voor een motorvoertuig, ook al is het geen motorvoertuig, dus je mag bij dit bord geen brommobiel inhalen.",
      },
    ],
  },
  {
    image: "./borden/89.png",
    betekenis: "Verbod voor vrachtwagens om motorvoertuigen in te halen",
  },
  {
    image: "./borden/90.png",
    betekenis: "Waarschuwing voor tegenliggers",
  },
  {
    image: "./borden/91.png",
    betekenis: "Waarschuwing voor verkeerslichten",
  },
  {
    image: "./borden/92.png",
    betekenis: "Waarschuwing voor fietsers en bromfietsers",
  },
  {
    image: "./borden/93.png",
    betekenis: "Waarschuwing voor losliggende stenen",
    questions: [
      {
        question: "Note:",
        answer: "Je kan op deze weg ook nog slipgevaar verwachten",
      },
    ],
  },
  {
    image: "./borden/94.png",
    betekenis: "Waarschuwing voor een voetgangersoversteekplaats",
  },
  {
    image: "./borden/95.png",
    betekenis: "Waarschuwing voor voetgangers",
    questions: [
      {
        question: "Note:",
        answer: "Geef voetgangers geen voorrang hierbij",
      },
    ],
  },
  {
    image: "./borden/96.png",
    betekenis: "Waarschuwing voor een beweegbare brug",
  },
  {
    image: "./borden/97.png",
    betekenis: "Waarschuwing voor een kade of rivieroever",
  },
  {
    image: "./borden/98.png",
    betekenis:
      "Waarschuwing de aard van het gevaar staat aangegeven op een onderbord",
  },
  {
    image: "./borden/99.png",
    betekenis: "Waarschuwing verkeersdrempel",
  },
  {
    image: "./borden/100.png",
    betekenis: "Waarschuwing slecht wegdek",
  },
  {
    image: "./borden/101.png",
    betekenis: "Waarschuwing voor een overweg met enkelspoor zonder slagbomen",
  },
  {
    image: "./borden/102.png",
    betekenis:
      "Waarschuwing voor een overweg met twee of meer sporen zonder slagbomen",
  },
  {
    image: "./borden/103.png",
    betekenis: "Splitsing autosnelweg",
  },
  {
    image: "./borden/104.png",
    betekenis: "Onderbroken of smalle vluchtstrook",
  },
  {
    image: "./borden/105.png",
    betekenis: "Bocht naar links",
  },
  {
    image: "./borden/106.png",
    betekenis: "Uitgang of afrit autosnelweg",
  },
  {
    image: "./borden/107.png",
    betekenis: "Uitwijkroute naar rechts",
  },
  {
    image: "./borden/108.png",
    betekenis: "Hoge temperatuur of weinig koelvloeistof",
    questions: [
      {
        question: "Bijbehorende examenvraag:",
        answer: "Welk symbool geeft aan dat de motor oververhit is?",
      },
      {
        question: "Wanneer kan je de vloeistof controleren?",
        answer: "Voor de aanvang van het rit",
      },
    ],
  },
  {
    image: "./borden/109.png",
    betekenis: "Storing ABS systeem",
    questions: [
      {
        question: "Bijbehorende examenvraag:",
        answer: "Welk symbool heeft met remmen te maken?",
      },
      {
        question: "Wat is het voordeel van het anti-blokkeringsssysteem (ABS)?",
        answer: "Het houdt de auto bestuurbaar bij hard remmen",
      },
      {
        question: "Note:",
        answer:
          "Als dit lampje rood brandt dan hoef je niet direct te stoppen, maar het betekent dat de ABS niet werkt",
      },
    ],
  },
  {
    image: "./borden/110.png",
    betekenis: "Motorprobleem",
  },
  {
    image: "./borden/111.png",
    betekenis: "Accu probleem",
    questions: [
      {
        question: "Note",
        answer: "Dit symbool staat voor zowel de accu en dynamo",
      },
    ],
  },
  {
    image: "./borden/112.png",
    betekenis: "Te weinig of geen motorolie",
    questions: [
      {
        question:
          "Wanneer kan het niveau van de motorolie het beste gecontroleerd worden?",
        answer: "Alleen bij een koude motor",
      },
    ],
  },
  {
    image: "./borden/113.png",
    betekenis: "Weinig of geen brandstof",
  },
  {
    image: "./borden/114.png",
    betekenis: "Lage bandenspanning",
  },
  {
    image: "./borden/115.png",
    betekenis: "Achterruitverwarming staat aan",
  },
  {
    image: "./borden/116.png",
    betekenis: "Voorruitverwarming staat aan",
  },
  {
    image: "./borden/117.png",
    betekenis: "Cruisecontrol",
    questions: [
      {
        question: "Wat is het nadeel van cruisecontrol?",
        answer:
          "Het rijden wordt makkelijker waardoor oplettendheid kan verminderen",
      },
    ],
  },
  {
    image: "./borden/118.png",
    betekenis: "Ruitenwissers staan aan",
  },
  {
    image: "./borden/119.png",
    betekenis: "Start-stop inschakelen",
  },
  {
    image: "./borden/120.jpg",
    betekenis:
      "Hier mag je niet inrijden als je een aanhanger achter je (vracht-) auto hebt.",
    questions: [
      {
        question: "Geldt dit bord ook als je een auto sleept?",
        answer: "Ja",
      },
    ],
  },
  {
    image: "./borden/121.jpg",
    betekenis: "Einde woonerf",
    questions: [
      {
        question: "Note:",
        answer:
          "Bij het verlaten van een woonerf (einde woonerf) moet je voorrang verlenen aan al het overige weggebruikers op de weg die je oprijdt (ook aan voetgangers)",
      },
    ],
  },
  {
    image: "./borden/122.png",
    betekenis: "Uitwijkplaats links van de weg",
  },
  {
    image: "./borden/123.jpg",
    betekenis: "Waarschuwing voor bestuurders van beide kanten",
    questions: [
      {
        question: "Note:",
        answer:
          "Als je dit bord ziet onder een STOP bord, dan betekent het niet dat de STOP alleen voor de fietsers en snorfietsers geldt, maar dit bord is een extra waarschuwing",
      },
    ],
  },
  {
    image: "./borden/124.png",
    betekenis:
      "Bij dit bord moet je niet verplicht naar links, het is niet eenrichtingsbord",
  },
  {
    image: "./borden/125.png",
    betekenis: "Parkeerverbod / Stilstaanverbod",
    questions: [
      {
        question: "Welke bord geeft een parkeerverbod aan?",
        answer: "Alleen bord met 1 streep ",
      },
    ],
  },
  {
    image: "./borden/126.png",
    betekenis: "Het is koud (heeft niks te maken met koelvloeistof)",
  },
  {
    image: "./borden/127.png",
    betekenis: "Bromfietsers moeten naar rechts",
    questions: [
      {
        question: "Note:",
        answer:
          "Bij dit bord verlaten de bromfietsers de rijbaan, en gaan rijden op de fietspad. Dus na dit bord kan je geen bromfietsers meer verwachten op de rijbaan",
      },
    ],
  },
  {
    image: "./borden/128.png",
    betekenis:
      "Dit is geen verplichte fietspad, dus jij kan ook nog fietsen op de rijbaan verwachten",
  },
];

const imageElement = document.getElementById("bord-image");
const betekenisElement = document.getElementById("betekenis");
const questionsListElement = document.getElementById("questions-list");
const nextBtn = document.getElementById("next");
const lengthElement = document.getElementById("length");
const originalLength = bords.length;

function InitBord() {
  const bord = getRandomBord();
  imageElement.src = bord.image;
  betekenisElement.innerHTML = `<p class="blur" onclick="revealAnswer(this, '${bord.betekenis}')">#### ### #### ###</p>`;
  questionsListElement.innerHTML = ``;
  bord.questions?.forEach((q) => {
    questionsListElement.innerHTML += `
      <ul class="question-item">
        <li class="question">${q.question}</li>
        <li class="answer blur" onclick="revealAnswer(this, '${q.answer}')">#####</li>
      </ul>`;
  });
  lengthElement.innerHTML = `(${
    originalLength - bords.length
  } / ${originalLength})`;
}

function getRandomBord() {
  const randomIndex = Math.floor(Math.random() * bords.length);
  const randomBord = bords[randomIndex];
  bords.splice(randomIndex, 1);
  return randomBord;
}

function revealAnswer(answerEl, answer) {
  answerEl.innerHTML = answer;
  answerEl.classList.remove("blur");
}

nextBtn.addEventListener("click", () => {
  if (bords.length > 0) {
    InitBord();
  } else {
    document.body.innerHTML = `<div class="finish"><h1>Alle Borden zijn bekeken!</h1></div>`;
  }
});

InitBord();
