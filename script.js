
// НАСТРОЙКА ЗВЁЗДНОГО НЕБА

const starsContainer = document.getElementById("stars");

// СОЗДАЁМ МЕРЦАЮЩИЕ ЗВЁЗДЫ

function createStars() {
    const starCount = 85;

    for (let i = 0; i < starCount; i++) {
        const star = document.createElement("div");

        star.classList.add("star");

        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";

        star.style.animationDelay = Math.random() * 4 + "s";
        star.style.animationDuration =
            (2 + Math.random() * 3) + "s";

        const size = 1 + Math.random() * 2;

        star.style.width = size + "px";
        star.style.height = size + "px";

        starsContainer.appendChild(star);
    }
}

// СОЗДАЁМ ПАДАЮЩУЮ ЗВЕЗДУ

function createShootingStar() {
    const star = document.createElement("div");

    star.classList.add("shooting-star");

    star.style.left = (Math.random() * 100) + "%";
    star.style.top = (Math.random() * 45) + "%";

    starsContainer.appendChild(star);

    // УДАЛЯЕМ ЗВЕЗДУ ПОСЛЕ ПОЛЁТА

    setTimeout(() => {
        star.remove();
    }, 1300);
}

// СЛУЧАЙНЫЕ ИНТЕРВАЛЫ МЕЖДУ МЕТЕОРАМИ

function scheduleShootingStar() {
    const delay = 2500 + Math.random() * 3000;

    setTimeout(() => {
        createShootingStar();
        scheduleShootingStar();
    }, delay);
}

// ЗАПУСК

createStars();

setTimeout(() => {
    createShootingStar();
    scheduleShootingStar();
}, 2000);

/* ЗАПУСК ОПЕРАЦИИ */

const startButton = document.getElementById("startButton");
const welcomeScreen = document.getElementById("welcome");
const chapterScreen = document.getElementById("chapter");

startButton.addEventListener("click", () => {
    welcomeScreen.classList.add("hidden");
    chapterScreen.classList.remove("hidden");
});

/* ПРОВЕРКА ПЕРВОГО ОТВЕТА */

const answerInput = document.getElementById("answerInput");
const answerButton = document.getElementById("answerButton");
const feedback = document.getElementById("feedback");

function normalizeAnswer(answer) {
    return answer
        .toLowerCase()
        .replace(/ё/g, "е")
        .replace(/[^a-zа-я0-9]/g, "");
}

const correctAnswers = [
    "daysgone",
    "дейсгон",
    "дейзгон",
    "дейсган",
    "дейзган"
];
function checkAnswer() {
    const userAnswer = normalizeAnswer(answerInput.value);

    if (correctAnswers.includes(userAnswer)) {

        chapterScreen.classList.add("hidden");

        const successScreen = document.getElementById("successScreen");
        const successReveal = document.getElementById("successReveal");

        successScreen.classList.remove("hidden");
        successReveal.classList.remove("hidden");

    } else {

        feedback.textContent =
            "Хмм... Кажется, секретный агент немного забыл детали. Попробуй ещё раз. ♥";

        feedback.style.color = "#f0a0c9";

    }
}

answerButton.addEventListener("click", checkAnswer);

answerInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        checkAnswer();
    }
});
/* ПЕРЕХОД КО ВТОРОЙ ГЛАВЕ */

const nextChapterButton = document.getElementById("nextChapterButton");
const chapter2Screen = document.getElementById("chapter2");

nextChapterButton.addEventListener("click", () => {
    document.getElementById("successScreen").classList.add("hidden");
    chapter2Screen.classList.remove("hidden");
});


/* ПРОВЕРКА ОТВЕТА ВО ВТОРОЙ ГЛАВЕ */

const answerInput2 = document.getElementById("answerInput2");
const answerButton2 = document.getElementById("answerButton2");
const feedback2 = document.getElementById("feedback2");

function checkAnswer2() {
    const userAnswer = normalizeAnswer(answerInput2.value);

    const correctAnswers2 = [
        "москва",
        "москве",
        "вмоскве"
    ];

   
if (correctAnswers2.includes(userAnswer)) {
    chapter2Screen.classList.add("hidden");

    feedback2.textContent =
        "Верно! Именно там закончились два дня дороги и началась наша история. ♥";

    feedback2.style.color = "#f5b5e8";

    answerInput2.disabled = true;
    answerButton2.disabled = true;
    answerButton2.textContent = "Ответ принят ✓";

    // ПОКАЗЫВАЕМ ВТОРОЕ ДОСЬЕ

    const successReveal2 = document.getElementById("successReveal2");

    successReveal2.classList.remove("hidden");


    } else {

        feedback2.textContent =
            "Кажется, агент немного запутался в географии. Попробуй ещё раз. ♥";

        feedback2.style.color = "#f0a0c9";

    }
}

