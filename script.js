let game = {
    secretNumber: Math.floor(Math.random() * 10) + 1,
    maxGuesses: 3,
    currentGuesses: 0,
    
    makeGuess(guess) {
  if (this.currentGuesses >= this.maxGuesses) {
    return "No more guesses left! Game over.";
  }
 
  this.currentGuesses++;
 
  if (guess === this.secretNumber) {
    return "Congratulations! You guessed the secret number.";
  } else if (guess > this.secretNumber) {
    return "Too high! Try again.";
  } else {
    return "Too low! Try again.";
  }
}
};

const guessInput = document.getElementById("guess-input");
const guessButton = document.getElementById("guess-btn");
const message = document.getElementById("message");

guessButton.addEventListener("click", () => {
  if (guessInput.value === "") {
    message.textContent = "Enter a number between 1 and 10.";
    return;
  }

  const userGuess = Number(guessInput.value);
  const result = game.makeGuess(userGuess);
  message.textContent = result;
});