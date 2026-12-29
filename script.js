
const clues = {
  watch: {
    title: "The Broken Pocket Watch",
    description: "A gold watch found beside Adrian. It stopped at 11:20 PM.",
    detail: "Clara's initials are engraved on its back. She claims she gifted it to Adrian years ago. The damage suggests a struggle, but the stopped time may have been manipulated.",
    suspect: "Clara"
  },
  contract: {
    title: "The Torn Business Contract",
    description: "A partially destroyed contract found on the desk.",
    detail: "The document reveals unexplained transfers from the company. Victor's signature appears on the agreement, but an expert would need to verify it.",
    suspect: "Victor"
  },
  footprints: {
    title: "The Muddy Footprints",
    description: "Footprints lead from the conservatory towards the study.",
    detail: "The shoeprints resemble Thomas's boots. However, the conservatory was accessible to everyone in the mansion.",
    suspect: "Thomas"
  },
  letter: {
    title: "The Burned Letter",
    description: "A partially burned letter addressed to Victor.",
    detail: "It reads: 'I know what you have done. If you do not return what belongs to me, everyone will know.' The handwriting has not been identified.",
    suspect: "Victor"
  },
  key: {
    title: "The Missing Study Key",
    description: "The spare key is missing from the household key cabinet.",
    detail: "The key register shows that Evelyn accessed the cabinet earlier that evening. She insists she was collecting keys for routine housekeeping.",
    suspect: "Evelyn"
  },
  earring: {
    title: "The Pearl Earring",
    description: "A pearl earring was discovered underneath the study desk.",
    detail: "Clara confirms it is hers, but says she lost it several days before the murder. Nobody can confirm when it arrived in the study.",
    suspect: "Clara"
  },
  photo: {
    title: "The Torn Photograph",
    description: "A photograph of Adrian with another person, whose face has been removed.",
    detail: "Evelyn recognises the photograph but refuses to identify the person. It may reveal a relationship Adrian wanted to keep secret.",
    suspect: "Evelyn"
  },
  medicine: {
    title: "The Unlabelled Medicine",
    description: "An unidentified medicine bottle found in Adrian's drawer.",
    detail: "The label has been removed. Thomas says Adrian occasionally took medication, but nobody has established what was inside this bottle.",
    suspect: "Thomas"
  }
};

const suspects = [
  {
    id: "clara",
    name: "Clara Blackwood",
    role: "The Wife",
    age: 42,
    initial: "C",
    description: "Adrian's wife. Elegant, composed and increasingly distant from her husband.",
    questions: [
      {
        q: "How was your marriage recently?",
        a: "It was complicated. Adrian was planning to change his will. I suppose you could say we were not particularly happy."
      },
      {
        q: "Why was your earring found in the study?",
        clue: "earring",
        a: "That is mine, yes. But I lost it days ago. I cannot tell you how it ended up there."
      },
      {
        q: "Where were you at the time of the murder?",
        a: "In my bedroom. I was alone. I know that sounds convenient, detective, but it is the truth."
      }
    ]
  },
  {
    id: "victor",
    name: "Victor Hale",
    role: "Business Partner",
    age: 46,
    initial: "V",
    description: "Adrian's long-time business partner. Wealthy, persuasive and protective of his reputation.",
    questions: [
      {
        q: "Did you argue with Adrian that night?",
        a: "We had a disagreement about company matters. Nothing unusual. Business partners disagree all the time."
      },
      {
        q: "What do you know about the financial transfers?",
        clue: "contract",
        a: "Those documents are being taken out of context. Adrian approved every transfer. I was simply following his instructions."
      },
      {
        q: "What was the burned letter about?",
        clue: "letter",
        a: "I have never seen that letter. I don't know why Adrian would have written something like that."
      }
    ]
  },
  {
    id: "evelyn",
    name: "Evelyn Moore",
    role: "The Secretary",
    age: 29,
    initial: "E",
    description: "Adrian's secretary. She knew his daily routine and had access to confidential information.",
    questions: [
      {
        q: "Why were you accessing the key cabinet?",
        clue: "key",
        a: "I needed the spare keys for the evening arrangements. I didn't take the study key."
      },
      {
        q: "Who was in the photograph?",
        clue: "photo",
        a: "I recognise the photograph, but I cannot tell you who that person is. Adrian trusted me with certain matters."
      },
      {
        q: "Were you going to be fired?",
        a: "Adrian had mentioned making changes to his staff. I was worried about my position, but I had no reason to kill him."
      }
    ]
  },
  {
    id: "thomas",
    name: "Thomas Reed",
    role: "The Butler",
    age: 58,
    initial: "T",
    description: "The family butler for twenty years. Knows the mansion better than anyone.",
    questions: [
      {
        q: "Why were your footprints near the study?",
        clue: "footprints",
        a: "I was checking the conservatory windows. The rain had made everything muddy."
      },
      {
        q: "What was Adrian's medical condition?",
        clue: "medicine",
        a: "He occasionally took medication. I was instructed never to discuss his personal health."
      },
      {
        q: "Did you hear anyone arguing?",
        a: "I heard two men arguing. I recognised Adrian's voice, but the other person was speaking quietly."
      }
    ]
  }
];

