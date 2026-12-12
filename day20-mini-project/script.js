
const DEBUG = true;
const MAX_ATTEMPTS = 7;

let wins = 0;
let losses = 0;
let bestScore = Infinity;

do {

    console.log("=== NUMBER GUESSING GAME ===");
    console.log("You have " + MAX_ATTEMPTS + " attempts.");

    let secret = Math.floor(Math.random() * 100) + 1;

    if (DEBUG) {
        console.log("Secret Number:", secret);
    }

    let attempts = 0;
    let history = "";
    let won = false;
    let cancelled = false;

    while (attempts < MAX_ATTEMPTS && !won) {

        let input = prompt("Enter your guess (1 to 100):");

        if (input === null) {
            console.log("Round cancelled!");
            console.log("Secret number was: " + secret);
            cancelled = true;
            break;
        }

        let guess = Number(input);

        if (
            input.trim() === "" ||
            !Number.isInteger(guess) ||
            guess < 1 ||
            guess > 100
        ) {
            alert("Invalid input! Enter a whole number from 1 to 100.");
            continue;
        }

        attempts++;

        if (history !== "") {
            history += ", ";
        }

        history += guess;

        let difference = Math.abs(secret - guess);

        if (guess < secret) {
            console.log("Attempt " + attempts + ": " + guess + " -> Too low");
        }
        else if (guess > secret) {
            console.log("Attempt " + attempts + ": " + guess + " -> Too high");
        }
        else {
            console.log("Attempt " + attempts + ": " + guess + " -> Correct!");
            won = true;
        }

        if (!won && difference <= 10) {
            console.log("(Close!)");
        }

        if (!won && difference <= 3) {
            console.log("(Very close!)");
        }
    }

    if (won) {

        console.log("You won in " + attempts + " attempts!");
        console.log("Guesses: " + history);

        wins++;

        if (attempts < bestScore) {
            bestScore = attempts;
        }

    }
    else if (!cancelled) {

        console.log("Out of attempts. The number was " + secret);
        console.log("Guesses: " + history);

        losses++;
    }

    console.log("Best score so far: " +
        (bestScore === Infinity ? "No wins yet" : bestScore + " attempts"));

} while (confirm("Play again?"));

console.log("--- Final summary ---");
console.log(wins + " wins, " + losses + " losses");
console.log("Best score: " +
    (bestScore === Infinity ? "No wins yet" : bestScore + " attempts"));
