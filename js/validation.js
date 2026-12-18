const savingsForm = document.querySelector("#savings-form");

if (savingsForm) {
    savingsForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const goalName = document.querySelector("#goal-name").value.trim();
        const goalAmount = Number(document.querySelector("#goal-amount").value);
        const savedAmount = Number(document.querySelector("#saved-amount").value);
        const errorMessage = document.querySelector("#goal-error");

        if (goalName === "") {
            errorMessage.textContent = "Please enter a goal name.";
        } else if (goalAmount <= 0) {
            errorMessage.textContent = "Please enter a valid target amount.";
        } else if (savedAmount < 0 || savedAmount > goalAmount) {
            errorMessage.textContent = "Saved amount must be between zero and the target amount.";
        } else {
            errorMessage.textContent = "Your savings goal is valid!";
            errorMessage.classList.add("success-message");
        }
    });
}