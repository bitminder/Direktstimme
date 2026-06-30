const topics = {
  leerstand: {
    category: "Wohnen",
    title: "Soll Österreich eine bundesweite Leerstandsabgabe für ungenutzte Wohnungen einführen?",
    summary: "Eine mögliche Maßnahme, um länger leerstehende Wohnungen zu mobilisieren und den Wohnungsmarkt zu entlasten.",
    baseVotes: { ja: 620, nein: 280, enthaltung: 45, unentschlossen: 55 },
    pro: [
      "Kann Eigentümer motivieren, leerstehenden Wohnraum wieder zu vermieten.",
      "Könnte in Städten mit Wohnraummangel zusätzlichen Druck aus dem Markt nehmen.",
      "Kann Gemeinden Einnahmen für Wohnbau oder Infrastruktur bringen."
    ],
    con: [
      "Erfassung und Kontrolle von Leerstand können bürokratisch und fehleranfällig sein.",
      "Nicht jeder Leerstand ist spekulativ, zum Beispiel bei Sanierung oder Erbschaft.",
      "Kosten könnten indirekt auf Mieterinnen und Mieter überwälzt werden."
    ]
  },
  verkehr: {
    category: "Verkehr",
    title: "Soll der öffentliche Verkehr in Städten stärker ausgebaut werden als neue Straßen?",
    summary: "Eine Priorisierungsfrage: Mehr Investitionen in Öffis und aktive Mobilität statt zusätzlicher Straßenkapazität.",
    baseVotes: { ja: 540, nein: 310, enthaltung: 70, unentschlossen: 80 },
    pro: [
      "Mehr Öffis können Stau, Lärm und Emissionen reduzieren.",
      "Städte gewinnen Platz für Menschen statt für Autoverkehr.",
      "Gute Öffis entlasten Haushalte, die sich kein Auto leisten wollen oder können."
    ],
    con: [
      "Viele Menschen sind beruflich oder familiär weiterhin auf das Auto angewiesen.",
      "Straßeninfrastruktur bleibt für Lieferverkehr, Einsatzkräfte und Pendler wichtig.",
      "Öffi-Ausbau ist teuer und wirkt oft erst langfristig."
    ]
  },
  bildung: {
    category: "Bildung",
    title: "Soll politische Bildung ab der Unterstufe verpflichtend ausgebaut werden?",
    summary: "Mehr Demokratieverständnis, Medienkompetenz und Debattenkultur als fixer Bestandteil der Schule.",
    baseVotes: { ja: 710, nein: 150, enthaltung: 60, unentschlossen: 80 },
    pro: [
      "Stärkt demokratisches Verständnis und kritisches Denken frühzeitig.",
      "Hilft jungen Menschen, Desinformation und politische Manipulation besser zu erkennen.",
      "Kann Debattenkultur und gesellschaftlichen Zusammenhalt fördern."
    ],
    con: [
      "Politische Bildung muss absolut neutral gestaltet werden, sonst droht Indoktrination.",
      "Lehrpläne sind bereits stark belastet.",
      "Die Qualität hängt stark von Ausbildung und Haltung der Lehrkräfte ab."
    ]
  }
};

function getTopicId() {
  const params = new URLSearchParams(window.location.search);
  return params.get("id") || "leerstand";
}

function getLocalVote(topicId) {
  return localStorage.getItem("direktstimme_vote_" + topicId);
}

function setLocalVote(topicId, value) {
  localStorage.setItem("direktstimme_vote_" + topicId, value);
}

function computeVotes(topicId, topic) {
  const votes = { ...topic.baseVotes };
  const localVote = getLocalVote(topicId);
  if (localVote && votes[localVote] !== undefined) {
    votes[localVote] += 1;
  }
  return votes;
}

function pct(value, total) {
  return total === 0 ? 0 : Math.round((value / total) * 100);
}

function renderResults(topicId, topic) {
  const votes = computeVotes(topicId, topic);
  const total = Object.values(votes).reduce((sum, value) => sum + value, 0);
  const keys = ["ja", "nein", "enthaltung", "unentschlossen"];

  keys.forEach((key) => {
    const percentage = pct(votes[key], total);
    document.getElementById(key + "Pct").textContent = percentage + "%";
    document.getElementById(key + "Bar").value = percentage;
  });

  document.getElementById("totalVotes").textContent = total.toLocaleString("de-AT");

  const localVote = getLocalVote(topicId);
  document.querySelectorAll("[data-vote]").forEach((button) => {
    button.classList.toggle("active", button.dataset.vote === localVote);
  });
}

function renderTopic() {
  const topicId = getTopicId();
  const topic = topics[topicId] || topics.leerstand;

  document.title = topic.category + " – Direktstimme";
  document.getElementById("topicCategory").textContent = topic.category;
  document.getElementById("topicTitle").textContent = topic.title;
  document.getElementById("topicSummary").textContent = topic.summary;

  const proList = document.getElementById("proList");
  const conList = document.getElementById("conList");
  proList.innerHTML = "";
  conList.innerHTML = "";

  topic.pro.forEach((argument) => {
    const li = document.createElement("li");
    li.textContent = argument;
    proList.appendChild(li);
  });

  topic.con.forEach((argument) => {
    const li = document.createElement("li");
    li.textContent = argument;
    conList.appendChild(li);
  });

  document.querySelectorAll("[data-vote]").forEach((button) => {
    button.addEventListener("click", () => {
      setLocalVote(topicId, button.dataset.vote);
      document.getElementById("voteMessage").textContent = "Danke, deine Stimme wurde lokal gespeichert.";
      renderResults(topicId, topic);
    });
  });

  const currentVote = getLocalVote(topicId);
  if (currentVote) {
    document.getElementById("voteMessage").textContent = "Du hast in diesem Browser bereits abgestimmt.";
  }

  renderResults(topicId, topic);
}

renderTopic();
