// ========== ПЕРЕМЕННЫЕ ДЛЯ ЭЛЕМЕНТОВ ==========
const startScreen = document.getElementById("start-screen");
const prologueScreen = document.getElementById("prologue-screen");
const gameScreen = document.getElementById("game-screen");
const loseScreen = document.getElementById("lose-screen");
const winScreen = document.getElementById("win-screen");
const textEl = document.getElementById("text");
const choicesEl = document.getElementById("choices");
const livesEl = document.getElementById("lives");
const prologueText = document.getElementById("prologue-text");
const winMessageEl = document.getElementById("win-message");
const playerInput = document.getElementById("playerName");
const startBtn = document.getElementById("startBtn");
const toGameBtn = document.getElementById("toGame");
const soundBtn = document.getElementById("soundBtn");

// ========== ИГРОВЫЕ ПЕРЕМЕННЫЕ ==========
let lives = 3;
let playerName = "";
let horrorSound = null;
let soundEnabled = false;

// ========== ВОПРОСЫ ==========
const javaQuestions = [
    { q: "Что такое JVM?", options: ["Компилятор", "Виртуальная машина", "Библиотека"], correct: 1 },
    { q: "Тип данных true/false?", options: ["int", "boolean", "String"], correct: 1 },
    { q: "Главный метод Java?", options: ["start()", "run()", "main()"], correct: 2 },
    { q: "Ключевое слово для объекта?", options: ["this", "new", "class"], correct: 1 },
    { q: "Что такое класс?", options: ["Объект", "Метод", "Шаблон"], correct: 2 },
    { q: "Оператор сравнения?", options: ["=", "==", "!="], correct: 1 },
    { q: "Принцип ООП?", options: ["Инкапсуляция", "Компиляция", "Интерпретация"], correct: 0 },
    { q: "Массив — это?", options: ["Переменная", "Коллекция", "Тип данных"], correct: 1 },
    { q: "String — изменяемый?", options: ["Да", "Нет", "Иногда"], correct: 1 },
    { q: "Наследование — это?", options: ["extends", "implements", "package"], correct: 0 },
    { q: "Интерфейс — это?", options: ["Класс", "Абстракция", "Метод"], correct: 1 },
    { q: "Исключения ловят через?", options: ["if", "catch", "throw"], correct: 1 },
    { q: "Модификатор доступа?", options: ["static", "public", "void"], correct: 1 },
    { q: "Цикл с условием?", options: ["for", "if", "switch"], correct: 0 },
    { q: "null — это?", options: ["0", "пусто", "ошибка"], correct: 1 },
    { q: "Пакеты нужны для?", options: ["Скорости", "Организации", "Компиляции"], correct: 1 },
    { q: "final означает?", options: ["Изменяемый", "Константа", "Абстрактный"], correct: 1 },
    { q: "static — это?", options: ["Экземпляр", "Класс", "Метод"], correct: 1 },
    { q: "extends используется для?", options: ["Наследования", "Импорта", "Запуска"], correct: 0 },
    { q: "Java — это?", options: ["Скрипт", "ООП язык", "Ассемблер"], correct: 1 }
];

const androidQuestions = [
    { q: "Основной язык Android?", options: ["Java", "Kotlin", "Swift"], correct: 1 },
    { q: "Экран приложения?", options: ["Fragment", "Service", "Activity"], correct: 2 },
    { q: "Разметка интерфейса?", options: ["json", "xml", "html"], correct: 1 },
    { q: "IDE для Android?", options: ["IntelliJ", "VS Code", "Android Studio"], correct: 2 },
    { q: "Intent нужен для?", options: ["Переходов", "Дизайна", "Базы"], correct: 0 },
    { q: "Разрешения где?", options: ["Main", "Manifest", "Gradle"], correct: 1 },
    { q: "Формат приложения?", options: ["jar", "exe", "apk"], correct: 2 },
    { q: "Жизненный цикл экрана?", options: ["onCreate", "onStart", "оба"], correct: 2 },
    { q: "View — это?", options: ["Экран", "Элемент UI", "Класс"], correct: 1 },
    { q: "RecyclerView нужен для?", options: ["Списков", "Анимаций", "Звука"], correct: 0 },
    { q: "Gradle — это?", options: ["Язык", "Сборщик", "IDE"], correct: 1 },
    { q: "Context — это?", options: ["Среда", "Класс", "Метод"], correct: 0 },
    { q: "Fragment — это?", options: ["Часть экрана", "Сервис", "База"], correct: 0 },
    { q: "onPause вызывается когда?", options: ["Закрытие", "Фон", "Старт"], correct: 1 },
    { q: "UI поток?", options: ["Main", "Worker", "Async"], correct: 0 },
    { q: "Toast — это?", options: ["Диалог", "Уведомление", "Лог"], correct: 1 },
    { q: "Layout — это?", options: ["Код", "Разметка", "Сервис"], correct: 1 },
    { q: "ADB — это?", options: ["Дебаг", "Дизайн", "База"], correct: 0 },
    { q: "SDK — это?", options: ["Набор инструментов", "IDE", "Язык"], correct: 0 },
    { q: "minSdkVersion — это?", options: ["Минимальная версия", "Максимум", "Тема"], correct: 0 }
];

