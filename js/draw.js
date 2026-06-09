const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
let paint = document.querySelector(".paint");
let eraser = document.querySelector(".eraser");
let download = document.querySelector(".download");
let coord = {
    x: 0,
    y: 0
};
let isEraser = false;
let isPaint = true;


let eraserCondition = eraser.addEventListener("click", function(){
    eraser.classList.toggle('active');
    isEraser = true;
    isPaint = false;
})
let paintCondition = paint.addEventListener("click", function(){
    isEraser = false;
    isPaint = true;
})

document.addEventListener('mousedown', start);
document.addEventListener('mouseup', stop);
document.addEventListener('resize', resize);


resize();

function start(event){
    if (isPaint){
        document.addEventListener('mousemove', draw);
        reposition(event);
    }else if (isEraser){
        document.addEventListener('mousemove', erase);
        reposition(event);
    }
}

function stop(){
    if (isPaint){
        document.removeEventListener('mousemove', draw)
    }else if (isEraser){
        document.removeEventListener('mousemove', erase)
    }
    
}

function resize(){
    ctx.canvas.width = window.innerWidth;
    ctx.canvas.height = window.innerHeight - 50;
}

function draw(event){
    ctx.beginPath();
    ctx.lineWidth = 5;
    ctx.strokeStyle = paint.value;
    ctx.lineCap = "round";
    ctx.moveTo(coord.x, coord.y);
    reposition(event);
    ctx.lineTo(coord.x, coord.y);
    ctx.stroke();
}
function erase(event){
    ctx.beginPath();
    ctx.lineWidth = 15;
    ctx.strokeStyle = "white";
    ctx.lineCap = "round";
    ctx.moveTo(coord.x, coord.y);
    reposition(event);
    ctx.lineTo(coord.x, coord.y);
    ctx.stroke();
}

function reposition(event){
    coord.x = event.clientX - canvas.offsetLeft;
    coord.y = event.clientY - canvas.offsetTop;
}

download.addEventListener("click", function(){
    ctx.globalCompositeOperation = "destination-over";
    ctx.fillStyle = "white";
    ctx.fillRect(0,0, canvas.width, canvas.height)
    
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = 'шедевр.png'; 
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    ctx.globalCompositeOperation = "source-over";
    
})