answerButton2.addEventListener("click", checkAnswer2);

answerInput2.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        checkAnswer2();
    }
});

/* ПЕРЕХОД К ТРЕТЬЕЙ ГЛАВЕ */

const nextChapterButton2 = document.getElementById("nextChapterButton2");
const chapter3Screen = document.getElementById("chapter3");

nextChapterButton2.addEventListener("click", () => {
    document.getElementById("successReveal2").classList.add("hidden");
    chapter3Screen.classList.remove("hidden");
});

/* ПРОВЕРКА ОТВЕТА В ТРЕТЬЕЙ ГЛАВЕ */

const answerInput3 = document.getElementById("answerInput3");
const answerButton3 = document.getElementById("answerButton3");
const feedback3 = document.getElementById("feedback3");

function checkAnswer3() {
    const userAnswer = normalizeAnswer(answerInput3.value);

    const correctAnswers3 = [
        "турбулентность",
        "турбулентностьбыла",
        "тряска",
        "болтанка"
    ];

    if (correctAnswers3.includes(userAnswer)) {

        chapter3Screen.classList.add("hidden");

        feedback3.textContent =
            "Верно! Этот перелёт мы точно нескоро забудем. ♥";

        feedback3.style.color = "#f5b5e8";

        answerInput3.disabled = true;
        answerButton3.disabled = true;
        answerButton3.textContent = "Ответ принят ✓";

        const successReveal3 = document.getElementById("successReveal3");
        successReveal3.classList.remove("hidden");

    } else {

        feedback3.textContent =
            "Кажется, наше путешествие по воздуху немного забылось. Попробуй ещё раз. ♥";

        feedback3.style.color = "#f0a0c9";

    }
}

answerButton3.addEventListener("click", checkAnswer3);

answerInput3.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        checkAnswer3();
    }
});

/* ПЕРЕХОД К ЧЕТВЁРТОЙ ГЛАВЕ */

const nextChapterButton3 = document.getElementById("nextChapterButton3");
const chapter4Screen = document.getElementById("chapter4");

nextChapterButton3.addEventListener("click", () => {
    document.getElementById("successReveal3").classList.add("hidden");
    chapter4Screen.classList.remove("hidden");
});

/* ПРОВЕРКА ОТВЕТА В ЧЕТВЁРТОЙ ГЛАВЕ */

const answerInput4 = document.getElementById("answerInput4");
const answerButton4 = document.getElementById("answerButton4");
const feedback4 = document.getElementById("feedback4");

function checkAnswer4() {
    const userAnswer = normalizeAnswer(answerInput4.value);

    const correctAnswers4 = [
        "плотва",
        "плотву",
        "плотвы",
        "плотвичка"
    ];

    if (correctAnswers4.includes(userAnswer)) {

        chapter4Screen.classList.add("hidden");

        feedback4.textContent =
            "Верно! Похоже, у нас тут настоящий мастер рыбалки. ♥";

        feedback4.style.color = "#f5b5e8";

        answerInput4.disabled = true;
        answerButton4.disabled = true;
        answerButton4.textContent = "Ответ принят ✓";

        const successReveal4 = document.getElementById("successReveal4");
        successReveal4.classList.remove("hidden");

    } else {

        feedback4.textContent =
            "Неужели забыла свой знаменитый улов? Попробуй ещё раз. ♥";

        feedback4.style.color = "#f0a0c9";

    }
}

answerButton4.addEventListener("click", checkAnswer4);

answerInput4.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        checkAnswer4();
    }
});

/* ПЕРЕХОД К ПЯТОЙ ГЛАВЕ */

const nextChapterButton4 = document.getElementById("nextChapterButton4");
const chapter5Screen = document.getElementById("chapter5");

nextChapterButton4.addEventListener("click", () => {
    document.getElementById("successReveal4").classList.add("hidden");
    chapter5Screen.classList.remove("hidden");
});

/* ПРОВЕРКА ОТВЕТА В ПЯТОЙ ГЛАВЕ */

const answerInput5 = document.getElementById("answerInput5");
const answerButton5 = document.getElementById("answerButton5");
const feedback5 = document.getElementById("feedback5");
const successReveal5 = document.getElementById("successReveal5");

function checkAnswer5() {
    const userAnswer = normalizeAnswer(answerInput5.value);

   const correctAnswers5 = [
    "дебилкаигадина",
    "гадинаидебилка",
    "дебилкагадина",
    "гадинадебилка",
    "дебилка",
    "гадина"
];

    if (correctAnswers5.includes(userAnswer)) {

        chapter5Screen.classList.add("hidden");

        feedback5.textContent =
            "Вот она, настоящая романтика. Другие говорят «любимая», «солнышко», а у нас всё гораздо серьёзнее. ♥";

        feedback5.style.color = "#f5b5e8";

        answerInput5.disabled = true;
        answerButton5.disabled = true;
        answerButton5.textContent = "Ответ принят ✓";

        const successReveal5 = document.getElementById("successReveal5");
        successReveal5.classList.remove("hidden");

    } else {

        feedback5.textContent =
            "Нет, нет. Это точно не наш фирменный язык любви. Подумай ещё.";

        feedback5.style.color = "#f0a0c9";

    }
}

