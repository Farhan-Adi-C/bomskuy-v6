let canvas = document.getElementById("canvas");
let canvasWidth = 1000;
let canvasHeight = 600;
let blockSize = canvasHeight / 9;
canvas.width = canvasWidth;
canvas.height = canvasHeight;
let ctx = canvas.getContext("2d");
canvas.style.backgroundColor = "gray";
let row = 9;
let col = 11;


    let stones = [];
    let roads= [];
    let walls= [];
    let dogs = [];
    let char;


let maps = [
    "XXXXXXXXXXX",
    "Xp        X",
    "X X X X X X",
    "X         X",
    "X X X X X X",
    "X         X",
    "X X X X X X",
    "X         X",
    "XXXXXXXXXXX"
]

let backgroundImg = new Image();
backgroundImg.src = "./img/background.jpg";
let bombImage = new Image();
bombImage.src = "./img/bomb.png";
let charDownImg = new Image();
charDownImg.src = "./img/char_down.png";
let charLeftImg = new Image();
charLeftImg.src = "./img/char_left.png";
let charRightImg = new Image()
charRightImg.src = "./img/char_right.png";
let charUpImg = new Image();
charUpImg.src = "./img/char_up.png";
let dogDownImg = new Image();
dogDownImg.src = "./img/dog_down.png";
let dogLeftImg = new Image();
dogLeftImg.src = "./img/dog_left.png";
let dogRightImg = new Image();
dogRightImg.src = "./img/dog_right.png";
let dogUpImg = new Image();
dogUpImg.src = "./img/dog_up.png";
let explosionImg = new Image();
explosionImg.src = "./img/duar.jpg";
let heartImg = new Image();
heartImg.src= "./img/heart_indicator.png";
let heartItemImg = new Image();
heartItemImg.src = "./img/heart.png";
let iceItemImg = new Image()
iceItemImg.src = "./img/ice.png";
let logoWhiteImg = new Image();
logoWhiteImg.src = "./img/logo_white.png";
let tntImg = new Image();
tntImg.src = "./img/tnt.png";
let wallCrackImg = new Image();
wallCrackImg.src = "./img/wall_crack.png";
let wallImg = new Image();
wallImg.src = "./img/wall.png";

window.onload = () => {
    setMap();
    update();
    console.log(stones);
    console.log(maps[0][0]);
    
    
}


function update() {
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    drawMap();
    draw();
    requestAnimationFrame(update)
}


function setMap() {
    for(let i = 0; i < maps.length; i++) {
        for(let j = 0; j < maps[i].length; j++) {
           
            let value = maps[i][j];
            

            if(value == "X") {
                stones.push(new Block(null, j * blockSize, i * blockSize, blockSize, blockSize))
            }
            if(value == " ") {
                roads.push(new Block(null, j * blockSize, i * blockSize, blockSize, blockSize));
            }
            if(value == "p") {
                char = new Block(charDownImg, j * blockSize + 5, i * blockSize + 5,   blockSize - 10, blockSize -10);
            }
        }
    }

    for(let i = 0; i < roads.length; i++) {
        // let randomX = Math.floor(Math.random() *  )
    }
}

function drawMap() {
    ctx.drawImage(backgroundImg, 0, 0, blockSize * 11, blockSize * 9);
}

function draw() {

    ctx.drawImage(char.image, char.x, char.y, char.width, char.height);
}


class Block {
    constructor(image, x, y, width, height) {
        this.image = image;
        this.x = x;
        this.y = y; 
        this.width = width;
        this.height = height;
        this.velocityX = 0;
        this.velocityY = 0;
        this.direction = "D";
    }


}

