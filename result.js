const winnerText = document.getElementById("winner");

const winner = localStorage.getItem("winner");

if(winner === "Draw"){
    winnerText.innerHTML = "🤝 Match Draw!";
}
else{
    winnerText.innerHTML = "🏆 Winner : " + winner;
}

function playAgain(){

    localStorage.removeItem("winner");

    window.location.href = "game.html";
}

function logout(){

    localStorage.clear();

    window.location.href = "index.html";
}