// ========== ЗВУК ==========
function initSound() {
    if (!horrorSound) {
        horrorSound = new Audio("horror.mp3");
        horrorSound.loop = true;
        horrorSound.volume = 0.4;
    }
}

function toggleSound() {
    soundEnabled = !soundEnabled;
    
    if (soundEnabled) {
        initSound();
        horrorSound.play().catch(e => {
            console.log("Ошибка воспроизведения звука:", e);
            horrorSound = new Audio("https://assets.mixkit.co/sfx/preview/mixkit-creepy-background-music-2400.mp3");
            horrorSound.loop = true;
            horrorSound.volume = 0.4;
            horrorSound.play().catch(e2 => console.log("Альтернативный звук тоже не работает:", e2));
        });
        soundBtn.textContent = "🔊 Выключить звук";
        soundBtn.style.background = "linear-gradient(45deg, #0a7a0a, #0aaa0a, #0a5a0a)";
    } else {
        if (horrorSound) {
            horrorSound.pause();
            horrorSound.currentTime = 0;
        }
        soundBtn.textContent = "🔇 Включить звук";
        soundBtn.style.background = "linear-gradient(45deg, #0a4a0a, #0a7a0a, #055a05)";
    }
}

function playSound() {
    if (soundEnabled && horrorSound) {
        horrorSound.play().catch(e => console.log("Звук не играет:", e));
    }
}

function stopSound() {
    if (horrorSound) {
        horrorSound.pause();
        horrorSound.currentTime = 0;
    }
}

// ========== ИГРОВАЯ ЛОГИКА ==========
function shuffle(arr) { 
    return [...arr].sort(() => Math.random() - 0.5); 
}

function updateLives() {
    livesEl.innerHTML = "Жизни: " + "❤️".repeat(lives) + " ".repeat(2) + "🖤".repeat(3 - lives);
}

function loseGame() {
    stopSound();
    gameScreen.classList.add("hidden");
    loseScreen.classList.remove("hidden");
    document.body.className = "bg-lose";
}

function winGame() {
    stopSound();
    gameScreen.classList.add("hidden");
    winScreen.classList.remove("hidden");
    document.body.className = "bg-win";
}

function showPrologue() {
    prologueScreen.classList.remove("hidden");
    prologueText.innerHTML = `
        Вы подходите к кабинету…<br>
        Свет начинает моргать.<br>
        Дверь медленно открывается.<br><br>
        Вы слышите зловещий смех…<br>
        «Заходи ${playerName}… »
    `;
}

function startGame() {
    gameScreen.classList.remove("hidden");
    lives = 3;
    updateLives();
    showCabinet();
    playSound();
}

function showCabinet() {
    textEl.innerHTML = `
        Вы в тёмном кабинете.<br>
        Дверь захлопнулась.<br><br>
        Вы снова слышите смех.<br>
        Это Mr.Xide.
    `;
    choicesEl.innerHTML = "";
    addButton("Отвечать на вопросы по Java", startJavaQuiz);
    addButton("Попробовать взломать дверь", breakDoor);
}

function addButton(text, action) {
    const btn = document.createElement("button");
    btn.innerText = text;
    btn.onclick = action;
    choicesEl.appendChild(btn);
}

