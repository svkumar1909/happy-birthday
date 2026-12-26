
document.addEventListener("DOMContentLoaded", () => {

  /* =====================================
     1. PAGE NAVIGATION
  ===================================== */

  const pages = [...document.querySelectorAll(".page")];
  const navLinks = [...document.querySelectorAll(".nav a")];
  const navbar = document.querySelector(".nav");
  const menuToggle = document.querySelector(".menu-toggle");

  function showPage(id) {
    const target =
      document.getElementById(id) ||
      document.getElementById("home");

    if (!target) return;

    pages.forEach(page => {
      page.classList.toggle("active", page === target);
    });

    navLinks.forEach(link => {
      link.classList.toggle(
        "active",
        link.dataset.page === target.id
      );
    });

    navbar?.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

    document.title =
      (target.dataset.title || "Birthday Surprise") + " ♡";
  }

  function route() {
    const pageId = window.location.hash.slice(1) || "home";
    showPage(pageId);
  }

  navLinks.forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();

      const pageId = link.dataset.page;

      if (pageId) {
        if (window.location.hash === `#${pageId}`) {
          showPage(pageId);
        } else {
          window.location.hash = pageId;
        }
      }
    });
  });

  document.querySelectorAll("[data-go]").forEach(button => {
    button.addEventListener("click", () => {
      const pageId = button.dataset.go;

      if (window.location.hash === `#${pageId}`) {
        showPage(pageId);
      } else {
        window.location.hash = pageId;
      }
    });
  });

  window.addEventListener("hashchange", route);
  route();


  /* =====================================
     2. MOBILE NAVIGATION
  ===================================== */

  menuToggle?.addEventListener("click", () => {
    const isOpen = navbar.classList.toggle("open");

    menuToggle.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";
  });


  /* =====================================
     3. CONFETTI EFFECT
  ===================================== */

  function confetti() {
    const colors = [
      "#ff6f91",
      "#a78bfa",
      "#ffe58f",
      "#9be7c4",
      "#ffb38a"
    ];

    for (let i = 0; i < 55; i++) {
      const piece = document.createElement("i");

      piece.className = "confetti";

      piece.style.left = Math.random() * 100 + "vw";
      piece.style.background =
        colors[Math.floor(Math.random() * colors.length)];

      piece.style.animationDelay =
        Math.random() * 0.7 + "s";

      document.body.appendChild(piece);

      setTimeout(() => piece.remove(), 3500);
    }
  }


  /* =====================================
     4. BIRTHDAY QUIZ
  ===================================== */

  const questions = [
    {
      q: "What's your biggest talent? 😂",
      o: [
        "Looking cute without trying",
        "Overthinking absolutely everything",
        "Sleeping like a professional",
        "Making people smile"
      ],
      a: 3,
      why: "Making people smile is definitely your superpower! 💗"
    },

    {
      q: "What's your reaction when someone says 'Calm down'? 😭",
      o: [
        "I am calm!",
        "Now I am definitely NOT calm",
        "Give me five minutes",
        "Who said that? 👀"
      ],
      a: 1,
      why: "That was a dangerous thing to say! 😂"
    },

    {
      q: "What's your relationship with your phone? 📱",
      o: [
        "Just friends",
        "Basically married",
        "It's my emotional support device",
        "I only use it for important things"
      ],
      a: 2,
      why: "Your phone knows all your secrets! 🤭"
    },

    {
      q: "If you could have one superpower, what would it be? ✨",
      o: [
        "Read minds",
        "Teleport anywhere",
        "Make unlimited money",
        "Pause time for extra sleep"
      ],
      a: 3,
      why: "Sleep is clearly the priority here! 😴"
    },

    {
      q: "What happens when you say 'I'm not hungry'? 🍕",
      o: [
        "I genuinely mean it",
        "I steal everyone's food",
        "I order something five minutes later",
        "I want just one bite (the whole plate)"
      ],
      a: 3,
      why: "One bite somehow becomes the entire meal! 😂"
    },

    {
      q: "What's your biggest green flag? 💚",
      o: [
        "My beautiful smile",
        "My caring heart",
        "My amazing personality",
        "Obviously, ALL OF THE ABOVE"
      ],
      a: 3,
      why: "Finally, someone who knows their worth! 👑"
    },

    {
      q: "What would you choose for a perfect day? 🌸",
      o: [
        "A long trip somewhere beautiful",
        "Good food and unlimited shopping",
        "A cosy day with movies",
        "A little bit of everything"
      ],
      a: 3,
      why: "A little adventure and a lot of happiness! 💕"
    },

    {
      q: "One last question... who's the birthday queen? 👑",
      o: [
        "Me, obviously!",
        "Still me!",
        "Did you really need to ask?",
        "ALL ANSWERS ARE CORRECT"
      ],
      a: 3,
      why: "Correct! Today the world revolves around you! 🎂"
    }
  ];

  let qi = 0;
  let score = 0;
  let answered = false;
  let quizAnswers = [];

  const quizCount = document.getElementById("quiz-count");
  const quizScore = document.getElementById("quiz-score");
  const quizQuestion = document.getElementById("quiz-question");
  const quizOptions = document.getElementById("quiz-options");
  const quizFeedback = document.getElementById("quiz-feedback");
  const quizNext = document.getElementById("quiz-next");
  const quizProgressFill =
    document.getElementById("quiz-progress-fill");

  const quizResult = document.getElementById("quiz-result");
  const quizFinalScore =
    document.getElementById("quiz-final-score");

  const answerSheet =
    document.getElementById("quiz-answer-sheet");

  function renderQuestion() {
    const q = questions[qi];

    answered = false;

    quizCount.textContent =
      `QUESTION ${String(qi + 1).padStart(2, "0")} / 08`;

    quizScore.textContent = `SCORE: ${score}`;

    quizQuestion.textContent = q.q;
    quizFeedback.textContent = "";

    quizNext.disabled = true;

    quizNext.textContent =
      qi === questions.length - 1
        ? "See my results ♡"
        : "Next question ↗";

    quizProgressFill.style.width =
      `${(qi / questions.length) * 100}%`;

    quizOptions.innerHTML = "";

    q.o.forEach((option, index) => {
      const button = document.createElement("button");

      button.type = "button";
      button.className = "quiz-option";
      button.textContent = option;

      button.addEventListener("click", () => {
        selectAnswer(index);
      });

      quizOptions.appendChild(button);
    });
  }

  function selectAnswer(index) {
    if (answered) return;

    answered = true;

    const q = questions[qi];
    const buttons =
      quizOptions.querySelectorAll(".quiz-option");

    const isCorrect = index === q.a;

    buttons.forEach((button, i) => {
      button.disabled = true;

      if (i === q.a) {
        button.classList.add("correct");
      }

      if (i === index && !isCorrect) {
        button.classList.add("wrong");
      }
    });

    if (isCorrect) {
      score++;
    }

    quizAnswers[qi] = {
      question: q.q,
      selectedAnswer: q.o[index],
      correctAnswer: q.o[q.a],
      isCorrect
    };

    quizScore.textContent = `SCORE: ${score}`;

    quizFeedback.textContent = isCorrect
      ? `Perfect answer! 💖 ${q.why}`
      : `Haha, interesting choice! 😂 ${q.why}`;

    quizNext.disabled = false;
  }

  function showQuizResults() {
    quizProgressFill.style.width = "100%";

    quizQuestion.style.display = "none";
    quizOptions.style.display = "none";
    quizFeedback.style.display = "none";
    quizNext.style.display = "none";

    quizCount.textContent = "QUIZ COMPLETED 🎉";
    quizResult.hidden = false;

    let message;

    if (score >= 7) {
      message =
        "PERFECT! You're officially the queen of knowing yourself! 👑";
    } else if (score >= 5) {
      message =
        "Pretty impressive! You know yourself quite well! 💗";
    } else {
      message =
        "Haha! We need another round of self-discovery! 😂";
    }

    quizFinalScore.textContent =
      `Your score: ${score}/${questions.length}. ${message}`;

    answerSheet.innerHTML = "";

    quizAnswers.forEach((answer, index) => {
      const item = document.createElement("div");
      item.className = "quiz-answer-item";

      const question = document.createElement("h4");
      question.textContent =
        `${index + 1}. ${answer.question}`;

      const selected = document.createElement("p");
      selected.textContent =
        `Your answer: ${answer.selectedAnswer}`;

      const status = document.createElement("span");

      status.textContent = answer.isCorrect
        ? "✨ Perfect answer!"
        : `💕 Correct answer: ${answer.correctAnswer}`;

      item.append(question, selected, status);
      answerSheet.appendChild(item);
    });

    // Save results in the visitor's browser
    const savedQuiz = {
      score,
      total: questions.length,
      answers: quizAnswers,
      completedAt: new Date().toISOString()
    };

    try {
      localStorage.setItem(
        "birthdayQuizAnswers",
        JSON.stringify(savedQuiz)
      );
    } catch (error) {
      console.warn("Could not save quiz answers:", error);
    }

    confetti();
  }

  quizNext.addEventListener("click", () => {
    if (!answered) return;

    if (qi < questions.length - 1) {
      qi++;
      renderQuestion();
    } else {
      showQuizResults();
    }
  });

  document.getElementById("quiz-restart")
    .addEventListener("click", () => {
      qi = 0;
      score = 0;
      answered = false;
      quizAnswers = [];

      quizQuestion.style.display = "";
      quizOptions.style.display = "";
      quizFeedback.style.display = "";
      quizNext.style.display = "";

      quizResult.hidden = true;

      renderQuestion();
    });

  renderQuestion();


  /* =====================================
     5. CAKE CEREMONY
  ===================================== */

  
