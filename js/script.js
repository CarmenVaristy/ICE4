document.addEventListener('DOMContentLoaded', () => {
    let randomNumber = Math.floor(Math.random() * 10) + 1;

    const guessInput = document.getElementById('guessInput');
    const guessBtn = document.getElementById('guessBtn');
    const result = document.getElementById('result');
    const resetBtn = document.getElementById('resetBtn');

    function checkGuess() {
        const guess = Number(guessInput.value);
        if (!guess || guess < 1 || guess > 10) {
            result.textContent = '❌ Enter a number between 1 and 10!';
            result.style.color = '#ff4081';
        } else if (guess === randomNumber) {
            result.textContent = `🎉 Correct! The number was ${randomNumber}.`;
            result.style.color = '#4caf50';
            guessBtn.disabled = true;
        } else if (guess < randomNumber) {
            result.textContent = '⬆ Too low!';
            result.style.color = '#ff9800';
        } else {
            result.textContent = '⬇ Too high!';
            result.style.color = '#ff9800';
        }
    }

    guessBtn.addEventListener('click', checkGuess);

    guessInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') checkGuess();
    });

    resetBtn.addEventListener('click', () => {
        randomNumber = Math.floor(Math.random() * 10) + 1;
        guessBtn.disabled = false;
        result.textContent = '';
        guessInput.value = '';
        guessInput.focus();
    });
});