function startQuiz(pool, onFinish) {
    playSound();
    const count = Math.floor(Math.random() * 6) + 7;
    const questions = shuffle([...pool]).slice(0, count);
    askQuestion(questions, 0, onFinish);
}

function askQuestion(questions, index, onFinish) {
    if (index >= questions.length) { 
        onFinish(); 
        return; 
    }
    
    const q = questions[index];
    textEl.innerText = q.q;
    choicesEl.innerHTML = "";
    
    q.options.forEach((opt, i) => {
        const btn = document.createElement("button");
        btn.innerText = opt;
        btn.onclick = () => {
            if (i === q.correct) {
                askQuestion(questions, index + 1, onFinish);
            } else {
                lives--;
                updateLives();
                if (lives <= 0) { 
                    loseGame(); 
                } else { 
                    askQuestion(questions, index + 1, onFinish); 
                }
            }
        };
        choicesEl.appendChild(btn);
    });
}

function startJavaQuiz() { 
    startQuiz(javaQuestions, afterJava); 
}

function afterJava() {
    textEl.innerHTML = `
        Дверь резко открывается.<br><br>
        Вы выбегаете в коридор.<br>
        Можете уйти… или ответить на Android Studio.
    `;
    choicesEl.innerHTML = "";
    addButton("Уйти из ВШП", () => {
        winMessageEl.innerHTML = `
            Поздравляю, ${playerName}! Вы выбрались из ВШП!<br><br>
            За окном рассвет...<br>
            Mr.Xide больше не сможет вас догнать.<br><br>
            <span class="hint">Поздравляю! 💪</span>
        `;
        winGame();
    });
    addButton("Ответить на Android Studio", startAndroidQuiz);
}

function breakDoor() {
    textEl.innerText = "Вы решили взломать дверь и ищете чем это сделать…";
    choicesEl.innerHTML = "";
    addButton("Отмычка", pickLock);
    addButton("Лом", useCrowbar);
    addButton("Ключи", useKeys);
}

function pickLock() {
    textEl.innerHTML = `
        1 замок открыт…<br>
        2 замок открыт…<br>
        3 замок откры…<br><br>
        «Нихера у вас не выйдет! ОТВЕЧАЙТЕ НА МОИ ВОПРОСЫ!»
    `;
    choicesEl.innerHTML = "";
    setTimeout(startJavaQuiz, 2500);
}

function useCrowbar() {
    textEl.innerHTML = `
        Старый лом ломается…<br><br>
        Зловещий смех.<br>
        «АХАХАХАХА ВЫ БУДЕТЕ ОТВЕЧАТЬ НА МОИ ВОПРОСЫ!»
    `;
    choicesEl.innerHTML = "";
    setTimeout(startJavaQuiz, 2500);
}

function useKeys() {
    textEl.innerHTML = `
        Вы находите ключи.<br>
        Дверь открывается…<br><br>
        Вы в тёмном коридоре и снова слышите зловещий смех.<br>
        «АХАХАХАХАХА Отвечайте на вопросы по Android Studio»
    `;
    choicesEl.innerHTML = "";
    setTimeout(startAndroidQuiz, 2500);
}

function startAndroidQuiz() {
    startQuiz(androidQuestions, () => {
        winMessageEl.innerHTML = `
            Поздравляю, ${playerName}! Вы выбрались из ВШП!<br><br>
            Вы ответили на все вопросы по Android Studio!<br>
            ВШП позади. Вы — настоящий разработчик! 💪<br><br>
            <span class="hint">Mr.Xide гордится вами</span>
        `;
        winGame();
    });
}

function restart() { 
    stopSound();
    location.reload(); 
}

// ========== ИНИЦИАЛИЗАЦИЯ ==========
function init() {
    // Кнопки
    startBtn.addEventListener("click", () => {
        const name = playerInput.value.trim();
        if (!name) { 
            alert("Введите имя!"); 
            return; 
        }
        playerName = name;
        startScreen.classList.add("hidden");
        showPrologue();
    });
    
    toGameBtn.addEventListener("click", () => {
        prologueScreen.classList.add("hidden");
        startGame();
    });
    
    soundBtn.addEventListener("click", toggleSound);
}

// Запуск при загрузке
window.addEventListener('DOMContentLoaded', init);