/* =====================================
   5. INTERACTIVE BIRTHDAY CAKE CEREMONY
===================================== */

const stage = document.getElementById("cake-scene");
const status = document.getElementById("cake-status");
const heading = document.getElementById("cake-heading");

const light = document.getElementById("light-candles");
const wish = document.getElementById("make-wish");
const cut = document.getElementById("cut-cake");
const reset = document.getElementById("reset-cake");

const celebration = document.getElementById("cake-celebration");

const stepOne = document.getElementById("step-one");
const stepTwo = document.getElementById("step-two");
const stepThree = document.getElementById("step-three");

function updateStep(step) {
  const steps = [stepOne, stepTwo, stepThree];

  steps.forEach((item, index) => {
    item.classList.remove("active", "completed");

    if (index < step) {
      item.classList.add("completed");
    }

    if (index === step) {
      item.classList.add("active");
    }
  });
}

/* LIGHT CANDLES */

light.addEventListener("click", () => {
  stage.classList.add("lit");

  heading.textContent = "Look at those beautiful flames! 🕯️";

  status.textContent =
    "The candles are glowing just for you. Now close your eyes and make a beautiful wish! 💗";

  light.disabled = true;
  wish.disabled = false;

  updateStep(1);
});

/* MAKE A WISH */

wish.addEventListener("click", () => {
  heading.textContent = "Your wish is between you and the universe! ✨";

  status.textContent =
    "Wish made? Keep it safe in your heart. Now it's time for the best part... CUT THE CAKE! 🎂";

  wish.disabled = true;
  cut.disabled = false;

  updateStep(2);

  confetti();
});

