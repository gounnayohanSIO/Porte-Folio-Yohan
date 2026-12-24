const KEY = "quiz_surprise_v5";

const Q = [
  {
    t: "Condamnation définitive (Cour de cassation, septembre 2025) à 4 000 € d'amende pour injure publique à caractère raciste après la phrase : « Mademoiselle, c'est votre prénom qui est une insulte à la France ».",
    opts: ["Éric Zemmour (Reconquête!)", "Nicolas Dupont-Aignan (DLF)", "Bruno Retailleau (LR)"],
    a: ["Éric Zemmour (Reconquête!)"],
    explain: "Éric Zemmour (Reconquête!) a vu sa condamnation à 4 000 € d'amende confirmée définitivement par la Cour de cassation le 2 septembre 2025."
  },
  {
    t: "Condamnation définitive (16 décembre 2025) pour diffamation publique envers l'association la Cimade.",
    opts: ["Marion Maréchal (Reconquête!)", "Marine Le Pen (RN)", "Valérie Pécresse (LR)"],
    a: ["Marine Le Pen (RN)"],
    explain: "Marine Le Pen (RN) a été condamnée définitivement pour diffamation publique envers la Cimade (propos tenus en janvier 2022)."
  },
  {
    t: "Condamnation définitive (Cour de cassation, 17 mars 2015) à 3 000 € d'amende pour provocation à la haine en raison de commentaires publiés sur sa page Facebook.",
    opts: ["Julien Sanchez (RN)", "Jordan Bardella (RN)", "David Lisnard (LR)"],
    a: ["Julien Sanchez (RN)"],
    explain: "Julien Sanchez (RN) a été condamné définitivement à 3 000 € d'amende pour provocation à la haine (décision validée ensuite par la CEDH en 2023)."
  },
  {
    t: "Condamnation définitive (30 mai 2015) pour diffamation envers Philippe Kaltenbach.",
    opts: ["Xavier Bertrand (LR)", "Laurent Wauquiez (LR)", "Éric Ciotti (UDR)"],
    a: ["Laurent Wauquiez (LR)"],
    explain: "Laurent Wauquiez (LR) a été condamné pour diffamation envers Philippe Kaltenbach en mai 2015."
  },
  {
    t: "Condamnation définitive (20 octobre 2015) pour injures publiques envers Jean-Paul Fournier.",
    opts: ["Yoann Gillet (RN)", "Sébastien Chenu (RN)", "Philippe Juvin (LR)"],
    a: ["Yoann Gillet (RN)"],
    explain: "Yoann Gillet (RN) a été condamné en octobre 2015 pour injures publiques envers Jean-Paul Fournier."
  },
  {
    t: "Condamnation définitive (15 décembre 2011) à 2 ans de prison avec sursis pour détournement de fonds publics dans l'affaire des emplois fictifs de la Ville de Paris.",
    opts: ["Alain Juppé (UMP)", "Jacques Chirac (UMP)", "Jean-Pierre Raffarin (UMP)"],
    a: ["Jacques Chirac (UMP)"],
    explain: "Jacques Chirac (UMP) a été condamné à 2 ans de prison avec sursis le 15 décembre 2011."
  },
  {
    t: "Condamnation (7 décembre 2022) à 10 mois de prison avec sursis, 60 000 € d'amende et 2 ans d'inéligibilité.",
    opts: ["Jean-Christophe Lagarde (UDI)", "Hervé Morin (LC)", "Laurent Hénart (PRV)"],
    a: ["Jean-Christophe Lagarde (UDI)"],
    explain: "Jean-Christophe Lagarde (UDI) a été condamné en décembre 2022 à 10 mois de prison avec sursis, 60 000 € d'amende et 2 ans d'inéligibilité."
  },
  {
    t: "Condamnation (1er avril 2026) à 10 mois de prison avec sursis, 100 000 € d'amende et 2 ans d'inéligibilité pour fraude fiscale et déclaration de patrimoine minorée.",
    opts: ["Rachida Dati (LR)", "Caroline Cayeux (DVD)", "Géraldine Bannier (MoDem)"],
    a: ["Caroline Cayeux (DVD)"],
    explain: "Caroline Cayeux (DVD, ancienne ministre) a été condamnée le 1er avril 2026 pour fraude fiscale et déclaration de patrimoine minorée."
  },
  {
    t: "Condamnation (2 septembre 2025, décision susceptible de recours) pour diffamation et outrage envers Belkhir Belhaddad.",
    opts: ["Laurent Jacobelli (RN)", "Jean-Philippe Tanguy (RN)", "Antoine Léaument (Horizons)"],
    a: ["Laurent Jacobelli (RN)"],
    explain: "Laurent Jacobelli (RN) a été condamné le 2 septembre 2025 pour diffamation et outrage envers Belkhir Belhaddad."
  },
  {
    t: "Condamnation (14 octobre 2024) à 8 000 € d'amende dont 4 000 € avec sursis et confiscation des cadeaux saisis.",
    opts: ["Agnès Firmin Le Bodo (HOR)", "Aurore Bergé (RE)", "Édouard Philippe (HOR)"],
    a: ["Agnès Firmin Le Bodo (HOR)"],
    explain: "Agnès Firmin Le Bodo (Horizons) a été condamnée le 14 octobre 2024 dans l'affaire des cadeaux non déclarés."
  },
  {
    t: "Réveillez-vous !",
    opts: ["Marine Le Pen (RN)", "Adolf Hitler (NSDAP)"],
    a: ["Marine Le Pen (RN)", "Adolf Hitler (NSDAP)"],
    dualExplain: {
      "Marine Le Pen (RN)": "Bonne réponse ! Mais l'autre l'a aussi dit à sa façon : le slogan « Réveillez-vous ! » a été utilisé par Marine Le Pen à Fréjus en septembre 2020, et rapproché par des observateurs du slogan nazi « Deutschland erwache ! » d'Adolf Hitler.",
      "Adolf Hitler (NSDAP)": "Bonne réponse ! Mais l'autre l'a aussi dit à sa façon : l'expression a été rapprochée du slogan nazi « Deutschland erwache ! » d'Adolf Hitler, tandis que Marine Le Pen a utilisé « Réveillez-vous ! » à Fréjus en septembre 2020."
    }
  }
];

