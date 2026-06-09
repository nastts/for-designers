const myQuestions = [
    {
        question: "В чем разница между null и undefined?",

        answers: {
            a: "null используется только в массивах",
            b: "Это полностью одинаковые значения",
            c: "undefined — отсутствие присвоенного значения, null — намеренное отсутствие значения",
            d: "undefined используется только для строк"
        },

        correctAnswer: "c"
    },

    {
        question: 'Для чего используется оператор "&&"?',

        answers: {
            a: "Для объединения строк",
            b: "Для проверки, что оба условия true",
            c: "Для создания функции",
            d: "Для присвоения значения"
        },

        correctAnswer: "b"
    },

    {
        question: 'Для чего используется оператор "||"?',

        answers: {
            a: "Для проверки, что хотя бы одно условие true",
            b: "Для деления чисел",
            c: "Для создания объекта",
            d: "Для удаления элемента"
        },

        correctAnswer: "a"
    },

    {
        question: "Является ли использование унарного плюса (+) самым быстрым способом преобразования строки в число?",

        answers: {
            a: "Нет, это вообще не работает",
            b: "Да, но разница обычно незначительна",
            c: "Только в Python",
            d: "Только для массивов"
        },

        correctAnswer: "b"
    },

    {
        question: "Что такое DOM?",

        answers: {
            a: "JavaScript библиотека",
            b: "База данных браузера",
            c: "Модель документа HTML-страницы",
            d: "CSS-фреймворк"
        },

        correctAnswer: "c"
    },

    {
        question: "Что такое распространение события (Event Propagation)?",

        answers: {
            a: "Процесс удаления события",
            b: "Процесс перемещения события по элементам страницы",
            c: "Создание нового события",
            d: "Скрытие элемента"
        },

        correctAnswer: "b"
    },

    {
        question: "Что такое всплытие события (Event Bubbling)?",

        answers: {
            a: "Когда событие поднимается от дочернего элемента к родителям",
            b: "Когда событие удаляется",
            c: "Когда событие работает только на body",
            d: "Когда событие идет сверху вниз"
        },

        correctAnswer: "a"
    },

    {
        question: "Что такое погружение события (Event Capturing)?",

        answers: {
            a: "Удаление события",
            b: "Когда событие идет от родителя к дочернему элементу",
            c: "Создание события мыши",
            d: "Проверка условий"
        },

        correctAnswer: "b"
    },

    {
        question: "В чем разница между event.preventDefault() и event.stopPropagation()?",

        answers: {
            a: "Методы полностью одинаковые",
            b: "preventDefault() останавливает действие браузера, stopPropagation() останавливает распространение события",
            c: "stopPropagation() удаляет HTML",
            d: "preventDefault() удаляет событие"
        },

        correctAnswer: "b"
    },

    {
        question: "Как узнать об использовании метода event.preventDefault()?",

        answers: {
            a: "С помощью event.defaultPrevented",
            b: "С помощью event.stopped",
            c: "С помощью event.cancel",
            d: "С помощью event.target"
        },

        correctAnswer: "a"
    }
];

let quizContainer = document.getElementById('quiz');
let resultsContainer = document.getElementById('result');
let submitButton = document.getElementById('submit');


function GenerateQuiz(questions, quizContainer, resultsContainer, submitButton){

    function ShowQuestions(questions, quizContainer){

        let output = [];
        let answers;

        for (let i = 0; i < questions.length; i++){
            answers = [];
            for(letter in questions[i].answers){
                answers.push(
                    '<label>' 
                    + '<input type="radio" name="question'+i+'" value="'+letter+'" >'
                    + letter + ': '
                    + questions[i].answers[letter]
                    + '</label>'
                )
            }

            output.push(
                '<div class="question">' + questions[i].question + '</div>'
                + '<div class="answers">' + answers.join('') + '</div>'
            )
        }
        quizContainer.innerHTML = output.join('');
    }
    
    function ShowResult(questions, quizContainer, resultsContainer){
        let answers = document.querySelectorAll(".answers");
        let score = 0;
        let userAnswer = "";

        for (let i = 0; i < myQuestions.length; i++){
            userAnswer = (answers[i].querySelector('input[name=question'+i+']:checked')||{}).value;
            if (questions[i].correctAnswer === userAnswer){
                score ++;
                answers[i].style.color = "green"
            }else{
                answers[i].style.color = "red"
            }
        }

        resultsContainer.innerHTML = "result:"  + score;
    }
    ShowQuestions(questions, quizContainer);

    submitButton.addEventListener("click", function(){
        ShowResult(questions, quizContainer, resultsContainer)
    })
}

GenerateQuiz(myQuestions, quizContainer, resultsContainer, submitButton);

let menu = document.querySelector(".menu");
window.addEventListener("load", () => {
    menu.classList.remove("preload");
    menu.classList.add("loaded");
});