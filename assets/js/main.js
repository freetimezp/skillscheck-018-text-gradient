/* =========================================
   SPECTRA — SKILLS CHECK 018
   Gradient Text / Background Clip / Text Fill
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    /* =====================================
       01. CONFIGURATION
    ===================================== */

    const CONFIG = {
        testId: "018",
        title: "Gradient Text — Skills Check 018",

        storageKey: "freetimezp:roadmap:skill-check-results:v1",
        historyLimit: 20,

        questionCount: 20,
    };

    /* =====================================
       02. DOM ELEMENTS
    ===================================== */

    const elements = {
        menuToggle: document.querySelector("#menu-toggle"),
        mobileNav: document.querySelector("#mobile-nav"),

        currentYear: document.querySelector("#current-year"),

        startQuiz: document.querySelector("#start-quiz"),

        quizIntro: document.querySelector("#quiz-intro"),
        quizInterface: document.querySelector("#quiz-interface"),
        quizResult: document.querySelector("#quiz-result"),
        reviewScreen: document.querySelector("#review-screen"),

        questionCounter: document.querySelector("#question-counter"),
        questionTitle: document.querySelector("#question-title"),

        questionCode: document.querySelector("#question-code"),
        questionCodeContent: document.querySelector("#question-code-content"),

        answersList: document.querySelector("#answers-list"),

        answerFeedback: document.querySelector("#answer-feedback"),
        feedbackTitle: document.querySelector("#feedback-title"),
        feedbackText: document.querySelector("#feedback-text"),

        nextQuestion: document.querySelector("#next-question"),

        resultScore: document.querySelector("#result-score"),
        resultFraction: document.querySelector("#result-fraction"),

        restartQuiz: document.querySelector("#restart-quiz"),
        reviewAnswers: document.querySelector("#review-answers"),

        reviewList: document.querySelector("#review-list"),
        backToResults: document.querySelector("#back-to-results"),
        reviewRestart: document.querySelector("#review-restart"),
    };

    /* =====================================
       03. QUIZ STATE
    ===================================== */

    const state = {
        questions: [],
        currentQuestion: 0,

        selectedAnswers: [],
        answered: false,

        score: 0,
        answersHistory: [],

        started: false,
        finished: false,
    };

    /* =====================================
       04. QUESTION DATABASE
    ===================================== */

    const QUESTION_BANK = [
        {
            id: 1,
            type: "single",

            question:
                "Which CSS property is responsible for creating a gradient background?",

            code: `.title {
    background-image: linear-gradient(
        90deg,
        #8b5cf6,
        #ec4899
    );
}`,

            answers: [
                "background-color",
                "background-image",
                "color",
                "text-decoration",
            ],

            correct: [1],

            explanation:
                "`background-image` accepts gradient functions such as `linear-gradient()`. It creates the gradient that we can later clip to the text.",
        },

        {
            id: 2,
            type: "single",

            question: "What does `background-clip: text` do?",

            code: `.title {
    background: linear-gradient(90deg, purple, pink);
    background-clip: text;
}`,

            answers: [
                "Adds a shadow behind the text",
                "Clips the background to the shape of the text",
                "Changes the font weight",
                "Makes the text bold",
            ],

            correct: [1],

            explanation:
                "`background-clip: text` makes the background visible only through the text glyphs. This is the key technique behind gradient text.",
        },

        {
            id: 3,
            type: "single",

            question:
                "Which property makes the original text color transparent?",

            code: `.title {
    background: linear-gradient(90deg, blue, pink);
    background-clip: text;
    color: transparent;
}`,

            answers: [
                "opacity: 0",
                "visibility: hidden",
                "color: transparent",
                "filter: blur(0)",
            ],

            correct: [2],

            explanation:
                "`color: transparent` removes the normal text fill so the clipped background can become visible through the letters.",
        },

        {
            id: 4,
            type: "multiple",

            question:
                "Which declarations are commonly used together for cross-browser gradient text?",

            code: `.title {
    background-image: linear-gradient(90deg, blue, pink);

    /* Add the required declarations */
}`,

            answers: [
                "background-clip: text",
                "-webkit-background-clip: text",
                "color: transparent",
                "border-radius: 50%",
            ],

            correct: [0, 1, 2],

            explanation:
                "Use both `background-clip: text` and `-webkit-background-clip: text`, together with transparent text fill. The prefixed declaration improves compatibility with WebKit-based browsers.",
        },

        {
            id: 5,
            type: "single",

            question:
                "What is the purpose of `-webkit-text-fill-color: transparent`?",

            code: `.title {
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}`,

            answers: [
                "It changes the gradient angle",
                "It makes the text fill transparent in WebKit browsers",
                "It creates a text outline",
                "It removes the background image",
            ],

            correct: [1],

            explanation:
                "`-webkit-text-fill-color` controls the fill color of text in WebKit-based browsers. Setting it to transparent allows the background gradient to show through.",
        },

        {
            id: 6,
            type: "single",

            question:
                "Which gradient function creates a linear color transition?",

            code: `.title {
    background-image: linear-gradient(
        45deg,
        #8b5cf6,
        #ec4899
    );
}`,

            answers: [
                "radial-gradient()",
                "conic-gradient()",
                "linear-gradient()",
                "color-gradient()",
            ],

            correct: [2],

            explanation:
                "`linear-gradient()` creates a transition between colors along a straight line. The angle controls the direction of that transition.",
        },

        {
            id: 7,
            type: "single",

            question:
                "What does the `90deg` value control inside `linear-gradient()`?",

            code: `background-image: linear-gradient(
    90deg,
    purple,
    pink
);`,

            answers: [
                "The font size",
                "The gradient direction",
                "The border width",
                "The text opacity",
            ],

            correct: [1],

            explanation:
                "The angle determines the gradient direction. A 90-degree gradient runs horizontally from left to right.",
        },

        {
            id: 8,
            type: "multiple",

            question: "Which of these are valid CSS gradient functions?",

            code: `background-image: /* gradient function */;`,

            answers: [
                "linear-gradient()",
                "radial-gradient()",
                "conic-gradient()",
                "text-gradient()",
            ],

            correct: [0, 1, 2],

            explanation:
                "`linear-gradient()`, `radial-gradient()` and `conic-gradient()` are valid CSS gradient functions. There is no standard CSS `text-gradient()` function.",
        },

        {
            id: 9,
            type: "single",

            question:
                "What happens if you use `background-clip: text` but keep a solid text color?",

            code: `.title {
    background: linear-gradient(90deg, blue, pink);
    background-clip: text;

    color: black;
}`,

            answers: [
                "The text may remain solid black and hide the gradient",
                "The gradient automatically replaces every color",
                "The text becomes invisible",
                "The browser removes the font",
            ],

            correct: [0],

            explanation:
                "The normal text fill can cover the clipped background. Make the text fill transparent to reveal the gradient.",
        },

        {
            id: 10,
            type: "single",

            question:
                "Which CSS declaration is the standard, unprefixed version?",

            code: `.title {
    -webkit-background-clip: text;
    background-clip: text;
}`,

            answers: [
                "-webkit-background-clip: text",
                "background-clip: text",
                "text-background-clip: true",
                "clip-background: text",
            ],

            correct: [1],

            explanation:
                "`background-clip: text` is the standard declaration. The `-webkit-` version is a vendor-prefixed compatibility declaration.",
        },

        {
            id: 11,
            type: "multiple",

            question:
                "Which declarations belong in a reusable gradient text class?",

            code: `.gradient-text {
    /* Choose the useful declarations */
}`,

            answers: [
                "background-image: linear-gradient(...)",
                "background-clip: text",
                "color: transparent",
                "display: none",
            ],

            correct: [0, 1, 2],

            explanation:
                "A reusable gradient text class needs a gradient background, text clipping and a transparent text fill. Hiding the element would defeat the purpose.",
        },

        {
            id: 12,
            type: "single",

            question: "What is the effect of adding a third color stop?",

            code: `background-image: linear-gradient(
    90deg,
    purple,
    pink,
    cyan
);`,

            answers: [
                "The gradient becomes invalid",
                "The gradient can transition through three colors",
                "The text becomes three separate elements",
                "The font changes to a different family",
            ],

            correct: [1],

            explanation:
                "CSS gradients can contain multiple color stops. Adding a third color creates another transition point in the gradient.",
        },

        {
            id: 13,
            type: "single",

            question:
                "Which declaration gives the gradient text a diagonal direction?",

            code: `.title {
    background-image: linear-gradient(
        135deg,
        purple,
        cyan
    );
}`,

            answers: ["135deg", "transparent", "text", "inherit"],

            correct: [0],

            explanation:
                "The `135deg` angle creates a diagonal gradient direction. You can experiment with different angles to change the visual result.",
        },

        {
            id: 14,
            type: "multiple",

            question: "Which statements about CSS gradients are correct?",

            code: `background-image: linear-gradient(
    to right,
    #8b5cf6,
    #ec4899
);`,

            answers: [
                "A gradient can use named directions",
                "A gradient can use degree values",
                "A gradient can contain multiple color stops",
                "A gradient requires an external image file",
            ],

            correct: [0, 1, 2],

            explanation:
                "Gradients are generated directly by CSS. You can define their direction using keywords or angles and include as many color stops as needed.",
        },

        {
            id: 15,
            type: "single",

            question:
                "Why is `background-image` often used instead of `background-color` for gradient text?",

            code: `.title {
    background-image: linear-gradient(
        90deg,
        purple,
        pink
    );
}`,

            answers: [
                "Because gradients are background images generated by CSS",
                "Because background-color only works with headings",
                "Because background-image changes the font",
                "Because background-color is deprecated",
            ],

            correct: [0],

            explanation:
                "CSS gradients are generated images, so `background-image` is the appropriate property for applying them.",
        },

        {
            id: 16,
            type: "single",

            question:
                "What is the likely result of forgetting `-webkit-text-fill-color: transparent` in a browser that needs it?",

            code: `.title {
    background: linear-gradient(90deg, purple, pink);
    -webkit-background-clip: text;
    color: transparent;
}`,

            answers: [
                "The gradient may not appear as expected",
                "The browser automatically adds a shadow",
                "The page reloads",
                "The background becomes fixed",
            ],

            correct: [0],

            explanation:
                "Some WebKit rendering situations need `-webkit-text-fill-color: transparent` to make the gradient text fill display correctly.",
        },

        {
            id: 17,
            type: "multiple",

            question:
                "Which improvements can make gradient text more accessible and readable?",

            code: `.hero-title {
    background: linear-gradient(90deg, #a78bfa, #ec4899);
    background-clip: text;
    color: transparent;
}`,

            answers: [
                "Use colors with sufficient contrast against the background",
                "Keep the text large enough to read",
                "Check readability in different themes and displays",
                "Use extremely low contrast for a subtle effect",
            ],

            correct: [0, 1, 2],

            explanation:
                "Gradient text still needs readable contrast and appropriate sizing. Test the result against its background and avoid color combinations that make the text difficult to read.",
        },

        {
            id: 18,
            type: "single",

            question:
                "Which selector correctly targets an element with the class `gradient-text`?",

            code: `/* Choose the correct selector */`,

            answers: [
                "#gradient-text",
                ".gradient-text",
                "gradient-text",
                "*gradient-text",
            ],

            correct: [1],

            explanation:
                'A class selector begins with a dot. `.gradient-text` targets every element that has `class="gradient-text"`.',
        },

        {
            id: 19,
            type: "single",

            question:
                "What is the best way to reuse the same gradient text style across several headings?",

            code: `.gradient-text {
    background: linear-gradient(90deg, purple, pink);
    background-clip: text;
    color: transparent;
}`,

            answers: [
                "Repeat all CSS declarations for every heading",
                "Create one reusable CSS class",
                "Add a separate image for every heading",
                "Use inline styles on every character",
            ],

            correct: [1],

            explanation:
                "A reusable class keeps the code consistent and easier to maintain. Apply `.gradient-text` to any element that needs the same effect.",
        },

        {
            id: 20,
            type: "single",

            question: "Which complete example correctly creates gradient text?",

            code: `.gradient-text {
    background-image: linear-gradient(
        90deg,
        #8b5cf6,
        #ec4899,
        #22d3ee
    );

    /* Complete the text effect */
}`,

            answers: [
                "background-clip: text; color: transparent;",
                "background-color: text; color: white;",
                "text-decoration: gradient;",
                "opacity: 0; background-color: purple;",
            ],

            correct: [0],

            explanation:
                "The correct combination clips the background to the text and makes the text fill transparent. Add the WebKit-prefixed declarations for broader browser compatibility.",
        },
    ];

    /* =====================================
       05. HELPERS
    ===================================== */

    const shuffleArray = (array) => {
        const shuffled = [...array];

        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));

            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }

        return shuffled;
    };

    const createElement = (tag, className, text) => {
        const element = document.createElement(tag);

        if (className) {
            element.className = className;
        }

        if (text !== undefined) {
            element.textContent = text;
        }

        return element;
    };

    const setText = (element, value) => {
        if (element) {
            element.textContent = value;
        }
    };

    const setHidden = (element, hidden) => {
        if (element) {
            element.hidden = hidden;
        }
    };

    const showScreen = (screen) => {
        setHidden(elements.quizIntro, screen !== "intro");
        setHidden(elements.quizInterface, screen !== "quiz");
        setHidden(elements.quizResult, screen !== "result");
        setHidden(elements.reviewScreen, screen !== "review");
    };

    /* =====================================
       06. MOBILE NAVIGATION
    ===================================== */

    const closeMobileNav = () => {
        if (!elements.menuToggle || !elements.mobileNav) return;

        elements.menuToggle.setAttribute("aria-expanded", "false");

        elements.mobileNav.hidden = true;
    };

    const toggleMobileNav = () => {
        if (!elements.menuToggle || !elements.mobileNav) return;

        const isOpen =
            elements.menuToggle.getAttribute("aria-expanded") === "true";

        elements.menuToggle.setAttribute("aria-expanded", String(!isOpen));

        elements.mobileNav.hidden = isOpen;
    };

    elements.menuToggle?.addEventListener("click", toggleMobileNav);

    elements.mobileNav?.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMobileNav);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMobileNav();
        }
    });

    document.addEventListener("click", (event) => {
        if (!elements.mobileNav || !elements.menuToggle) return;

        const clickedInside =
            elements.mobileNav.contains(event.target) ||
            elements.menuToggle.contains(event.target);

        if (!clickedInside) {
            closeMobileNav();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 760) {
            closeMobileNav();
        }
    });

    /* =====================================
       07. CURRENT YEAR
    ===================================== */

    if (elements.currentYear) {
        elements.currentYear.textContent = new Date().getFullYear();
    }

    /* =====================================
       08. PROGRESS ELEMENTS
    ===================================== */

    const progressElements = {
        fill: [
            document.querySelector("#progress-fill"),
            document.querySelector("#sidebar-progress-fill"),
        ],

        text: [
            document.querySelector("#progress-text"),
            document.querySelector("#sidebar-percent"),
            document.querySelector("#sidebar-progress-percent"),
            document.querySelector("#completion-percent"),
        ],

        answered: document.querySelector("#answered-count"),
        correct: document.querySelector("#correct-count"),
    };

    const updateProgress = () => {
        const total = state.questions.length;
        const current = state.currentQuestion;
        const answered = state.answersHistory.length;

        const percentage = total ? Math.round((answered / total) * 100) : 0;

        progressElements.fill.forEach((element) => {
            if (element) {
                element.style.width = `${percentage}%`;
            }
        });

        progressElements.text.forEach((element) => {
            setText(element, `${percentage}%`);
        });

        setText(progressElements.answered, answered);
        setText(progressElements.correct, state.score);

        if (elements.questionCounter) {
            elements.questionCounter.textContent = `QUESTION ${String(current + 1).padStart(2, "0")} / ${total}`;
        }
    };

    /* =====================================
       09. PREPARE QUESTIONS
    ===================================== */

    const prepareQuestions = () => {
        return shuffleArray(QUESTION_BANK)
            .slice(0, CONFIG.questionCount)
            .map((question) => ({
                ...question,

                answers: shuffleArray(
                    question.answers.map((answer, index) => ({
                        text: answer,
                        originalIndex: index,
                    })),
                ),
            }));
    };

    /* =====================================
       10. START QUIZ
    ===================================== */

    const startQuiz = () => {
        state.questions = prepareQuestions();

        state.currentQuestion = 0;
        state.selectedAnswers = [];

        state.answered = false;
        state.score = 0;

        state.answersHistory = [];

        state.started = true;
        state.finished = false;

        showScreen("quiz");

        renderQuestion();

        updateProgress();

        elements.quizInterface?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    };

    /* =====================================
       11. RENDER QUESTION
    ===================================== */

    const renderQuestion = () => {
        const question = state.questions[state.currentQuestion];

        if (!question) return;

        state.selectedAnswers = [];
        state.answered = false;

        setText(elements.questionTitle, question.question);

        setText(
            elements.questionCounter,
            `QUESTION ${String(state.currentQuestion + 1).padStart(2, "0")} / ${state.questions.length}`,
        );

        /* Question code */

        if (elements.questionCodeContent) {
            elements.questionCodeContent.textContent = question.code || "";
        }

        setHidden(elements.questionCode, !question.code);

        /* Question type */

        const questionType = document.querySelector("#question-type");

        if (questionType) {
            questionType.textContent =
                question.type === "multiple"
                    ? "MULTIPLE ANSWERS"
                    : "SINGLE ANSWER";
        }

        /* Reset feedback */

        setHidden(elements.answerFeedback, true);

        elements.answerFeedback?.classList.remove("is-correct", "is-incorrect");

        /* Reset action button */

        if (elements.nextQuestion) {
            elements.nextQuestion.disabled = question.type === "single";

            elements.nextQuestion.textContent =
                question.type === "multiple"
                    ? "Check answer"
                    : "Select an answer";
        }

        renderAnswers(question);

        updateProgress();
    };

    /* =====================================
       12. RENDER ANSWER OPTIONS
    ===================================== */

    const renderAnswers = (question) => {
        if (!elements.answersList) return;

        elements.answersList.replaceChildren();

        question.answers.forEach((answer, index) => {
            const button = createElement("button", "answer-option");

            button.type = "button";

            button.dataset.index = index;

            button.setAttribute("aria-pressed", "false");

            const letter = createElement(
                "span",
                "answer-letter",
                String.fromCharCode(65 + index),
            );

            const label = createElement("span", "answer-label", answer.text);

            button.append(letter, label);

            button.addEventListener("click", () => {
                selectAnswer(index);
            });

            elements.answersList.append(button);
        });
    };

    /* =====================================
       13. SELECT ANSWER
    ===================================== */

    const selectAnswer = (index) => {
        if (state.answered) return;

        const question = state.questions[state.currentQuestion];

        const buttons = [
            ...elements.answersList.querySelectorAll(".answer-option"),
        ];

        const selectedButton = buttons[index];

        if (!selectedButton) return;

        if (question.type === "single") {
            state.selectedAnswers = [index];

            checkAnswer();

            return;
        }

        /* Multiple choice */

        const existingIndex = state.selectedAnswers.indexOf(index);

        if (existingIndex !== -1) {
            state.selectedAnswers.splice(existingIndex, 1);
        } else {
            state.selectedAnswers.push(index);
        }

        selectedButton.classList.toggle(
            "is-selected",
            state.selectedAnswers.includes(index),
        );

        selectedButton.setAttribute(
            "aria-pressed",
            String(state.selectedAnswers.includes(index)),
        );

        if (elements.nextQuestion) {
            elements.nextQuestion.disabled = state.selectedAnswers.length === 0;
        }
    };

    /* =====================================
       14. VALIDATE ANSWER
    ===================================== */

    const checkAnswer = () => {
        if (state.answered || state.selectedAnswers.length === 0) {
            return;
        }

        const question = state.questions[state.currentQuestion];

        const selectedOriginalIndexes = state.selectedAnswers
            .map((displayIndex) => {
                return question.answers[displayIndex].originalIndex;
            })
            .sort((a, b) => a - b);

        const correctIndexes = [...question.correct].sort((a, b) => a - b);

        const isCorrect =
            selectedOriginalIndexes.length === correctIndexes.length &&
            selectedOriginalIndexes.every(
                (value, index) => value === correctIndexes[index],
            );

        state.answered = true;

        if (isCorrect) {
            state.score++;
        }

        state.answersHistory.push({
            questionId: question.id,

            question: question.question,

            type: question.type,

            selected: [...selectedOriginalIndexes],

            correct: [...correctIndexes],

            isCorrect,

            explanation: question.explanation,

            answers: question.answers.map((answer) => answer.text),
        });

        showAnswerFeedback(isCorrect, question);

        updateAnswerStyles(question);

        updateProgress();

        if (elements.nextQuestion) {
            elements.nextQuestion.disabled = false;
            elements.nextQuestion.textContent =
                state.currentQuestion === state.questions.length - 1
                    ? "View results"
                    : "Next question";
        }
    };

    /* =====================================
       15. ANSWER FEEDBACK
    ===================================== */

    const showAnswerFeedback = (isCorrect, question) => {
        if (!elements.answerFeedback) return;

        elements.answerFeedback.classList.remove("is-correct", "is-incorrect");

        elements.answerFeedback.classList.add(
            isCorrect ? "is-correct" : "is-incorrect",
        );

        setText(
            elements.feedbackTitle,
            isCorrect ? "Correct answer!" : "Not quite — let's learn",
        );

        setText(elements.feedbackText, question.explanation);

        setHidden(elements.answerFeedback, false);

        elements.answerFeedback.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
        });
    };

    /* =====================================
       16. UPDATE ANSWER STYLES
    ===================================== */

    const updateAnswerStyles = (question) => {
        const buttons = [
            ...elements.answersList.querySelectorAll(".answer-option"),
        ];

        buttons.forEach((button, displayIndex) => {
            const answer = question.answers[displayIndex];

            const isCorrect = question.correct.includes(answer.originalIndex);

            const isSelected = state.selectedAnswers.includes(displayIndex);

            button.disabled = true;

            if (isCorrect) {
                button.classList.add("is-correct");
            }

            if (isSelected && !isCorrect) {
                button.classList.add("is-incorrect");
            }

            if (!isCorrect && !isSelected) {
                button.classList.add("is-muted");
            }

            button.setAttribute("aria-pressed", String(isSelected));
        });
    };

    /* =====================================
       17. NEXT QUESTION
    ===================================== */

    const nextQuestion = () => {
        if (!state.started || state.finished) return;

        if (!state.answered) {
            const question = state.questions[state.currentQuestion];

            if (question.type === "multiple") {
                checkAnswer();
            }

            return;
        }

        state.currentQuestion++;

        if (state.currentQuestion >= state.questions.length) {
            finishQuiz();
            return;
        }

        renderQuestion();
    };

    /* =====================================
       18. LOCAL STORAGE
    ===================================== */

    const readStorage = () => {
        try {
            const stored = localStorage.getItem(CONFIG.storageKey);

            if (!stored) {
                return {
                    schemaVersion: 1,
                    updatedAt: null,
                    tests: {},
                };
            }

            const parsed = JSON.parse(stored);

            if (
                !parsed ||
                typeof parsed !== "object" ||
                Array.isArray(parsed)
            ) {
                throw new Error("Invalid storage format");
            }

            if (
                !parsed.tests ||
                typeof parsed.tests !== "object" ||
                Array.isArray(parsed.tests)
            ) {
                parsed.tests = {};
            }

            return parsed;
        } catch (error) {
            console.warn("Unable to read quiz history:", error);

            return {
                schemaVersion: 1,
                updatedAt: null,
                tests: {},
            };
        }
    };

    const saveResult = (score, total) => {
        const percentage = Math.round((score / total) * 100);

        const completedAt = new Date().toISOString();

        const storage = readStorage();

        const existing = storage.tests[CONFIG.testId] || {
            testId: CONFIG.testId,
            title: CONFIG.title,

            attempts: 0,

            latest: null,
            best: null,

            history: [],
        };

        const attempt = {
            score,
            total,
            percentage,
            completedAt,
        };

        existing.attempts = (Number(existing.attempts) || 0) + 1;

        existing.title = CONFIG.title;

        existing.latest = attempt;

        if (
            !existing.best ||
            percentage >= Number(existing.best.percentage || 0)
        ) {
            existing.best = attempt;
        }

        if (!Array.isArray(existing.history)) {
            existing.history = [];
        }

        existing.history.unshift(attempt);

        existing.history = existing.history.slice(0, CONFIG.historyLimit);

        storage.schemaVersion = 1;
        storage.updatedAt = completedAt;

        /* Preserve all other skill checks */

        storage.tests[CONFIG.testId] = existing;

        try {
            localStorage.setItem(CONFIG.storageKey, JSON.stringify(storage));

            return true;
        } catch (error) {
            console.warn("Unable to save quiz result:", error);

            return false;
        }
    };

    /* =====================================
       19. FINISH QUIZ
    ===================================== */

    const finishQuiz = () => {
        state.finished = true;

        const total = state.questions.length;
        const percentage = Math.round((state.score / total) * 100);

        saveResult(state.score, total);

        showResult(percentage, total);

        showScreen("result");

        elements.quizResult?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    };

    /* =====================================
       20. SHOW RESULT
    ===================================== */

    const showResult = (percentage, total) => {
        setText(elements.resultScore, `${percentage}%`);

        setText(elements.resultFraction, `${state.score} / ${total}`);

        const resultTitle =
            elements.quizResult?.querySelector(".result-content h2");

        const resultDescription = elements.quizResult?.querySelector(
            ".result-content > p",
        );

        let title = "Keep experimenting";

        let description =
            "Every attempt is a chance to understand CSS more deeply. Review your answers and try again.";

        if (percentage >= 90) {
            title = "Outstanding work!";
            description =
                "You have a strong understanding of gradient text, background clipping and text fill. Excellent result!";
        } else if (percentage >= 75) {
            title = "Great progress!";
            description =
                "You understand most of the concepts. Review the questions you missed to make your knowledge even stronger.";
        } else if (percentage >= 50) {
            title = "Good start!";
            description =
                "You are getting there. Revisit the explanations and experiment with the CSS properties before your next attempt.";
        }

        setText(resultTitle, title);
        setText(resultDescription, description);

        const resultCorrect =
            elements.quizResult?.querySelector("#result-correct");

        const resultIncorrect =
            elements.quizResult?.querySelector("#result-incorrect");

        setText(resultCorrect, state.score);
        setText(resultIncorrect, total - state.score);
    };

    /* =====================================
       21. REVIEW ANSWERS
    ===================================== */

    const renderReview = () => {
        if (!elements.reviewList) return;

        elements.reviewList.replaceChildren();

        state.answersHistory.forEach((item, index) => {
            const reviewItem = createElement(
                "article",
                `review-item ${item.isCorrect ? "is-correct" : "is-incorrect"}`,
            );

            const header = createElement("div", "review-item-header");

            const number = createElement(
                "span",
                "review-question-number",
                `QUESTION ${String(index + 1).padStart(2, "0")}`,
            );

            const status = createElement(
                "span",
                "review-status",
                item.isCorrect ? "CORRECT" : "INCORRECT",
            );

            header.append(number, status);

            const title = createElement("h3", "", item.question);

            const userAnswerText = item.selected.length
                ? item.selected
                      .map((answerIndex) => item.answers[answerIndex])
                      .join(", ")
                : "No answer selected";

            const correctAnswerText = item.correct
                .map((answerIndex) => item.answers[answerIndex])
                .join(", ");

            const userAnswer = createElement("p", "review-answer");

            userAnswer.append(
                createElement("strong", "", "Your answer: "),
                document.createTextNode(userAnswerText),
            );

            const correctAnswer = createElement("p", "review-answer");

            correctAnswer.append(
                createElement("strong", "", "Correct answer: "),
                document.createTextNode(correctAnswerText),
            );

            const explanation = createElement(
                "p",
                "review-explanation",
                item.explanation,
            );

            reviewItem.append(
                header,
                title,
                userAnswer,
                correctAnswer,
                explanation,
            );

            elements.reviewList.append(reviewItem);
        });
    };

    const openReview = () => {
        if (!state.finished) return;

        renderReview();

        showScreen("review");

        elements.reviewScreen?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    };

    const backToResults = () => {
        showScreen("result");

        elements.quizResult?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    };

    /* =====================================
       22. KEYBOARD CONTROLS
    ===================================== */

    document.addEventListener("keydown", (event) => {
        if (
            !state.started ||
            state.finished ||
            elements.quizInterface?.hidden
        ) {
            return;
        }

        const target = event.target;

        if (
            target instanceof HTMLInputElement ||
            target instanceof HTMLTextAreaElement ||
            target instanceof HTMLSelectElement ||
            target.isContentEditable
        ) {
            return;
        }

        /* Number keys 1–4 */

        if (["1", "2", "3", "4"].includes(event.key) && !state.answered) {
            const index = Number(event.key) - 1;

            const question = state.questions[state.currentQuestion];

            if (index < question.answers.length) {
                event.preventDefault();
                selectAnswer(index);
            }
        }

        /* Enter */

        if (event.key === "Enter") {
            event.preventDefault();

            if (state.answered) {
                nextQuestion();
            } else {
                const question = state.questions[state.currentQuestion];

                if (
                    question.type === "multiple" &&
                    state.selectedAnswers.length > 0
                ) {
                    checkAnswer();
                }
            }
        }
    });

    /* =====================================
       23. EVENT LISTENERS
    ===================================== */

    elements.startQuiz?.addEventListener("click", startQuiz);

    elements.nextQuestion?.addEventListener("click", nextQuestion);

    elements.restartQuiz?.addEventListener("click", startQuiz);

    elements.reviewRestart?.addEventListener("click", startQuiz);

    elements.reviewAnswers?.addEventListener("click", openReview);

    elements.backToResults?.addEventListener("click", backToResults);

    /* =====================================
       24. INITIALIZATION
    ===================================== */

    const initialize = () => {
        closeMobileNav();

        showScreen("intro");

        if (elements.nextQuestion) {
            elements.nextQuestion.disabled = true;
        }

        if (elements.quizIntro) {
            elements.quizIntro.hidden = false;
        }

        console.log(`SPECTRA Skills Check ${CONFIG.testId} initialized.`);

        console.log(`Questions available: ${QUESTION_BANK.length}`);

        console.log(`Shared storage key: ${CONFIG.storageKey}`);
    };

    initialize();
});
