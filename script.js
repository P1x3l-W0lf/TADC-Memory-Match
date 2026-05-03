const possibleTiles = ["jax", "ragatha", "pomni", "gangle", "zooble", "kinger", "caine", "bubble", "ribbit", "gummigoo", "kaufmo"]
let tiles = [];
let time = 60;
let selectedTileCount = 0;
let selectedTileIndexes = [];

function reset(){
    document.getElementById("countdown").style.display = "flex";
    const countdown = setInterval(() => {
        document.getElementById("countdownNum").innerHTML--;
        if(document.getElementById("countdownNum").innerHTML === "1"){
            document.getElementById("sec").innerText = "second"
        } else if(Number(document.getElementById("countdownNum").innerHTML) < 0){
            clearInterval(countdown);

            location.reload();
        } else {
            document.getElementById("sec").innerText = "seconds";
        }
    },1000)
}

function setup(){
    for(let i = 0; i < 8; i++){
        let newTile;
        do{newTile = possibleTiles[Math.floor(Math.random() * possibleTiles.length)];} while(tiles.includes(newTile));
        tiles.push(newTile);
    }

    tiles = tiles.concat(tiles); // duplicates array items
    tiles.sort(() => Math.random() - 0.5); // shuffles array

    for(let i = 0; i < tiles.length; i++){
        const card = document.getElementById("b" + i.toString());
        card.style.backgroundImage = `url(images/${tiles[i]}.webp)`;
        document.getElementById(i).style.transition = "transform 1.5s";
    }

    document.getElementById("countdown").style.display = "none";
    document.getElementById("timeLabel").innerHTML = "Time Left:";
    const timer = setInterval(() => {
        time--;
        if (time <= 0){
            clearInterval(timer);
            document.getElementById("time").innerHTML = null;
            document.getElementById("timeLabel").innerHTML = "Time's Up!";
            reset();
        } else if(document.getElementById("score").innerHTML === "8/8"){
            clearInterval(timer);
            document.getElementById("time").innerHTML = null;
            document.getElementById("timeLabel").innerHTML = `You won with ${time} seconds left!`;
            reset();
        } else {
            if (time === 1) {
                document.getElementById("time").innerHTML = "1 second";
            }
            document.getElementById("time").innerHTML = `${time} seconds`;
        }
    }, 1000);
}

function pick(index){
    const card = document.getElementById(index.toString());
    if (selectedTileCount < 2) {
        card.classList.add("flip");
        selectedTileCount++;
        selectedTileIndexes.push(index);

        if (selectedTileCount === 2) {
                if (tiles[selectedTileIndexes[0]] === tiles[selectedTileIndexes[1]]) {
                    selectedTileCount = 0;
                    selectedTileIndexes = [];
                    document.getElementById("score").innerHTML = (Number(document.getElementById("score").innerHTML[0]) + 1).toString()+"/8";
                } else if (tiles[selectedTileIndexes[0]] !== tiles[selectedTileIndexes[1]]) {
                    setTimeout(() => {
                    document.getElementById(selectedTileIndexes[0]).classList.remove("flip");
                    document.getElementById(selectedTileIndexes[1]).classList.remove("flip");

                    selectedTileCount = 0;
                    selectedTileIndexes = [];
                    }, 1200);
            }
        }
    }
}


setup();