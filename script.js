const questions = [
    { q: "Хто з’яўляецца аўтарам апавядання «На Каляды к сыну»?", options: ["Якуб Колас", "Змітрок Бядуля", "Янка Купала", "Кузьма Чорны"], correct: 1 },
    { q: "Як звалі маці, якая накіравалася ў горад да сына?", options: ["Ганна", "Марыля", "Тэкля", "Алена"], correct: 2 },
    { q: "Якая трагедыя здарылася з бацькам (Лаўрынам) у дарозе?", options: ["Ён заблукаў", "Ён памёр ад холаду", "Яго абрабавалі", "Ён вярнуўся"], correct: 1 },
    { q: "Як доўга Тэкля не бачыла свайго сына?", options: ["3 гады", "7 гадоў", "10 гадоў", "12 гадоў"], correct: 3 },
    { q: "Што адчувала маці, калі набліжалася да кватэры сына?", options: ["Гонар і хваляванне", "Абыякавасць", "Злосць", "Страх"], correct: 0 },
    { q: "Што Тэкля прынесла сыну ў якасці пачастунку?", options: ["Каўбасы і сала", "Толькі хлеб", "Грошы", "Садавіну"], correct: 0 },
    { q: "Як сын адрэагаваў на з’яўленне маці перад гасцямі?", options: ["Абрадаваўся", "Папрасіў прабачэння", "Пасаромеўся яе", "Не пазнаў яе"], correct: 2 },
    { q: "Кім сын прадставіў маці сваім багатым знаёмым?", options: ["Нянькай", "Былой суседкай", "Служанкай", "Сваячкай"], correct: 1 },
    { q: "Чаму маці вырашылы сысці ад сына ў тую ж ноч?", options: ["Спяшалася", "Адчула сябе лішняй", "Ёй не далі месца", "Забылася рэчы"], correct: 1 },
    { q: "Якая галоўная думка твора?", options: ["Зіма — цяжкая пара", "Духоўнае падзенне сына", "Карысць навукі", "Жыццё ў горадзе"], correct: 1 }
];

let currentQ = 0;
let score = 0;
let userAnswers = [];

function startQuiz() {
    document.getElementById('setup').classList.add('hidden');
    document.getElementById('game').classList.remove('hidden');
    showQuestion();
}

function showQuestion() {
    const q = questions[currentQ];
    document.getElementById('question-text').innerText = q.q; // Тэкст пытання павінен з'явіцца тут
    q.options.forEach((opt, i) => {
        document.getElementById(`btn${i}`).innerText = opt;
    });
}

function checkAnswer(idx) {
    userAnswers.push(idx);
    if (idx === questions[currentQ].correct) score++;
    currentQ++;
    if (currentQ < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById('game').classList.add('hidden');
    document.getElementById('result').classList.remove('hidden');
    document.getElementById('score-text').innerText = score + " / 10";

    const list = document.getElementById('answers-list');
    list.innerHTML = "";

    questions.forEach((q, i) => {
        const isCorrect = userAnswers[i] === q.correct;
        const statusClass = isCorrect ? "status-ok" : "status-err";
        
        let answerHtml = isCorrect 
            ? `Адказ: <span class="correct">${q.options[userAnswers[i]]} ✅</span>`
            : `Ваш адказ: <span class="wrong">${q.options[userAnswers[i]]}</span> | Правільна: <span class="correct">${q.options[q.correct]}</span>`;

        list.innerHTML += `
            <div class="answer-item ${statusClass}">
                <strong>${i + 1}. ${q.q}</strong><br>
                ${answerHtml}
            </div>`;
    });
}
