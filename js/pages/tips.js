// Get HTML Elements
const saveButtons = document.querySelectorAll(".save-tip");
const tipForm = document.querySelector("#tip-form");
const tipCategory = document.querySelector("#tip-category");
const tipDescription = document.querySelector("#tip-description");
const tipError = document.querySelector("#tip-error");
const tipSuccess = document.querySelector("#tip-success");
const favouriteList = document.querySelector("#favourite-list");
const personalTips = document.querySelector("#personal-tips");
const weeklyChallenge = document.querySelector("#weekly-challenge");
const challengeMessage = document.querySelector("#challenge-message");
const savingTasks = document.querySelectorAll(".saving-task");
const checklistMessage = document.querySelector("#checklist-message");

// Get Saved Data
function getSavedData(key) {
    try {
        const data = JSON.parse(localStorage.getItem(key)) || [];
        return Array.isArray(data) ? data : [];
    } catch (error) {
        return [];
    }
}

// Load Favourite Tips
let favorites = getSavedData("favoriteTips");

// Load Personal Tips
let myTips = getSavedData("mySavingTips");

// Load Checklist
let completedTasks = getSavedData("completedTasks");

// 1. Save Favourite Tips
function displayFavoriteButtons() {
    saveButtons.forEach(function (button) {
        const tip = button.dataset.tip;
        if (favorites.includes(tip)) {
            button.textContent = "Remove Favorite";
        } else {
            button.textContent = "Save Tip";
        }
    });
}
saveButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const tip = button.dataset.tip;
        if (favorites.includes(tip)) {
            favorites = favorites.filter(function (item) {
                return item !== tip;
            });
        } else {
            favorites.push(tip);
        }
        localStorage.setItem("favoriteTips",
            JSON.stringify(favorites)
        );
        displayFavoriteButtons();
        displayFavorites();
    });
});

// Display Favourite Tips
function displayFavorites() {
    favouriteList.innerHTML = "";
    if (favorites.length === 0) {
        favouriteList.textContent = "No favourite tips saved yet.";
        return;
    }
    favorites.forEach(function (tip) {
        const article = document.createElement("article");
        const heading = document.createElement("h3");
        heading.textContent = tip;
        const button = document.createElement("button");
        button.textContent = "Remove Favorite";
        button.addEventListener("click", function () {
            favorites = favorites.filter(function (item) {
                return item !== tip;
            });
            localStorage.setItem("favoriteTips",
                JSON.stringify(favorites)
            );
            displayFavoriteButtons();
            displayFavorites();
        });
        article.appendChild(heading);
        article.appendChild(button);
        favouriteList.appendChild(article);
    });
}

// 2. Add Your Own Saving Tip
if (tipForm) {
    tipForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const category = tipCategory.value;
        const description = tipDescription.value.trim();

        // Validate User Input
        if (category === "") {
            tipError.textContent = "Please select a category.";
            tipSuccess.textContent = "";
            return;
        }
        if (description.length < 10) {
            tipError.textContent = "Please enter a tip with at least 10 characters.";
            tipSuccess.textContent = "";
            return;
        }

        // Create New Tip
        const newTip = {
            category: category,
            description: description
        };
        myTips.push(newTip);

        // Save Tip in localStorage
        localStorage.setItem("mySavingTips",
            JSON.stringify(myTips)
        );

        tipError.textContent = "";
        tipSuccess.textContent ="Your saving tip has been added successfully!";
        tipForm.reset();
        displayPersonalTips();
    });
}
// Display Personal Tips
function displayPersonalTips() {
    personalTips.innerHTML = "";
    if (myTips.length === 0) {
        personalTips.textContent = "No personal tips added yet.";
        return;
    }
    myTips.forEach(function (tip, index) {
        const article = document.createElement("article");
        const heading = document.createElement("h3");
        heading.textContent = tip.category;
        const description = document.createElement("p");
        description.textContent = tip.description;
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete Tip";
        deleteButton.addEventListener("click", function () {
            myTips.splice(index, 1);
            localStorage.setItem(
                "mySavingTips",
                JSON.stringify(myTips)
            );
            displayPersonalTips();
        });
        article.appendChild(heading);
        article.appendChild(description);
        article.appendChild(deleteButton);
        personalTips.appendChild(article);
    });
}
// 3. Weekly Saving Challenge
if (weeklyChallenge) {
    const challengeCompleted =
        localStorage.getItem("weeklyChallenge") === "true";
    weeklyChallenge.checked = challengeCompleted;
    if (challengeCompleted) {
        challengeMessage.textContent ="Congratulations! You completed this week's challenge.";
    }
    weeklyChallenge.addEventListener("change", function () {
        localStorage.setItem(
            "weeklyChallenge",
            weeklyChallenge.checked
        );
        if (weeklyChallenge.checked) {
            challengeMessage.textContent = "Congratulations! You completed this week's challenge!";
        } else {
            challengeMessage.textContent = "Keep going! You can complete this challenge.";
        }
    });
}

// 4. Saving Checklist
savingTasks.forEach(function (task) {
    task.checked = completedTasks.includes(task.value);
    task.addEventListener("change", function () {
        if (task.checked) {
            if (!completedTasks.includes(task.value)) {
                completedTasks.push(task.value);
            }
        } else {
            completedTasks = completedTasks.filter(function (item) {
                return item !== task.value;
            });
        }
        localStorage.setItem(
            "completedTasks",
            JSON.stringify(completedTasks)
        );
        checklistMessage.textContent =
            completedTasks.length + " of " +
            savingTasks.length + " tasks completed.";
    });
});

// Initial Display
displayFavoriteButtons();
displayFavorites();
displayPersonalTips();
checklistMessage.textContent = completedTasks.length + " of " + savingTasks.length + " tasks completed.";
