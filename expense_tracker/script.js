// script.js

let expenses = [];

// Get references
const form = document.getElementById('expense-form');
const expenseName = document.getElementById('expense-name');
const expenseAmount = document.getElementById('expense-amount');
const totalDisplay = document.getElementById('total');

const tryBtn = document.getElementById('tryBtn');
const pkrBtn = document.getElementById('pkrBtn');

let currentCurrency = 'TRY'; // default
const rate = 7; // 1 TRY = 10 PKR

// ✅ FORM SUBMIT
form.addEventListener('submit', function(e) {
  e.preventDefault();

  // Get values FIRST
  const name = expenseName.value;
  const amount = parseFloat(expenseAmount.value);

  // Validation
  if (name === '' || isNaN(amount)) {
    alert('Please enter valid data!');
    return;
  }

  // Store expense
  expenses.push({ name: name, amount: amount });

  // Update UI
  updateAllAmounts();

  // Clear inputs
  expenseName.value = '';
  expenseAmount.value = '';
});


// ✅ CURRENCY BUTTONS (OUTSIDE form!)
tryBtn.addEventListener('click', function() {
  currentCurrency = 'TRY';
  tryBtn.classList.add('active');
  pkrBtn.classList.remove('active');
  updateAllAmounts();
});

pkrBtn.addEventListener('click', function() {
  currentCurrency = 'PKR';
  pkrBtn.classList.add('active');
  tryBtn.classList.remove('active');
  updateAllAmounts();
});


// ✅ MAIN FUNCTION (renders everything)
function updateAllAmounts() {
  const tableBody = document.getElementById('expense-table-body');
  tableBody.innerHTML = ''; // clear table

  let total = 0;

  for (let i = 0; i < expenses.length; i++) {
    let exp = expenses[i];
    let convertedAmount = exp.amount;

    // Convert if PKR selected
    if (currentCurrency === 'PKR') {
      convertedAmount = exp.amount * rate;
    }

    total += convertedAmount;

    // Create row
    const tr = document.createElement('tr');

    const tdName = document.createElement('td');
    tdName.textContent = exp.name;

    const tdAmount = document.createElement('td');
    tdAmount.textContent = convertedAmount.toFixed(2);

    tr.appendChild(tdName);
    tr.appendChild(tdAmount);

    tableBody.appendChild(tr);
  }

  // Update total
  totalDisplay.textContent = currentCurrency + ' ' + total.toFixed(2);
}