let collected = new Set();
let questioned = new Set();
let selectedAccusation = null;
let finished = false;

const notebookEntries = [];

const sceneClues = document.getElementById("sceneClues");
const evidenceGrid = document.getElementById("evidenceGrid");
const suspectGrid = document.getElementById("suspectGrid");
const notebook = document.getElementById("notebookEntries");

function addNote(message) {
  notebookEntries.unshift(message);
  renderNotebook();
}

function renderNotebook() {
  notebook.innerHTML = notebookEntries.length
    ? notebookEntries.map((entry, index) => `
      <div class="notebook-entry">
        <span>FIELD NOTE ${String(notebookEntries.length - index).padStart(2, "0")}</span>
        ${entry}
      </div>
    `).join("")
    : '<p class="empty">No discoveries yet. Investigate the mansion.</p>';
}

function discoverClue(id) {
  const clue = clues[id];

  if (!clue) return;

  if (collected.has(id)) {
    alert("This evidence is already in your archive.");
    return;
  }

  collected.add(id);

  addNote(`
    Collected <strong>${clue.title}</strong>.
    Possible connection: ${clue.suspect}.
  `);

  renderScene();
  renderEvidence();
  updateAccusation();

  alert(
    "EVIDENCE DISCOVERED\n\n" +
    clue.title + "\n\n" +
    clue.detail + "\n\n" +
    "Possible connection: " + clue.suspect
  );
}

function renderScene() {
  sceneClues.innerHTML = Object.entries(clues).map(([id, clue]) => `
    <div class="clue-card">
      <h3>${clue.title}</h3>
      <p>${collected.has(id)
        ? clue.description
        : "Unexamined. Investigate this object to reveal its details."}</p>
      <button class="small-btn"
        onclick="discoverClue('${id}')"
        ${collected.has(id) ? "disabled" : ""}>
        ${collected.has(id) ? "✓ COLLECTED" : "EXAMINE OBJECT"}
      </button>
    </div>
  `).join("");

  document.querySelectorAll(".hotspot").forEach(button => {
    const found = collected.has(button.dataset.clue);
    button.disabled = found;
    button.style.opacity = found ? ".35" : "1";
  });
}

function renderEvidence() {
  evidenceGrid.innerHTML = Object.entries(clues).map(([id, clue], index) => `
    <div class="evidence-card">
      <span class="evidence-number">
        EVIDENCE #${String(index + 1).padStart(2, "0")}
      </span>
      <h3>${clue.title}</h3>
      <p>${collected.has(id)
        ? clue.detail
        : "Evidence not yet examined."}</p>
      <div class="collected">
        ${collected.has(id) ? "✓ SECURED" : "○ UNDISCOVERED"}
      </div>
    </div>
  `).join("");

  document.getElementById("evidenceCount").textContent =
    `${collected.size} / 8 COLLECTED`;
}

function renderSuspects() {
  suspectGrid.innerHTML = suspects.map(suspect => `
    <div class="suspect-card">
      <div class="suspect-avatar">${suspect.initial}</div>
      <h3>${suspect.name}</h3>
      <p>${suspect.role} · ${suspect.age} YEARS</p>
      <button class="small-btn" onclick="interrogate('${suspect.id}')">
        INTERROGATE
      </button>
      ${questioned.has(suspect.id)
        ? '<p class="collected">✓ INTERVIEWED</p>'
        : ""}
    </div>
  `).join("");
}

