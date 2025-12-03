let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice")
const msg = document.querySelector("#msg")
const userScorePara = document.querySelector("#user-score")
const compScorePara = document.querySelector("#comp-score")
let resetBtn = document.querySelector("#reset-btn")

const resetGame = () => {
    userScore = 0;
    compScore = 0;
    userScorePara.innerText = userScore;
    compScorePara.innerText = compScore;
    msg.innerText = "Game starts! Start playing again 😊";
    msg.style.backgroundColor = "#081b31";
}

const genCompChoice = () => {
    const options = ["rock", "paper", "scissor"]
    const randIndex = Math.floor(Math.random()*3)
    return options[randIndex]
// math.random()
// math.random()*3 - (0-2)
// math.floor(math.random()*3) 
}

const drawGame = () => {
    console.log("game was draw.")
    msg.innerText = "Game draw - Play again"
    msg.style.backgroundColor = "blue"
}

const showWinner = (userWin , userChoice , compChoice) => {
    if (userWin){
        userScore++
        userScorePara.innerText = userScore ;
        msg.innerText = `You win! (your choice = ${userChoice}) beats (computer choice = ${compChoice})`
        msg.style.backgroundColor = "green"
    } else {
        compScore++
        compScorePara.innerText = compScore
        msg.innerText = `You loose! (computer choice = ${compChoice}) beats (your choice = ${userChoice})`
        msg.style.backgroundColor = "red"
    }
}

const playGame = (userChoice) => {
    console.log("user choice = ",userChoice)
    // generate computer choice 
    const compChoice = genCompChoice()
    console.log("computer choice = ",compChoice)

    if(userChoice === compChoice){
        // draw game 
        drawGame() ;
    } else {
        let userWin = true 
        if(userChoice=== "rock"){
            // scissor , paper
            userWin = compChoice === "paper" ? false : true; 
        } else if (userChoice === "paper") {
            // rock , scissor 
            userWin = compChoice === "scissor" ? false : true;
        } else {
            // rock , paper
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner (userWin , userChoice , compChoice)
    }
}

choices.forEach((choice) =>{
    choice.addEventListener("click",() =>{
        const userChoice = choice.getAttribute("id")
        playGame(userChoice)
    })
})    


resetBtn.addEventListener("click",resetGame)