/* CUT THE CAKE */

cut.addEventListener("click", () => {
  stage.classList.add("cut");

  heading.textContent = "THE CAKE IS CUT! 🥳";

  status.textContent =
    "First slice goes to the birthday queen! Happy birthday, Aashi! 💗";

  cut.disabled = true;

  updateStep(3);

  celebration.hidden = false;

  confetti();
});

/* RESTART CEREMONY */

reset.addEventListener("click", () => {
  stage.classList.remove("lit", "cut");

  heading.textContent = "Your birthday cake is waiting! 🎂";

  status.textContent =
    "Make yourself comfortable, birthday girl. Your special ceremony is about to begin! 💕";

  celebration.hidden = true;

  light.disabled = false;
  wish.disabled = true;
  cut.disabled = true;

  updateStep(0);
});



  /* =====================================
     6. BIRTHDAY WISH BUTTON
  ===================================== */

  document.getElementById("wish-button")
    .addEventListener("click", () => {
      document.getElementById("wish-result").textContent =
        "Wish sent. The universe has been politely notified. ✨♡";

      confetti();
    });


  /* =====================================
     7. SECRET MESSAGE
  ===================================== */

  const secretButton =
    document.getElementById("secret-button");

  const secretReveal =
    document.getElementById("secret-reveal");

  secretButton.addEventListener("click", () => {
    secretReveal.hidden = false;

    secretButton.textContent = "Message unlocked ♡";
    secretButton.disabled = true;

    confetti();
  });


  /* =====================================
     8. BACKGROUND MUSIC
  ===================================== */

  const audio = document.getElementById("birthday-audio");
  const music = document.getElementById("music-toggle");

  music.addEventListener("click", async () => {
    if (audio.paused) {
      try {
        await audio.play();

        music.textContent = "♫ Music: on";
        music.setAttribute("aria-pressed", "true");

      } catch (error) {
        music.textContent = "♫ Music unavailable";

        console.warn("Music could not start:", error);
      }

    } else {
      audio.pause();

      music.textContent = "♫ Music: off";
      music.setAttribute("aria-pressed", "false");
    }
  });

});
