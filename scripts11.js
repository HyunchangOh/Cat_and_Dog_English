document.addEventListener("DOMContentLoaded", function() {
    const choices = document.querySelectorAll('.choice');
    const checkButton = document.getElementById('check-button');
    const message = document.getElementById('message');

    checkButton.addEventListener('click', function() {
        let correctAnswer = 'C'; // Change this to the correct answer (A, B, C, or D)
        let selectedAnswer = null;

        // Find the selected answer
        choices.forEach(choice => {
            const radio = choice.querySelector('input[type="radio"]');
            if (radio.checked) {
                selectedAnswer = radio.value;
            }
        });

        // Check if an answer is selected
        if (!selectedAnswer) {
            showMessage("Please select an answer.", "red");
            return;
        }

        // Check if the selected answer is correct
        if (selectedAnswer === correctAnswer) {
            showMessage("Congratulations! Moving on to the next one in 2 seconds...", "green");
            setTimeout(function() {
                window.location.href = "index13.html"; // Redirect after 2 seconds
            }, 2000);
        } else {
            showMessage("Although machine learning models can learn that cats and dogs are different in some way, they cannot learn the words 'cat' or 'dog' if they are not labeled.", "red");
            // Deactivate the selected wrong answer
            choices.forEach(choice => {
                const radio = choice.querySelector('input[type="radio"]');
                if (radio.checked) {
                    choice.classList.add('deactivated');
                }
            });

            // Disable the check button temporarily
            checkButton.disabled = true;
            setTimeout(function() {
                checkButton.disabled = false;
            }, 200);
        }
    });

    function showMessage(text, color) {
        message.textContent = text;
        message.style.color = color;
        message.classList.remove('hidden');
    }
});
