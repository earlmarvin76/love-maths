// Wait for the DOM to finish loading before running the game
// Get the button elements and add event listeners to them

document.addEventListener("DOMContentLoaded", function() {
    let buttons = document.getElementsByTagName("button");
    let submitButton = document.getElementById("submit-answer");

    for (let button of buttons) {
        button.addEventListener("click", function() {
            if (this.getAttribute("data-type") !== "submit") {
                let gameType = this.getAttribute("data-type");
                alert(`You clicked ${gameType}`);
            }
        });
    }

    submitButton.addEventListener("click", function() {
        alert("You clicked Submit!");
    });
});
