let numOption = 6;
let colors = [];
let pickedColor;
let option = document.querySelectorAll('.option');
let colorDisplay = document.querySelector('#colorDisplay');
let message = document.querySelector('#message');
let reset = document.querySelector('#reset');
let main = document.querySelector('.main');
let score = 0;
let scoreHtml = document.querySelector('.score');



init()

function init(){
    SetupOptions();
    Reset();
}

function SetupOptions(){
    for (let i = 0; i < option.length; i++){
        option[i].addEventListener("click", function(){
            let clickedColor = this.style.background
            if(pickedColor === clickedColor){
                message.textContent = "Correct"
                reset.style.display = 'inline';
                score += 1
                scoreHtml.textContent = "Score: " + score
                ChangeColors(pickedColor)
            }else{
                this.style.background = "white";
                message.textContent = "Incorrect"
                score -= 1
                scoreHtml.textContent = "Score: " + score
            }
        })
    }
}

function Reset(){
    colors = GenerateColors(numOption);
    pickedColor = PickColor();
    reset.style.display = 'none';
    message.textContent = ""
    colorDisplay.textContent = pickedColor;
    for (let i = 0; i < option.length; i++){
        if (option[i]){
            option[i].style.display = "block";
            option[i].style.background = colors[i];
        }else{
            option[i].style.display = "none";
        }
    }
}

reset.addEventListener('click', function(){
    Reset()
})


function RandomColor(){
    let r = Math.floor(Math.random() * 256)
    let g = Math.floor(Math.random() * 256)
    let b = Math.floor(Math.random() * 256)

    return "rgb(" + r + ", " + g + ", " + b + ")"
}

function GenerateColors(num){
    var arr = [];
    for(let i = 0; i < num; i++){
        arr.push(RandomColor())
    }
    return arr;
}

function PickColor(){
    let random = Math.floor(Math.random() * colors.length)
    return colors[random];
}

function ChangeColors(color){
    for (let i = 0; i < option.length; i++){
       option[i].style.background = color; 
    }
}



window.addEventListener("load", () => {
    main.classList.remove("preload");
    main.classList.add("loaded");
});