let state = (() => {
  try { return JSON.parse(localStorage.getItem(KEY)) || { i: 0, score: 0, done: false }; }
  catch { return { i: 0, score: 0, done: false }; }
})();

const save = () => localStorage.setItem(KEY, JSON.stringify(state));

function render() {
  const app = document.getElementById("app");
  const hud = document.getElementById("hud");
  hud.textContent = state.done
    ? `Terminé • ${state.score}/${Q.length}`
    : `Question ${Math.min(state.i + 1, Q.length)}/${Q.length} • Score ${state.score}`;

  if (state.i === 0 && !state.done && !sessionStorage.getItem("started")) {
    app.innerHTML = `
      <h1>Qui a été condamné ?</h1>
      <p>${Q.length} questions pour tester tes connaissances sur des affaires judiciaires et un slogan célèbre. Réponds à tout pour découvrir la suite.</p>
      <div class="row">
        <button class="primary" onclick="sessionStorage.setItem('started','1');render()">Commencer</button>
      </div>
    `;
    return;
  }

  if (!state.done) {
    const q = Q[state.i];
    app.innerHTML = `
      <h1>Question ${state.i + 1} / ${Q.length}</h1>
      <div class="quote">${q.t}</div>
      <div class="choices">
        ${q.opts.map(x => `<button class="choice" data-a="${x}">${x}</button>`).join("")}
      </div>
      <div id="fb"></div>
      <div class="row" id="nextRow" style="display:none">
        <button class="okbtn" id="nextBtn">${state.i < Q.length - 1 ? "Question suivante →" : "Découvrir la surprise"}</button>
      </div>
    `;
    app.querySelectorAll(".choice").forEach(btn => btn.onclick = () => {
      app.querySelectorAll(".choice").forEach(b => b.disabled = true);
      const picked = btn.dataset.a;
      const ok = q.a.includes(picked);
      if (ok) state.score++;

      let text = "";
      if (q.dualExplain && q.dualExplain[picked]) {
        text = q.dualExplain[picked];
      } else {
        text = ok
          ? `Bonne réponse ! ${q.explain || ""}`
          : `Raté — c'était ${q.a[0]}. ${q.explain || ""}`;
      }

      document.getElementById("fb").innerHTML = `<div class="msg ${ok ? "ok" : "err"}">${text}</div>`;
      document.getElementById("nextRow").style.display = "flex";
    });
    document.getElementById("nextBtn").onclick = () => {
      if (state.i < Q.length - 1) { state.i++; } else { state.done = true; }
      save(); render();
    };
  } else {
    app.innerHTML = `
      <h1>Score final : ${state.score} / ${Q.length}</h1>
      <p>Bien joué, voici la surprise de fin de quiz :</p>
      <div class="gift">
        <div style="color:var(--gold);font-weight:800;font-size:.85rem">SURPRISE DÉBLOQUÉE</div>
        <h2 style="margin:6px 0">Redouane Bougheraba</h2>
        <div class="grid">
          <div><strong>Lieu</strong><br>Dôme de Paris</div>
          <div><strong>Date</strong><br>5 février</div>
          <div><strong>Heure</strong><br>20h00</div>
          <div><strong>Cadeau</strong><br>Places pour le spectacle</div>
        </div>
      </div>
      <div class="row noprint">
        <button class="primary" onclick="window.print()">Imprimer / PDF</button>
        <button class="ghost" onclick="localStorage.removeItem('${KEY}');sessionStorage.removeItem('started');state={i:0,score:0,done:false};render()">Rejouer</button>
      </div>
    `;
  }
}

render();