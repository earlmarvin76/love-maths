// Wait for the DOM to finish loading before starting the game
if (!window.loveMathsInitialized) {
    window.loveMathsInitialized = true;

    function initializeGame() {
        document.addEventListener("click", handleButtonClick);
        runGame("addition");
    }

    function handleButtonClick(event) {
        let button = event.target.closest("button");

        if (!button) {
            return;
        }

        if (button.getAttribute("data-type") === "submit") {
            checkAnswer();
        } else {
            let gameType = button.getAttribute("data-type");
            runGame(gameType);
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initializeGame, { once: true });
    } else {
        initializeGame();
    }
}

document.getElementById("answer-box").addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            checkAnswer();
        }
    });

/**
 * The main game "loop", called when the script is first loaded
 * and after the user's answer has been processed
 */
function runGame(gameType) {
    document.getElementById("answer-box").value = "";
    document.getElementById("answer-box").focus();

    // Creates two random numbers between 1 and 25
    let num1 = Math.floor(Math.random() * 25) + 1;
    let num2 = Math.floor(Math.random() * 25) + 1;

    if(gameType === "addition") {
        displayAdditionQuestion(num1, num2);
    }else if(gameType === "subtraction") {
        displaySubtractQuestion(num1, num2);
    }else if(gameType === "multiplication") {
        displayMultiplyQuestion(num1, num2);
    }else if(gameType === "division") {
        displayDivideQuestion(num1, num2);
    }else {
        alert(`Unknown game type: ${gameType}`);
        throw `Unknown game type: ${gameType}. Aborting!`;
    }
}
/**
 * Checks the answer agaist the first element in
 * the returned calculateCorrectAnswer array
 */
function checkAnswer() {

    let userAnswer = parseInt(document.getElementById("answer-box").value);
    let calculatedAnswer = calculateCorrectAnswer();
    let isCorrect = userAnswer === calculatedAnswer[0];

    if (isCorrect) {
        incrementScore();
        alert("Hey! You got it right! :D");
    } else {
        incrementWrongAnswer();
        alert(`Awwww.... you answered ${userAnswer}. The correct answer was ${calculatedAnswer[0]}!`);
    }

    runGame(calculatedAnswer[1]);

}

/**
 * Gets the operands (the numbers) and the operator (plus, minus etc)
 * directly from the dom, and returns the correct answer.
 */
function calculateCorrectAnswer() {

    let operand1 = parseInt(document.getElementById('operand1').innerText);
    let operand2 = parseInt(document.getElementById('operand2').innerText);
    let operator = document.getElementById("operator").innerText;

    if (operator === "+") {
        return [operand1 + operand2, "addition"];
    } else if (operator === "-") {
        return [operand1 - operand2, "subtraction"];
    } else if (operator === "x") {
        return [operand2 * operand1, "multiplication"];
    } else if (operator === "/") {
        return [operand1 / operand2, "division"];
    } else {
        alert(`Unimplemented operator ${operator}`);
        throw `Unimplemented operator ${operator}. Aborting!`;
    }

}

/**
 * Gets the current score from the DOM and increments it by 1
 */

function incrementScore() {

    let oldScore = parseInt(document.getElementById("score").innerText);
    document.getElementById("score").innerText = ++oldScore;

}

/**
 * Gets the current tally of incorrect answers from the DOM and increments it by 1
 */
function incrementWrongAnswer() {

    let oldScore = parseInt(document.getElementById("incorrect").innerText);
    document.getElementById("incorrect").innerText = ++oldScore;
    
}

function displayAdditionQuestion(operand1, operand2) {

    document.getElementById('operand1').textContent = operand1;
    document.getElementById('operand2').textContent = operand2;
    document.getElementById('operator').textContent = "+";
    
}



function displaySubtractQuestion(operand1, operand2) {
document.getElementById('operand1').textContent = operand1 > operand2 ? operand1 : operand2;
    document.getElementById('operand2').textContent = operand1 > operand2 ? operand2 : operand1;
    document.getElementById('operator').textContent = "-";
}

function displayMultiplyQuestion(operand1, operand2) {
    document.getElementById('operand1').textContent = operand1;
    document.getElementById('operand2').textContent = operand2;
    document.getElementById('operator').textContent = "x";
}
function displayDivideQuestion(operand1, operand2) {
    let dividend = operand1 > operand2 ? operand1 : operand2;
    let divisor = operand1 > operand2 ? operand2 : operand1;

    dividend = dividend - (dividend % divisor);
    if (dividend === 0) {
        dividend = divisor;
    }

    document.getElementById('operand1').textContent = dividend;
    document.getElementById('operand2').textContent = divisor;
    document.getElementById('operator').textContent = "/";
}