const expenseInput = document.querySelector("#expense-input");
const amountInput = document.querySelector("#amount-input");
const addBtn = document.querySelector("#add-expense-btn");
const incomeInput = document.querySelector("#income-input");
const setIncomeBtn = document.querySelector("#set-income-btn");
const list = document.querySelector("#expenseList");
const totalEl = document.querySelector("#total");
const incomeEl = document.querySelector("#income");
const remainingEl = document.querySelector("#remaining");
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let income = JSON.parse(localStorage.getItem("income")) || 0;
addBtn.addEventListener("click", addExpense);
setIncomeBtn.addEventListener("click", setIncome);
document.addEventListener("DOMContentLoaded", function() {
  renderExpenses();
  displayIncome();
});
function addExpense() {
  const title = expenseInput.value.trim();
  const amount = Number(amountInput.value);
  if (!title || amount <= 0) {
    alert("Enter valid data");
    return;
  }const expense = {
    id: Date.now(),
    title: title,
    amount: amount,
    date: new Date().toLocaleDateString()
  };
  expenses.push(expense);
  saveExpenses();
  renderExpenses();
  expenseInput.value = "";
  amountInput.value = "";
}function renderExpenses() {
  list.innerHTML = "";
  let total = 0;
  expenses.forEach(function(expense) {
    total += expense.amount;
    const li = document.createElement("li");
    text = document.createElement("span");
    text.textContent = expense.title + " - ₹" + expense.amount;
    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", function() {
      deleteExpense(expense.id);
    });
    li.appendChild(text);
    li.appendChild(delBtn);
    list.appendChild(li);
  });
   totalEl.textContent = total;
   const remaining = income - total;
   remainingEl.textContent = remaining;
}function deleteExpense(id) {
  expenses = expenses.filter(function(expense) {
    return expense.id !== id;
  });
  saveExpenses();
  renderExpenses();
}function saveExpenses() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}
function setIncome() {
  const incomeAmount = Number(incomeInput.value);
  if (incomeAmount <= 0) {
    alert("Enter a valid income");
    return;
  }
  income = incomeAmount;
  localStorage.setItem("income", JSON.stringify(income));
  displayIncome();
  renderExpenses();
  incomeInput.value = "";
}
function displayIncome() {
  incomeEl.textContent = income;
}
renderExpenses();
