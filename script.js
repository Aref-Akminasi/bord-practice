const bords = [
  {
    image: "./borden/8.png",
    betekenis: "Verleen voorrang aan bestuurders op de kruisende weg",
  },
  {
    image: "./borden/9.png",
    betekenis: "Stop; verleen voorrang aan bestuurders op de kruisende weg",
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
    betekenis: "Gesloten voor: trekkers, fietsen, snorfietsen, bromfietsen, brommobielen, en gehandicaptenvoertuigen, ruiters, vee,",
  },
  {
    image: "./borden/13.png",
    betekenis: "Gesloten voor: trekkers",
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
        question: "Wanneer is het risico het grootst dat groot wild oversteekt?",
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
        question: "Word je hier gewaarschuwd voor langzaam rijdende voertuigen?",
        answer: "Ja",
      },
    ]
  },
  {
    image: "./borden/18.png",
    betekenis: "in- en uitschuifbare paal",
     questions: [
      {
        question: "Word je hier gewaarschuwd voor een verkeersdrempel?",
        answer: "Nee",
      },
    ]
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
    ]
  },
  {
    image: "./borden/23.png",
    betekenis: "Eenrichtingsweg, in deze richting gesloten voor voertuigen, ruiters en geleiders van rij- of trekdieren of vee",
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
    ]
  },
  {
    image: "./borden/26.png",
    betekenis: "Slecht zicht door sneeuw, regen of mist",
    questions: [
      {
        question: "Geldt deze waarschuwing alleen bij hevige regenval?",
        answer: "Nee",
      },
    ]
  },
  {
    image: "./borden/27.png",
    betekenis: "Slipgevaar",
    questions: [
      {
        question: "Geldt deze waarschuwing alleen als de weg nat is?",
        answer: "Nee",
      },
    ]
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
    ]
  },
  {
    image: "./borden/29.png",
    betekenis: "Daling",
    questions: [
      {
        question: "Wat moet je doen bij een steile daling?",
        answer: "Terugschakelen",
      },
    ]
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
    ]
  },
  {
    image: "./borden/33.png",
    betekenis: "Overweg over 80/160/240",
    questions: [
      {
        question: "Hoe kunnen wij weten aan welke kant van de weg deze bord staat?",
        answer: "Onderkant van de lijn wijst naar de weg, zo kan je achterhalen aan welke kant van de weg (link/rechts) dit bord staat",
      },
    ]
  },
  {
    image: "./borden/34.png",
    betekenis: "Uitwijkplaats rechts van de weg",
    questions: [
      {
        question: "Wat moet je doen?",
        answer: "Uitwijken voor tegenliggers",
      }
    ]
  },
  {
    image: "./borden/35.png",
    betekenis: "S-bocht(en), eerst naar links",
    questions: [
      {
        question: "Kun je eerst een bocht naar rechts verwachten?",
        answer: "Nee",
      },
    ]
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
    betekenis: "Vrachtwagens die gevaarlijke stoffen vervoeren, zijn verplicht deze rijstrook te gebruiken",
    questions: [
      {
        question: "Mag je op die weg rijden?",
        answer: "Je mag op weg met gevaarlijke stoffen bord rijden",
      },
    ]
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
    betekenis: "Verbod voor bestuurders door te gaan bij nadering van verkeer uit tegengestelde richting",
    questions: [
      {
        question: "Geeft dit bord een wegversmalling aan?",
        answer: "Ja",
      },
    ]
  },
  {
    image: "./borden/42.png",
    betekenis: "Bestuurders uit tegengestelde richting moeten verkeer dat van deze richting nadert voor laten gaan",
  },
  {
    image: "./borden/43.png",
    betekenis: "Bocht naar links",
    questions: [
       {
        question: "Note:",
        answer: "Bij dit bord moet je extra rekening houden met tegenliggers dan bij een bord met bocht naar rechtss",
      },
    ]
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
    ]
  },
  {
    image: "./borden/47.png",
    betekenis: "Einde van alle door verkeersborden aangegeven verboden",
    questions: [
      {
        question: "Note:",
        answer: "Maar geldt niet voor de maximumsnelheden",
      },
    ]
  },
  {
    image: "./borden/48.png",
    betekenis: "Einde van alle op een elektronisch signaleringsbord aangegeven verboden",
    questions: [
      {
        question: "Note:",
        answer: "Geldt ook als de maximumsnelheid op de matrixbord is eerder aangegeven dan geldt dat niet meer",
      },
    ]
  },
  {
    image: "./borden/49.png",
    betekenis: "Eenrichtingsweg / Verplichte Rijrichting",
    questions: [
      {
        question: "Note:",
        answer: "Het verschil tussen deze twee borden is dat je bij het ronde borden (verplicht rijrichting) altijd een tegenligger verwachten",
      },
    ]
  },
  {
    image: "./borden/50.png",
    betekenis: "Weg omleidingsbord",
    questions: [
      {
        question: "Note:",
        answer: "Geel weg omleidingsbord. Bij gele weg omleidingsborden, mag alles, gebeurt alles, en kan je alles verwachten",
      },
    ]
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
        answer: "Om te achterhalen welke weg meer vertraging heeft moet je niet de cijfers bij elkaar tellen, maar kijken wat na het plusje staat",
      },
    ]
  },
  {
    image: "./borden/55.svg",
    betekenis: "Maximumsnelheid",
    questions: [
      {
        question: "Note:",
        answer: "Als snelheid op de matrixborden staat, dan is dat de maximumsnelheid. Matrixborden geven nooit een advies snelheid.",
      },
    ]
  },
  {
    image: "./borden/57.jpg",
    betekenis: "Taperaansluiting",
    questions: [
      {
        question: "Note:",
        answer: "Geeft aan dat 4 rijstroken worden gemerged tot 3 rijstroken",
      },
    ]
  },
  {
    image: "./borden/58.jpg",
    betekenis: "Ruiterspad",
    questions: [
      {
        question: "Note:",
        answer: "Als dit op de weg staat dan moet een ruiter gebruik maken van het pad en niet van de rijbaan",
      },
    ]
  },
  {
    image: "./borden/59.jpg",
    betekenis: "Woonerf",
    questions: [
      {
        question: "Wie mogen binnen een erf de weg over de volle breedte gebruiken?",
        answer: "Voetgangers",
      },
    ]
  },
  {
    image: "./borden/60.jpg",
    betekenis: "Bebouwde kom",
    questions: [
      {
        question: "Geeft dit bord een maximale snelheid aan?",
        answer: "Ja 50km/h",
      },
    ]
  },
   {
    image: "./borden/61.png",
    betekenis: "Motorvoertuigen met een beperkte snelheid",
    questions: [
      {
        question: "Note:",
        answer: "Dit bord zie je niet op de weg, maar op de achterkant van de motorvoertuigen met beperkte snelheid",
      },
    ]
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
  lengthElement.innerHTML = `(${originalLength - (bords.length)} / ${originalLength})`;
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