function interrogate(id) {
  const suspect = suspects.find(s => s.id === id);
  if (!suspect) return;

  if (!questioned.has(id)) {
    questioned.add(id);
    addNote(`Interview started with <strong>${suspect.name}</strong>.`);
  }

  renderSuspects();

  document.getElementById("interviewContent").innerHTML = `
    <h3>${suspect.name}</h3>
    <p class="muted">${suspect.description}</p>
    <p class="muted">Choose your questions carefully, detective.</p>

    ${suspect.questions.map((item, index) => `
      <button class="interview-question"
        onclick="askQuestion('${id}', ${index})">
        ${index + 1}. ${item.q}
      </button>
    `).join("")}

    <div id="answerBox"></div>
  `;

  document.getElementById("interrogation").scrollIntoView({
    behavior: "smooth",
    block: "nearest"
  });
}

function askQuestion(id, index) {
  const suspect = suspects.find(s => s.id === id);
  const item = suspect.questions[index];

  let answer;

  if (item.clue && collected.has(item.clue)) {
    answer = item.a;
  } else if (item.clue) {
    answer = "I don't see why that is relevant. You will need to find some actual evidence before asking me about that.";
  } else {
    answer = item.a;
  }

  document.getElementById("answerBox").innerHTML = `
    <div class="answer">
      <strong>${suspect.name}:</strong><br>
      "${answer}"
    </div>
  `;

  addNote(`Interview — <strong>${suspect.name}</strong>: ${answer}`);
}

function renderAccusations() {
  document.getElementById("accusationOptions").innerHTML =
    suspects.map(suspect => `
      <button class="accuse-choice
        ${selectedAccusation === suspect.id ? "selected" : ""}"
        onclick="selectAccusation('${suspect.id}')"
        ${finished ? "disabled" : ""}>
        ♟ ${suspect.name}
      </button>
    `).join("");
}

function selectAccusation(id) {
  if (finished) return;

  selectedAccusation = id;
  renderAccusations();
}

function updateAccusation() {
  document.getElementById("accuseHint").textContent =
    collected.size < 5
      ? `Collect at least 5 of 8 clues before accusing someone. You have ${collected.size}.`
      : "You have enough evidence. But do you have the right suspect?";
}

document.getElementById("accuseButton").addEventListener("click", () => {
  if (finished) return;

  if (collected.size < 5) {
    alert("You need at least 5 pieces of evidence to make an accusation.");
    return;
  }

  if (!selectedAccusation) {
    alert("Choose a suspect first.");
    return;
  }

  finished = true;

  const result = document.getElementById("result");

  if (selectedAccusation === "victor") {
    result.className = "result";

    result.innerHTML = `
      <h2>CASE SOLVED</h2>
      <h3>VICTOR HALE — THE MURDERER</h3>

      <p>You saw through the lies, detective.</p>

      <p>Adrian discovered that Victor had been secretly
      diverting company funds. He planned to expose him
      during the upcoming board meeting.</p>

      <p>Victor confronted Adrian that night. Their argument
      escalated, and Victor killed him. He then attempted to
      manipulate the crime scene and create confusion.</p>

      <p>The other suspects were hiding their own secrets:
      Clara's failing marriage, Evelyn's stolen documents,
      and Thomas's secret use of the service passage.</p>

      <p>None of those secrets made them the murderer.</p>

      <h3>DETECTIVE RATING</h3>
      ${collected.size === 8 ? "★★★★★ PERFECT INVESTIGATION" : "★★★★☆ CASE SOLVED"}
    `;

    addNote("CASE CLOSED. Victor Hale was correctly identified.");
  } else {
    const accused = suspects.find(s => s.id === selectedAccusation);

    result.className = "result wrong";

    result.innerHTML = `
      <h2>THE WRONG PERSON</h2>

      <p>You accused <strong>${accused.name}</strong>.</p>

      <p>Unfortunately, the evidence does not establish
      that they committed the murder.</p>

      <p>Every suspect had a secret, but having something
      to hide is not the same as being a murderer.</p>

      <p>The actual killer was Victor Hale, whose financial
      fraud Adrian had discovered.</p>

      <h3>INVESTIGATION INCOMPLETE</h3>
      You found ${collected.size} of 8 pieces of evidence.
    `;
  }

  document.getElementById("accuseButton").disabled = true;
  renderAccusations();
});

document.querySelectorAll(".tab").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(tab =>
      tab.classList.remove("active")
    );

    document.querySelectorAll(".game-section").forEach(section =>
      section.classList.remove("active")
    );

    button.classList.add("active");

    document.getElementById(button.dataset.tab)
      .classList.add("active");
  });
});

document.querySelectorAll(".hotspot").forEach(button => {
  button.addEventListener("click", () => {
    discoverClue(button.dataset.clue);
  });
});

renderScene();
renderEvidence();
renderSuspects();
renderAccusations();
renderNotebook();
updateAccusation();
