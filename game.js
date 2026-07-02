document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("playerName").innerText =
        localStorage.getItem("name");
});
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

let currentPlayer = "X";
let gameActive = true;

const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

cells.forEach((cell,index)=>{
    cell.addEventListener("click",()=>cellClick(cell,index));
});

function cellClick(cell,index){

    if(cell.textContent !== "" || !gameActive){
        return;
    }

    cell.textContent = currentPlayer;

    if(currentPlayer === "X"){
        cell.classList.add("x");
    }else{
        cell.classList.add("o");
    }

    checkWinner();

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    if(gameActive){
        statusText.textContent = `Player ${currentPlayer} Turn`;
    }
}

function checkWinner(){

    let winnerFound = false;

    winPatterns.forEach(pattern=>{

        const a = cells[pattern[0]].textContent;
        const b = cells[pattern[1]].textContent;
        const c = cells[pattern[2]].textContent;

        if(a === "" || b === "" || c === ""){
            return;
        }

        if(a === b && b === c){

            winnerFound = true;
            gameActive = false;

            pattern.forEach(index=>{
                cells[index].classList.add("win");
            });

            localStorage.setItem("winner", a);

            setTimeout(()=>{
                window.location.href = "result.html";
            },1500);
        }
    });

    if(winnerFound) return;

    let draw = true;

    cells.forEach(cell=>{
        if(cell.textContent === ""){
            draw = false;
        }
    });

    if(draw){
        localStorage.setItem("winner","Draw");

        setTimeout(()=>{
            window.location.href = "result.html";
        },1000);
    }
}

function resetGame(){

    currentPlayer = "X";
    gameActive = true;

    statusText.textContent = "Player X Turn";

    cells.forEach(cell=>{
        cell.textContent = "";
        cell.classList.remove("x","o","win");
    });
}

function logout(){
    localStorage.clear();
    window.location.href = "index.html";
}