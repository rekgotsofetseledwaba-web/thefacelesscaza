const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const percent = new Intl.NumberFormat('en-US', { style: 'percent', minimumFractionDigits: 1, maximumFractionDigits: 1 });
const number = (id) => Number(document.getElementById(id).value) || 0;

function calculateLoan() {
  const principal = number('loanAmount');
  const annualRate = number('loanRate') / 100;
  const months = number('loanYears') * 12;
  const monthlyRate = annualRate / 12;

  let payment;
  if (monthlyRate === 0) {
    payment = principal / months;
  } else {
    const factor = Math.pow(1 + monthlyRate, months);
    payment = principal * monthlyRate * factor / (factor - 1);
  }

  if (!Number.isFinite(payment)) return;
  const total = payment * months;
  document.getElementById('loanPayment').textContent = currency.format(payment);
  document.getElementById('loanTotal').textContent = currency.format(total);
  document.getElementById('loanInterest').textContent = currency.format(Math.max(0, total - principal));
}

function calculateInvestment() {
  const initial = number('initialAmount');
  const monthly = number('monthlyContribution');
  const monthlyRate = number('annualReturn') / 100 / 12;
  const months = number('investmentYears') * 12;

  let balance = initial;
  for (let month = 0; month < months; month++) {
    balance = balance * (1 + monthlyRate) + monthly;
  }

  const contributed = initial + monthly * months;
  document.getElementById('futureBalance').textContent = currency.format(balance);
  document.getElementById('totalContributed').textContent = currency.format(contributed);
  document.getElementById('investmentGrowth').textContent = currency.format(balance - contributed);
}

function calculateBudget() {
  const income = number('budgetIncome');
  const expenses = ['housing', 'food', 'transport', 'utilities', 'other'].reduce((sum, id) => sum + number(id), 0);
  const remaining = income - expenses;
  const savingsRate = income > 0 ? remaining / income : 0;

  document.getElementById('budgetRemaining').textContent = currency.format(remaining);
  document.getElementById('budgetExpenses').textContent = currency.format(expenses);
  document.getElementById('savingsRate').textContent = percent.format(savingsRate);
}

for (const form of document.querySelectorAll('form')) {
  form.addEventListener('input', () => {
    if (form.id === 'loan-form') calculateLoan();
    if (form.id === 'investment-form') calculateInvestment();
    if (form.id === 'budget-form') calculateBudget();
  });
}

document.querySelectorAll('.tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach((item) => item.classList.remove('active'));
    document.querySelectorAll('.panel').forEach((panel) => panel.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(`${tab.dataset.panel}-panel`).classList.add('active');
  });
});

calculateLoan();
calculateInvestment();
calculateBudget();
