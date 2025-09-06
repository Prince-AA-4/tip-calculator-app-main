// DOM Elements
const billInput = document.querySelector('#billInput');
const tipButtons = [
  document.querySelector('#tip5'),
  document.querySelector('#tip10'),
  document.querySelector('#tip15'),
  document.querySelector('#tip25'),
  document.querySelector('#tip50')
];
const customInput = document.querySelector('#customInput');
const peopleInput = document.querySelector('#peopleInput');
const tipPerAmount = document.querySelector('#tipPerAmount');
const totalAmount = document.querySelector('#totalAmount');
const resetButton = document.querySelector('#reset-button');

// State
let bill = 0;
let tipPercent = 0;
let people = 0;

// Format currency
function formatCurrency(value) {
  return parseFloat(value).toFixed(2);
}

// Calculate and update UI
function calculateTip() {
  if (bill > 0 && tipPercent >= 0 && people > 0) {
    const tipTotal = bill * (tipPercent / 100);
    const tipPerPerson = tipTotal / people;
    const totalPerPerson = (bill + tipTotal) / people;

    tipPerAmount.textContent =` $${formatCurrency(tipPerPerson)}`;
    totalAmount.textContent = `$${formatCurrency(totalPerPerson)}`;
  }
}

// Tip button selection
tipButtons.forEach(button => {
  button.addEventListener('click', () => {
    tipButtons.forEach(button => button.classList.remove('active'));
    button.classList.add('active');
    tipPercent = parseInt(button.textContent.replace('%', '')) || 0;
    customInput.value = '';
    calculateTip();
  });
});

// Custom tip input
customInput.addEventListener('input', () => {
  tipButtons.forEach(btn => btn.classList.remove('active'));
  tipPercent = parseFloat(customInput.value) || 0;
  calculateTip();
});

// Bill input
billInput.addEventListener('input', () => {
  bill = parseFloat(billInput.value) || 0;
  calculateTip();
});

// People input with validation
peopleInput.addEventListener('input', () => {
  const warningId = 'peopleWarning';
  const warning = document.getElementById(warningId);
  people = parseInt(peopleInput.value);

  if (people <= 0 || isNaN(people)) {
    peopleInput.classList.add('input-error');
    if (!warning) {
      const msg = document.createElement('p');
      msg.id = warningId;
      msg.textContent = "Can't be zero";
      msg.style.color = 'red';
      msg.style.fontSize = '0.3rem';
      msg.style.marginTop = '0.3rem';
      msg.style.position = 'top right'
      peopleInput.parentElement.appendChild(msg);
    }
    tipPerAmount.textContent = '$0.00';
    totalAmount.textContent = '$0.00';
    return;
  }

  peopleInput.classList.remove('input-error');
  if (warning) warning.remove();
  calculateTip();
});



// Reset functionality
resetButton.addEventListener('click', () => {
  billInput.value = '';
  customInput.value = '';
  peopleInput.value = '';
  tipPerAmount.textContent = '$0.00';
  totalAmount.textContent= '$0.00';
  tipButtons.forEach(btn => btn.classList.remove('active'));
  const warning = document.getElementById('peopleWarning');
  if (warning) warning.remove();

  bill = 0;
  tipPercent = 0;
  people = 0;
});
