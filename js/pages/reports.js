
// Get HTML Elements

const incomeDisplay = document.querySelector("#report-income");
const expenseDisplay = document.querySelector("#report-expenses");
const balanceDisplay = document.querySelector("#report-balance");

const savingsDisplay = document.querySelector("#report-savings");
const targetDisplay = document.querySelector("#report-target");
const completedDisplay = document.querySelector("#completed-goals");

const progressBar = document.querySelector("#report-progress");
const progressText = document.querySelector("#progress-text");

const categoryList = document.querySelector("#category-list");
const insightsList = document.querySelector("#insights-list");
const reportMessage = document.querySelector("#report-message");


// Get Data from localStorage

function getStoredData(key) {

    try {

        const data = JSON.parse(localStorage.getItem(key)) || [];

        return Array.isArray(data) ? data : [];

    } catch (error) {

        return [];

    }

}


// Get Savings Goals

const goals = getStoredData("savingsGoals");


// Get Financial Transactions
// Expected format: {type, amount, category, date}

const transactions = getStoredData("transactions");


// Format Money

function formatMoney(amount) {

    return "$" + amount.toFixed(2);

}


// Calculate Monthly Income and Expenses

function displayFinancialSummary() {

    let totalIncome = 0;
    let totalExpenses = 0;

    const today = new Date();

    transactions.forEach(function (transaction) {

        const amount = Number(transaction.amount);

        const transactionDate = new Date(transaction.date);

        // Check if transaction belongs to current month

        const sameMonth =
            transactionDate.getMonth() === today.getMonth() &&
            transactionDate.getFullYear() === today.getFullYear();

        if (!Number.isFinite(amount) || amount <= 0 ||
            !Number.isFinite(transactionDate.getTime()) ||
            !sameMonth) {

            return;

        }

        if (transaction.type === "income") {

            totalIncome += amount;

        } else if (transaction.type === "expense") {

            totalExpenses += amount;

        }

    });


    const remainingBalance = totalIncome - totalExpenses;

    incomeDisplay.textContent = formatMoney(totalIncome);

    expenseDisplay.textContent = formatMoney(totalExpenses);

    balanceDisplay.textContent = formatMoney(remainingBalance);


    if (totalIncome === 0 && totalExpenses === 0) {

        reportMessage.textContent =
            "Add income and expenses to view your monthly financial summary.";

    } else if (remainingBalance >= 0) {

        reportMessage.textContent =
            "Good work! Your income is higher than your expenses.";

    } else {

        reportMessage.textContent =
            "Your expenses are higher than your income. Review your spending.";

    }

}


// Display Expense Categories

function displayCategories() {

    categoryList.innerHTML = "";

    const categories = {};

    const today = new Date();

    transactions.forEach(function (transaction) {

        const transactionDate = new Date(transaction.date);

        const amount = Number(transaction.amount);

        const sameMonth =
            transactionDate.getMonth() === today.getMonth() &&
            transactionDate.getFullYear() === today.getFullYear();

        if (transaction.type === "expense" &&
            Number.isFinite(amount) &&
            amount > 0 &&
            Number.isFinite(transactionDate.getTime()) &&
            sameMonth) {

            const category = transaction.category || "Other";

            if (!categories[category]) {

                categories[category] = 0;

            }

            categories[category] += amount;

        }

    });


    const categoryNames = Object.keys(categories);

    if (categoryNames.length === 0) {

        const message = document.createElement("p");

        message.textContent =
            "No expense information available for this month yet.";

        message.classList.add("empty-report");

        categoryList.appendChild(message);

        return;

    }


    let highestAmount = 0;

    categoryNames.forEach(function (category) {

        if (categories[category] > highestAmount) {

            highestAmount = categories[category];

        }

    });


    categoryNames.forEach(function (category) {

        const amount = categories[category];

        const percentage = (amount / highestAmount) * 100;

        const item = document.createElement("div");

        item.classList.add("category-item");

        const categoryText = document.createElement("p");

        categoryText.textContent =
            category + " - " + formatMoney(amount);

        const bar = document.createElement("div");

        bar.classList.add("category-bar");

        const fill = document.createElement("div");

        fill.classList.add("category-fill");

        fill.style.width = percentage + "%";

        bar.appendChild(fill);

        item.appendChild(categoryText);

        item.appendChild(bar);

        categoryList.appendChild(item);

    });

}


// Display Savings Report

function displaySavingsReport() {

    let totalSaved = 0;

    let totalTarget = 0;

    let completedGoals = 0;


    goals.forEach(function (goal) {

        const amount = Number(goal.amount);

        const saved = Number(goal.saved);

        if (!Number.isFinite(amount) ||
            !Number.isFinite(saved) ||
            amount <= 0 ||
            saved < 0) {

            return;

        }

        totalSaved += saved;

        totalTarget += amount;

        if (saved >= amount) {

            completedGoals++;

        }

    });


    savingsDisplay.textContent = formatMoney(totalSaved);

    targetDisplay.textContent = formatMoney(totalTarget);

    completedDisplay.textContent = completedGoals;


    let progress = 0;
    if (totalTarget > 0) {
        progress = Math.min(
            (totalSaved / totalTarget) * 100,
            100
        );
    }

    progressBar.style.width = progress + "%";
    progressText.textContent =
        Math.round(progress) + "% Completed";
}

// Display Financial Insights
function displayInsights() {
    insightsList.innerHTML = "";
    const messages = [];
    const totalSaved = goals.reduce(function (total, goal) {
        const saved = Number(goal.saved);
        return total + (
            Number.isFinite(saved) && saved >= 0 ? saved : 0
        );
    }, 0);

    if (goals.length === 0) {
        messages.push(
            "Start creating savings goals to track your financial progress."
        );
    } else {
        messages.push(
            "You currently have " + goals.length +
            " savings goal(s). Keep working towards them!"
        );

        if (totalSaved > 0) {
            messages.push(
                "You have saved " + formatMoney(totalSaved) +
                " towards your financial goals."
            );
        }
    }

    const completedGoals = goals.filter(function (goal) {
        return Number(goal.amount) > 0 &&
            Number(goal.saved) >= Number(goal.amount);
    });

    if (completedGoals.length > 0) {
        messages.push(
            "Congratulations! You have completed " +
            completedGoals.length + " savings goal(s)."
        );
    }

    messages.forEach(function (message) {
        const paragraph = document.createElement("p");
        paragraph.textContent = message;
        insightsList.appendChild(paragraph);
    });
}

// Run All Report Functions
displayFinancialSummary();
displayCategories();
displaySavingsReport();
displayInsights();
