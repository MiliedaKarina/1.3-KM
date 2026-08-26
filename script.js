const CONFIG = {
    nome: "Karina Lima",
    seuNome: "Milie",
    dataInicio: "26.05.2025",

    quiz: [
        {
            pergunta: "Qual foi a data em que nossa história começou?",
            opcoes: [
                "26 de maio de 2025",
                "26 de maio de 2026",
                "25 de maio de 2025",
                "27 de maio de 2025"
            ],
            correta: 0
        },

        {
            pergunta: "Qual dessas coisas provavelmente me faz lembrar de você?",
            opcoes: [
                "Gato arisco pulando na cama",
                "sorvete",
                "gorro",
                "Nada"
            ],
            correta: 0
        },

        {
            pergunta: "o que mais gosto em você",
            opcoes: [
                "Tudo",
                "nada",
                "nada",
                "Nada"
            ],
            correta: 0
        },

        {
            pergunta: "Qual dessas coisas eu provavelmente escolheria para nossa casa?",
            opcoes: [
                "Uma fachada neutra",
                "Uma fachada neon",
                "Uma fachada completamente preta",
                "Uma fachada laranja fluorescente"
            ],
            correta: 0
        },

        {
            pergunta: "Se eu me perdesse no mercado, qual seção me procuraria?",
            opcoes: [
                "Higiene pessoal🪮 ",
                "gelados",
                "carnes",
                "bebidas"
            ],
            correta: 0
        }
    ]

};

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});


const beginButton = document.getElementById("beginButton");

if (beginButton) {

    beginButton.addEventListener("click", () => {

        document.querySelector(".lives").scrollIntoView({
            behavior: "smooth"
        });

    });

}


const lifeCards = document.querySelectorAll(".life-card");
const lifeReveal = document.getElementById("lifeReveal");
const lifeRevealText = document.getElementById("lifeRevealText");
const lifeRevealNumber = document.getElementById("lifeRevealNumber");
const closeLife = document.getElementById("closeLife");

const lifeTexts = {

    1: {
        number: "I",
        text: "Talvez em outra vida eu tenha passado por você numa rua qualquer. Talvez tenha olhado duas vezes. Talvez tenha sentido alguma coisa estranha sem entender o motivo. E talvez tenha ido embora sem saber que tinha acabado de passar pelo amor da minha vida."
    },

    2: {
        number: "II",
        text: "Talvez em outra nós tenhamos chegado perto. Talvez o tempo tenha sido errado, o mundo complicado demais ou simplesmente não fosse a nossa vez. Gosto de pensar que, mesmo assim, alguma parte de nós continuou procurando."
    },

    3: {
        number: "III",
        text: "Mas nesta vida... o caminho finalmente fez sentido. Você chegou. Eu cheguei. E dessa vez não fomos embora. Gosto de pensar que finalmente acertamos o caminho."
    }

};


lifeCards.forEach(card => {

    const button = card.querySelector("button");

    button.addEventListener("click", () => {

        const id = card.dataset.life;
        const data = lifeTexts[id];

        lifeRevealNumber.textContent = data.number;
        lifeRevealText.textContent = data.text;

        lifeReveal.classList.add("active");

    });

});


closeLife.addEventListener("click", () => {
    lifeReveal.classList.remove("active");
});


/* ============================================================
   LIVRO
============================================================ */

const bookCover = document.getElementById("bookCover");
const openBook = document.getElementById("openBook");
const closeBook = document.getElementById("closeBook");

openBook.addEventListener("click", () => {
    bookCover.classList.add("open");
});

closeBook.addEventListener("click", () => {
    bookCover.classList.remove("open");
});



const objects = document.querySelectorAll(".object");
const objectModal = document.getElementById("objectModal");
const objectModalText = document.getElementById("objectModalText");
const objectModalTitle = document.getElementById("objectModalTitle");
const objectModalIcon = document.getElementById("objectModalIcon");
const closeObject = document.getElementById("closeObject");

const objectData = {

    key: {
        title: "uma chave",
        icon: "⌕",
        text: "Pq eu gostaria que você sempre tivesse um lugar para voltar. E que seja do meu lado."
    },

    cup: {
        title: "Venda ",
        icon: "🧣", 
        text: "pra te comer gostoso"
    },

    flower: {
        title: "uma flor",
        icon: "❀",
        text: "Porque provavelmente eu vou te dar flores quando estivermos velhinhas. E vou  escolher as mais bonitas para você. (mas nenhuma é tão linda quanto vc"
    },

    photo: {
        title: "uma fotografia",
        icon: "📹",
        text: "Para tirar foto de eu te comendo gostoso."
    },

    ribbon: {
        title: "duas alianças",
        icon: "💍",
        text: "Duas alianças belíssimas chiquerrimas."
    },

    letter: {
        title: "um envelope",
        icon: "✉",
        text: "Para vc guardar aquelas cartas que eu não conseguiria falar olhando diretamente para você sem ficar com vergonha."
    }

};


objects.forEach(object => {

    object.addEventListener("click", () => {

        const id = object.dataset.object;
        const data = objectData[id];

        objectModalTitle.textContent = data.title;
        objectModalIcon.textContent = data.icon;
        objectModalText.textContent = data.text;

        objectModal.classList.add("active");

    });

});


closeObject.addEventListener("click", () => {
    objectModal.classList.remove("active");
});


/* ============================================================
   CASA
============================================================ */

const roomMessage = document.getElementById("roomMessage");
const roomTitle = document.getElementById("roomTitle");
const roomText = document.getElementById("roomText");
const closeRoom = document.getElementById("closeRoom");

