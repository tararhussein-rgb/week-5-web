
# SpendWise - Budget Tracker

## Project Overview

SpendWise is a personal budget tracking dashboard designed to help users manage their monthly budgets, monitor expenses, and calculate their remaining balance.

The project uses HTML, CSS, and JavaScript.

## Week 6 JavaScript Implementation

### 1. Variables

The project uses JavaScript variables to store important financial information.

- monthlyBudget: Stores the user's monthly budget.
- totalExpenses: Stores the total amount spent.
- remainingBalance: Stores the remaining budget.
- expenses: Stores expense records in an array.
- currency: Stores the currency label.

### 2. Data Types

The project uses:

- Numbers for budget and expense amounts.
- Strings for expense names and categories.
- Arrays for storing multiple expenses.
- Objects for storing individual expense details.
- Booleans for checking successful input collection.

### 3. User Input

The JavaScript prompt() function collects:

- Monthly budget.
- Number of expenses.
- Expense names.
- Expense categories.
- Expense amounts.

### 4. Budget Calculations

The application calculates total expenses by adding all expense amounts.

Remaining balance is calculated using:

Remaining Balance = Monthly Budget - Total Expenses

### 5. Reusable Functions

The project includes:

- calculateTotalExpenses(): Calculates all expenses.
- calculateRemainingBalance(): Calculates remaining money.
- collectExpenses(): Collects expense information.
- displayBudgetSummary(): Displays the financial summary.
- startBudgetCalculator(): Runs the main budget calculation.

### 6. Displaying Results

The application displays results in:

- Browser console.
- JavaScript console.table().
- Dashboard summary cards.
- Browser alert messages.

### 7. DOM Manipulation

JavaScript uses document.getElementById() to update the budget, expense, and remaining balance values on the webpage.

### 8. Event Listeners

The application uses addEventListener() to run the budget calculator when the user clicks the Start Budget Calculation button.

## Project Structure

SpendWise/
- index.html
- style.css
- script.js
- README.md

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Google Fonts
- Visual Studio Code
- Git
- GitHub

## How to Run

1. Clone the GitHub repository.
2. Open the project folder.
3. Open index.html in your browser.
4. Click Start Budget Calculation.
5. Enter your budget and expenses.
6. Open browser Developer Tools and select Console to view the results.

## Author

Abdikani Mohamed Abdille
