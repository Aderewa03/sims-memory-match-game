var errors = 0;
var cardList = ["Avery", "Zoey", "Quinn", "Kira", "Monaleo", "Alabama", "Dream", "Isis", "Rayne", "Wendy"];

var cardSet;
var board = [];
var rows = 4;
var columns = 5;

var card1Selected;
var card2Selected;

var time = 0;
var timerInterval;

window.onload = function(){
    shuffleCards();
    startGame();
}

function shuffleCards(){
     cardSet = cardList.concat(cardList);
     console.log(cardSet)

     //shuffle
     for (let i = 0; i < cardSet.length; i++){
        let j = Math.floor(Math.random() * cardSet.length);//get random index

        //swap
        let temp = cardSet[i];
        cardSet[i] = cardSet[j]
        cardSet[j] = temp;
     }
     console.log(cardSet);
}

function startGame(){

    timerInterval = setInterval(() => {
        time++;
        document.getElementById("timer").innerText = time;
    }, 1000);

    //arrange 4 by 5 board
    for (let r = 0; r < rows; r++){
        let row = [];
        for (let c = 0; c < columns; c++){
            let cardImg = cardSet.pop();
            row.push(cardImg);

            let card = document.createElement("img");
            card.id = r.toString() + "-" + c.toString();
            card.src = cardImg + ".jpg";
            card.classList.add("card");
            card.addEventListener("click", selectCard);
            document.getElementById("board").append(card);
        }

        board.push(row);
    }
    console.log(board);
    setTimeout(hideCards, 2000);
}

function hideCards(){
    for (let r = 0; r < rows; r++){
        for ( let c = 0; c < columns; c++){
            let card = document.getElementById(r.toString() + "-" + c.toString());
            card.src = "back.png";
        }
    }
}

function selectCard() {
    if (this.src.includes("back")) {
        if (card1Selected && card2Selected) return; // prevent third click while comparing

        if (!card1Selected) {
            card1Selected = this;
            let [r, c] = card1Selected.id.split("-").map(Number);
            card1Selected.src = board[r][c] + ".jpg";
        } else if (!card2Selected && this !== card1Selected) {
            card2Selected = this;
            let [r, c] = card2Selected.id.split("-").map(Number);
            card2Selected.src = board[r][c] + ".jpg";
            setTimeout(update, 1000);
        }
    }
}

function update(){
    if (card1Selected.src != card2Selected.src){
        card1Selected.src = "back.png";
        card2Selected.src = "back.png";
        errors += 1;
        document.getElementById("errors").innerText = errors;
    }

    card1Selected = null;
    card2Selected = null;

    checkWin(); //check if game is complete
}

// Check for completion
function checkWin() {
  const allCards = document.querySelectorAll(".card");
  const allMatched = [...allCards].every(card => !card.src.includes("back"));
  
  if (allMatched) {
    clearInterval(timerInterval);
    document.getElementById("completion-popup").style.display = "flex";
  }
}

function showCompletionPopup() {
  const popup = document.getElementById("completion-popup");
  popup.style.display = "flex";
}


//Replay button
document.getElementById("play-again").addEventListener("click", () => {
  location.reload();
});