const roomData = {

    door: {
        title: "A porta",
        text: "Você teria a chave. Sem discussão."
    },

    window: {
        title: "A janela",
        text: "Para deixar o sol entrar e você reclamar que está muito claro."
    },

    garden: {
        title: "O jardim",
        text: "Eu plantaria alguma coisa aqui. E tu teria que me lembrar de regar."
    },

    kitchen: {
        title: "A cozinha",
        text: "O lugar oficial das nossas transas, opa, de cozinhar alguma coisa juntas."
    },

    room: {
        title: "O quarto",
        text: "Nosso lugar de paz e onde você vira tigresa."
    },

    balcony: {
        title: "A varanda",
        text: "Para atar rede naqueles fins de tarde laranja ultra."
    }

};


document.querySelectorAll("[data-room]").forEach(element => {

    element.addEventListener("click", () => {

        const id = element.dataset.room;
        const data = roomData[id];

        if (!data) return;

        roomTitle.textContent = data.title;
        roomText.textContent = data.text;

        roomMessage.classList.add("active");

    });

});


closeRoom.addEventListener("click", () => {
    roomMessage.classList.remove("active");
});


/* ============================================================
   QUIZ
============================================================ */

let currentQuestion = 0;
let score = 0;

const quizQuestion = document.getElementById("quizQuestion");
const quizOptions = document.getElementById("quizOptions");
const quizProgress = document.getElementById("quizProgress");
const quizContent = document.getElementById("quizContent");
const quizResult = document.getElementById("quizResult");
const resultTitle = document.getElementById("resultTitle");
const resultText = document.getElementById("resultText");
const restartQuiz = document.getElementById("restartQuiz");


function loadQuestion() {

    const question = CONFIG.quiz[currentQuestion];

    quizProgress.textContent =
        `${String(currentQuestion + 1).padStart(2, "0")} / ${String(CONFIG.quiz.length).padStart(2, "0")}`;

    quizQuestion.textContent = question.pergunta;

    quizOptions.innerHTML = "";

    question.opcoes.forEach((option, index) => {

        const button = document.createElement("button");

        button.className = "quiz-option";
        button.textContent = option;

        button.addEventListener("click", () => {

            const buttons = quizOptions.querySelectorAll("button");

            buttons.forEach(btn => {
                btn.disabled = true;
            });

            if (index === question.correta) {

                button.classList.add("correct");
                score++;

            } else {

                button.classList.add("wrong");

                buttons[question.correta]
                    .classList.add("correct");

            }

            setTimeout(() => {

                currentQuestion++;

                if (currentQuestion >= CONFIG.quiz.length) {

                    showQuizResult();

                } else {

                    loadQuestion();

                }

            }, 850);

        });

        quizOptions.appendChild(button);

    });

}


function showQuizResult() {

    quizContent.style.display = "none";
    quizResult.classList.add("active");

    if (score <= 2) {

        resultTitle.textContent = "Precisamos conversar...";

        resultText.textContent =
            "Tudo bem. Ainda temos uma vida inteira para você estudar essa matéria.";

    } else if (score <= 4) {

        resultTitle.textContent = "Tá ficando perigoso.";

        resultText.textContent =
            "Você já sabe coisa demais sobre mim. Estou começando a desconfiar.";

    } else {

        resultTitle.textContent = "Você me conhece dimais.";

        resultText.textContent =
            "Parabéns. Oficialmente você sabe mais coisas sobre mim do que eu mesma.";

    }

}


restartQuiz.addEventListener("click", () => {

    currentQuestion = 0;
    score = 0;

    quizContent.style.display = "block";
    quizResult.classList.remove("active");

    loadQuestion();

});


loadQuestion();


/* ============================================================
   VIAGEM
============================================================ */

const destinationButtons =
    document.querySelectorAll("[data-destination]");

const destinationResult =
    document.getElementById("destinationResult");

destinationButtons.forEach(button => {

    button.addEventListener("click", () => {

        destinationButtons.forEach(btn => {
            btn.classList.remove("selected");
        });

        button.classList.add("selected");

        const destination = button.dataset.destination;

        destinationResult.textContent = destination;

        showToast(
            `Então temos um destino: ${destination} ♡`
        );

    });

});


/* ============================================================
   CARTA FINAL
============================================================ */

const finalEnvelope =
    document.getElementById("finalEnvelope");

const finalLetter =
    document.getElementById("finalLetter");

const openFinalLetter =
    document.getElementById("openFinalLetter");

const closeFinalLetter =
    document.getElementById("closeFinalLetter");


function openLetter() {
    finalLetter.classList.add("active");
}


finalEnvelope.addEventListener("click", openLetter);

openFinalLetter.addEventListener("click", openLetter);


closeFinalLetter.addEventListener("click", () => {

    finalLetter.classList.remove("active");

});


/* ============================================================
   TOAST
============================================================ */

const toast = document.getElementById("toast");

let toastTimeout;

function showToast(message) {

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimeout);

    toastTimeout = setTimeout(() => {

        toast.classList.remove("show");

    }, 2800);

}


/* ============================================================
   FECHAR MODAIS CLICANDO FORA
============================================================ */

document.addEventListener("click", (event) => {

    if (
        lifeReveal.classList.contains("active") &&
        event.target === lifeReveal
    ) {
        lifeReveal.classList.remove("active");
    }

});


/* ============================================================
   ESC FECHA ELEMENTOS
============================================================ */

document.addEventListener("keydown", (event) => {

    if (event.key !== "Escape") return;

    lifeReveal.classList.remove("active");
    objectModal.classList.remove("active");
    roomMessage.classList.remove("active");
    finalLetter.classList.remove("active");

});
