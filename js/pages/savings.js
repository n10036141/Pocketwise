const savingsForm = document.querySelector("#savings-form");
const goalsList = document.querySelector("#goals-list");
const goalError = document.querySelector("#goal-error");

// Get saved goals from localStorage
let goals = JSON.parse(localStorage.getItem("savingsGoals")) || [];

// Display savings goals
function displayGoals() {
    goalsList.innerHTML = "";

    goals.forEach(function (goal, index) {
        const percentage = Math.min(
            (goal.saved / goal.amount) * 100,
            100
        );

        const goalCard = document.createElement("article");
        goalCard.classList.add("goal-card");

        const heading = document.createElement("h3");
        heading.textContent = goal.name;

        const target = document.createElement("p");
        target.textContent = "Target Amount: $" + goal.amount.toFixed(2);

        const saved = document.createElement("p");
        saved.textContent = "Already Saved: $" + goal.saved.toFixed(2);

        const progressBar = document.createElement("div");
        progressBar.classList.add("progress-bar");

        const progressFill = document.createElement("div");
        progressFill.classList.add("progress-fill");
        progressFill.style.width = percentage + "%";

        progressBar.appendChild(progressFill);

        const progressText = document.createElement("p");
        progressText.textContent = Math.round(percentage) + "% Completed";

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete Goal";

        deleteButton.addEventListener("click", function () {
            goals.splice(index, 1);

            localStorage.setItem("savingsGoals", JSON.stringify(goals));

            displayGoals();
        });

        goalCard.appendChild(heading);
        goalCard.appendChild(target);
        goalCard.appendChild(saved);
        goalCard.appendChild(progressBar);
        goalCard.appendChild(progressText);
        goalCard.appendChild(deleteButton);

        goalsList.appendChild(goalCard);
    });
}

// Create a new savings goal
if (savingsForm && goalsList) {
    savingsForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const goalName = document.querySelector("#goal-name").value.trim();
        const goalAmount = Number(document.querySelector("#goal-amount").value);
        const savedAmount = Number(document.querySelector("#saved-amount").value);

        if (goalName === "") {
            goalError.textContent = "Please enter a goal name.";
        } else if (goalAmount <= 0) {
            goalError.textContent = "Please enter a valid target amount.";
        } else if (savedAmount < 0 || savedAmount > goalAmount) {
            goalError.textContent = "Saved amount must be between zero and the target amount.";
        } else {
            const newGoal = {
                name: goalName,
                amount: goalAmount,
                saved: savedAmount
            };

            goals.push(newGoal);

            localStorage.setItem("savingsGoals", JSON.stringify(goals));

            goalError.textContent = "";
            savingsForm.reset();

            displayGoals();
        }
    });

    // Display previously saved goals
    displayGoals();
}