answerButton5.addEventListener("click", checkAnswer5);

answerInput5.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        checkAnswer5();
    }
});
/* ПЕРЕХОД К ШЕСТОЙ ГЛАВЕ */

const nextChapterButton5 = document.getElementById("nextChapterButton5");

nextChapterButton5.addEventListener("click", () => {
    successReveal5.classList.add("hidden");
    chapter6Screen.classList.remove("hidden");
});
/* ПРОВЕРКА ОТВЕТА В ШЕСТОЙ ГЛАВЕ */

const chapter6Screen = document.getElementById("chapter6");
const answerInput6 = document.getElementById("answerInput6");
const answerButton6 = document.getElementById("answerButton6");
const feedback6 = document.getElementById("feedback6");

function checkAnswer6() {
    const userAnswer = normalizeAnswer(answerInput6.value);

    const correctAnswers6 = [
        "бежим",
        "бежимкуок",
        "куокбежим"
    ];

    if (correctAnswers6.includes(userAnswer)) {

        chapter6Screen.classList.add("hidden");

        answerInput6.disabled = true;
        answerButton6.disabled = true;
        answerButton6.textContent = "Ответ принят ✓";

        const successReveal6 = document.getElementById("successReveal6");
        successReveal6.classList.remove("hidden");

    } else {

        feedback6.textContent =
            "Вспомни ту песню, которая возвращала нас друг к другу. ♥";

        feedback6.style.color = "#f0a0c9";
    }
}

answerButton6.addEventListener("click", checkAnswer6);

answerInput6.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        checkAnswer6();
    }
});
/* ПЕРЕХОД К СЕДЬМОЙ ГЛАВЕ */

const successReveal6 = document.getElementById("successReveal6");
const nextChapterButton6 = document.getElementById("nextChapterButton6");

nextChapterButton6.addEventListener("click", () => {
    successReveal6.classList.add("hidden");
    chapter7Screen.classList.remove("hidden");
});
/* ПРОВЕРКА ОТВЕТА В СЕДЬМОЙ ГЛАВЕ */
const chapter7Screen = document.getElementById("chapter7");
const answerInput7 = document.getElementById("answerInput7");
const answerButton7 = document.getElementById("answerButton7");
const feedback7 = document.getElementById("feedback7");

function checkAnswer7() {

    if (answerInput7.value.trim() !== "") {

        chapter7Screen.classList.add("hidden");

        answerInput7.disabled = true;
        answerButton7.disabled = true;
        answerButton7.textContent = "Ответ принят ✓";

        const successReveal7 = document.getElementById("successReveal7");
        successReveal7.classList.remove("hidden");

    } else {

        feedback7.textContent =
            "Ну хоть что-нибудь напиши. Мне интересно, что ты помнишь. ♥";

        feedback7.style.color = "#f0a0c9";
    }
}

answerButton7.addEventListener("click", checkAnswer7);

answerInput7.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        checkAnswer7();
    }
});
/* ПЕРЕХОД К ВОСЬМОЙ ГЛАВЕ */

const successReveal7 = document.getElementById("successReveal7");
const nextChapterButton7 = document.getElementById("nextChapterButton7");

nextChapterButton7.addEventListener("click", () => {
    successReveal7.classList.add("hidden");
    chapter8Screen.classList.remove("hidden");
});
/* ПРОВЕРКА ОТВЕТА В ВОСЬМОЙ ГЛАВЕ */

const chapter8Screen = document.getElementById("chapter8");
const answerInput8 = document.getElementById("answerInput8");
const answerButton8 = document.getElementById("answerButton8");
const feedback8 = document.getElementById("feedback8");

function checkAnswer8() {

    if (answerInput8.value.trim() !== "") {

        chapter8Screen.classList.add("hidden");

        answerInput8.disabled = true;
        answerButton8.disabled = true;
        answerButton8.textContent = "Ответ принят ✓";

        const finalReveal = document.getElementById("finalReveal");
        finalReveal.classList.remove("hidden");

    } else {

        feedback8.textContent =
            "Не оставляй последнюю главу без ответа. Мне правда интересно. ♥";

        feedback8.style.color = "#f0a0c9";
    }
}

answerButton8.addEventListener("click", checkAnswer8);

answerInput8.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        checkAnswer8();
    }
});