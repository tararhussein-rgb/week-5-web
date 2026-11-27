
// =====================================
// SPENDWISE - WEEK 6
// JAVASCRIPT FOUNDATION
// =====================================


// 1. VARIABLES AND DATA TYPES

let monthlyBudget = 0;

let totalExpenses = 0;

let remainingBalance = 0;

let expenses = [];

const currency = "KES";


// 2. REUSABLE FUNCTIONS


// Function to calculate total expenses

function calculateTotalExpenses(expenseList) {

    let total = 0;

    for (let expense of expenseList) {

        total += expense.amount;

    }

    return total;

}


// Function to calculate remaining balance

function calculateRemainingBalance(budget, expenses) {

    let total = calculateTotalExpenses(expenses);

    return budget - total;

}


// Function to display financial summary

function displayBudgetSummary() {

    console.log("========== SPENDWISE SUMMARY ==========");

    console.log("Monthly Budget: " + currency + " " + monthlyBudget);

    console.log("Total Expenses: " + currency + " " + totalExpenses);

    console.log("Remaining Balance: " + currency + " " + remainingBalance);

    console.log("=======================================");

}


// Function to collect expense information

function collectExpenses() {

    let expenseCount = prompt("How many expenses do you want to enter?");

    if (expenseCount === null) {
        return false;
    }

    expenseCount = Number(expenseCount);

    if (
        !Number.isInteger(expenseCount) ||
        expenseCount < 0 ||
        expenseCount > 100
    ) {

        alert("Please enter a valid number between 0 and 100.");

        return false;

    }


    // Collect individual expenses

    for (let i = 0; i < expenseCount; i++) {

        let expenseName = prompt("Enter expense name " + (i + 1) + ":");

        if (expenseName === null) {
            return false;
        }

        if (expenseName.trim() === "") {

            alert("Expense name cannot be empty.");

            return false;

        }


        let expenseCategory = prompt(
            "Enter category (Food, Transport, Rent, Entertainment, Other):"
        );

        if (expenseCategory === null) {
            return false;
        }


        let expenseAmount = prompt("Enter expense amount in KES:");

        if (expenseAmount === null || expenseAmount.trim() === "") {
            return false;
        }

        expenseAmount = Number(expenseAmount);

        if (!Number.isFinite(expenseAmount) || expenseAmount < 0) {

            alert("Please enter a valid expense amount.");

            return false;

        }


        // Store expense in array

        let expense = {

            name: expenseName.trim(),

            category: expenseCategory.trim(),

            amount: expenseAmount

        };


        expenses.push(expense);

    }

    return true;

}


// 3. MAIN APPLICATION FUNCTION

function startBudgetCalculator() {

    // Ask user for monthly budget

    let budgetInput = prompt("Enter your monthly budget in KES:");

    if (budgetInput === null || budgetInput.trim() === "") {
        return;
    }

    monthlyBudget = Number(budgetInput);

    if (!Number.isFinite(monthlyBudget) || monthlyBudget < 0) {

        alert("Please enter a valid budget amount.");

        return;

    }


    // Collect expenses

    expenses = [];

    let successful = collectExpenses();

    if (!successful) {

        alert("Calculation cancelled. Please start again.");

        return;

    }


    // Perform calculations

    totalExpenses = calculateTotalExpenses(expenses);

    remainingBalance = calculateRemainingBalance(
        monthlyBudget,
        expenses
    );


    // Display results in console

    displayBudgetSummary();


    console.log("Expense Details:");

    console.table(expenses);


    // Display budget values on webpage

    document.getElementById("budget-display").textContent =
        currency + " " + monthlyBudget.toLocaleString();

    document.getElementById("expense-display").textContent =
        currency + " " + totalExpenses.toLocaleString();

    document.getElementById("balance-display").textContent =
        currency + " " + remainingBalance.toLocaleString();


    // Display final message

    if (remainingBalance >= 0) {

        alert(
            "Budget calculation completed!\nRemaining Balance: " +
            currency + " " + remainingBalance.toLocaleString()
        );

    } else {

        alert(
            "You have exceeded your budget by " +
            currency + " " + Math.abs(remainingBalance).toLocaleString()
        );

    }

}


// 4. CONNECT BUTTON TO FUNCTION

document.addEventListener("DOMContentLoaded", function () {

    const calculateButton = document.getElementById("start-calculation");

    calculateButton.addEventListener("click", startBudgetCalculator);

});


// 5. INITIAL MESSAGE

console.log("SpendWise JavaScript loaded successfully!");

console.log("Click Start Budget Calculation to begin.");
