const questions = [
    {
        question: "1. Quelle est la meilleure façon de préparer une primaire chez les militants ?",
        choices: [
            "Organiser un débat de 4 heures sur la nuance du rose saumon",
            "Demander un vote à main levée sans micro"
        ],
        correct: 0
    },
    {
        question: "2. Comment réagir si deux courants disent exactement la même chose ?",
        choices: [
            "Fusionner les motions en 30 secondes",
            "Créer une sous-commission pour prouver qu'on n'est pas d'accord"
        ],
        correct: 1
    },
    {
        question: "3. Quel est l'accessoire indispensable d'un tract de campagne réussi ?",
        choices: [
            "Un organigramme à 14 flèches et un glossaire",
            "Un slogan en deux mots sans aucun adjectif"
        ],
        correct: 0
    },
    {
        question: "4. À quoi sert un sondage interne à 23h58 ?",
        choices: [
            "À commander des pizzas pour le QG",
            "À changer de ligne stratégique avant le petit-déjeuner"
        ],
        correct: 1
    },
    {
        question: "5. Quelle phrase résume le mieux un communiqué de synthèse ?",
        choices: [
            "« Nous assumons pleinement ce qui n'a pas encore été décidé, j'ai plus parler que Mélanchon »",
            "« Voici le chiffre exact, point final. »"
        ],
        correct: 0
    },
    {
        question: "6. Comment gérer un micro qui grésille pendant un congrès ?",
        choices: [
            "Passer la parole au camarade du fond qui a un PowerPoint",
            "j'ai fait des etudes de phylosophie donc l'aisser moi parler"
        ],
        correct: 1
    },
    {
        question: "7. Quel est le risque principal d'une réunion de section le mardi soir ?",
        choices: [
            "Finir à l'heure avec un ordre du jour bouclé",
            "Voter une motion sur la géopolitique martienne à 22h45"
        ],
        correct: 1
    },
    {
        question: "8. Quelle est la tenue idéale pour paraître « rassembleur » ?",
        choices: [
            "Une veste sobre et un sourire calibré pour le 20 heures",
            "Un déguisement de bulletin de vote"
        ],
        correct: 0
    },
    {
        question: "9. Que faire quand un journaliste demande « Et concrètement ? »",
        choices: [
            "Répondre par une métaphore maritime sur la boussole",
            "Donner un calendrier chiffré sur 12 mois"
        ],
        correct: 0
    },
    {
        question: "10. Quel est le moment le plus émouvant d'une primaire ?",
        choices: [
            "Le dépouillement à 2h du matin avec 3 % d'écart",
            "La remise immédiate des clés du local sans discussion"
        ],
        correct: 0
    }
];

let currentQuestionIndex = 0;
let isTransitioning = false;
let isMuted = false;
let audioCtx = null;

const gameCard = document.getElementById('game-card');
const quizContainer = document.getElementById('quiz-container');
const resultContainer = document.getElementById('result-container');
const questionCounter = document.getElementById('question-counter');
const questionText = document.getElementById('question-text');
const alarmBanner = document.getElementById('alarm-banner');
const soundToggle = document.getElementById('sound-toggle');
const btn0 = document.getElementById('btn-0');
const btn1 = document.getElementById('btn-1');
const restartBtn = document.getElementById('restart-btn');
const buttons = [btn0, btn1];

function playAlarmSound() {
    if (isMuted) return;

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    if (!audioCtx) {
        audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }

    const now = audioCtx.currentTime;
    const notes = [520, 340, 520, 340];

    notes.forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, now + i * 0.12);

        gain.gain.setValueAtTime(0.001, now + i * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.14, now + i * 0.12 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.12 + 0.11);

        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + i * 0.12);
        osc.stop(now + i * 0.12 + 0.12);
    });
}

function clearAlarmVisuals() {
    alarmBanner.classList.add('hidden');
    gameCard.classList.remove('alarm-active');
}

function loadQuestion() {
    isTransitioning = false;
    clearAlarmVisuals();

    const currentQuestion = questions[currentQuestionIndex];
    questionCounter.textContent = `Question ${currentQuestionIndex + 1} sur ${questions.length}`;
    questionText.textContent = currentQuestion.question;

    buttons.forEach((btn, index) => {
        btn.textContent = currentQuestion.choices[index];
        btn.classList.remove('wrong', 'correct');
        btn.disabled = false;
    });
}

function handleChoice(selectedIndex) {
    if (isTransitioning) return;

    const currentQuestion = questions[currentQuestionIndex];
    const selectedBtn = buttons[selectedIndex];

    if (selectedIndex === currentQuestion.correct) {
        isTransitioning = true;
        clearAlarmVisuals();
        selectedBtn.classList.add('correct');
        buttons.forEach(btn => { btn.disabled = true; });

        setTimeout(() => {
            currentQuestionIndex++;
            if (currentQuestionIndex < questions.length) {
                loadQuestion();
            } else {
                showResult();
            }
        }, 700);
    } else {
        selectedBtn.classList.add('wrong');
        selectedBtn.disabled = true;

        alarmBanner.classList.remove('hidden');
        gameCard.classList.remove('alarm-active');
        void gameCard.offsetWidth; // relance l'animation de secousse
        gameCard.classList.add('alarm-active');
        playAlarmSound();
    }
}

function showResult() {
    clearAlarmVisuals();
    quizContainer.classList.add('hidden');
    resultContainer.classList.remove('hidden');
}

function restartGame() {
    currentQuestionIndex = 0;
    resultContainer.classList.add('hidden');
    quizContainer.classList.remove('hidden');
    loadQuestion();
}

soundToggle.addEventListener('click', () => {
    isMuted = !isMuted;
    soundToggle.textContent = isMuted ? 'Son : OFF' : 'Son : ON';
    soundToggle.setAttribute('aria-pressed', String(isMuted));
    soundToggle.classList.toggle('muted', isMuted);
});

btn0.addEventListener('click', () => handleChoice(0));
btn1.addEventListener('click', () => handleChoice(1));
restartBtn.addEventListener('click', restartGame);

loadQuestion();