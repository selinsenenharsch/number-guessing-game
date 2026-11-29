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
