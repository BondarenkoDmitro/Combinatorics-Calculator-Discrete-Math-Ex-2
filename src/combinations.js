function factorial(n) {
  if (n < 0) return undefined;
  if (n === 0 || n === 1) return 1;

  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

function calculateCombinations(n, k) {
  if (n < 0 || k < 0) {
    return null;
  }

  if (k > n) {
    return null;
  }

  if (k > n - k) {
    k = n - k;
  }

  const numerator = factorial(n);
  const denominator = factorial(k) * factorial(n - k);

  return Math.round(numerator / denominator);
}

function generateCombinations(n, k) {
  if (k > n || k < 0 || n < 0) {
    return [];
  }

  const combinations = [];
  const indices = Array.from({ length: k }, (_, i) => i);

  while (true) {
    combinations.push(indices.map(i => i + 1).join(','));

    let pos = k - 1;
    while (pos >= 0 && indices[pos] === n - k + pos) {
      pos--;
    }

    if (pos === -1) break;

    indices[pos]++;

    for (let i = pos + 1; i < k; i++) {
      indices[i] = indices[i - 1] + 1;
    }
  }

  return combinations;
}

const nInput = document.getElementById('n-input');
const kInput = document.getElementById('k-input');
const calculateBtn = document.getElementById('calculate-btn');
const resultsSection = document.getElementById('results-section');
const errorSection = document.getElementById('error-section');
const resultCountEl = document.getElementById('result-count');
const showCombinationsBtn = document.getElementById('show-combinations-btn');
const combinationsList = document.getElementById('combinations-list');
const combinationsGrid = document.getElementById('combinations-grid');
const errorMessage = document.getElementById('error-message');

function validateInput() {
  const n = parseInt(nInput.value);
  const k = parseInt(kInput.value);

  if (isNaN(n) || isNaN(k)) {
    return null;
  }

  if (n < 0 || k < 0) {
    return null;
  }

  if (!Number.isInteger(n) || !Number.isInteger(k)) {
    return null;
  }

  return { n, k };
}

function showError(message) {
  errorMessage.textContent = message;
  errorSection.style.display = 'block';
  resultsSection.style.display = 'none';
}

function hideError() {
  errorSection.style.display = 'none';
}

function formatNumber(num) {
  return Number(num).toLocaleString('en-US');
}

function showResults(n, k, count) {
  hideError();
  resultCountEl.textContent = count;

  const nFactorial = factorial(n);
  const kFactorial = factorial(k);
  const nMinusKFactorial = factorial(n - k);

  const calculationSteps = document.getElementById('calculation-steps');
  const calculationDetails = document.getElementById('calculation-details');

  calculationSteps.style.display = 'block';
  calculationDetails.innerHTML = `
    <strong>C(${n},${k}) = ${n}! ÷ (${k}! × (${n}-${k})!)</strong><br>
    = ${formatNumber(nFactorial)} ÷ (${formatNumber(kFactorial)} × ${formatNumber(nMinusKFactorial)})<br>
    = ${formatNumber(nFactorial)} ÷ ${formatNumber(kFactorial * nMinusKFactorial)}<br>
    = <strong style="color: #00b4d8; font-size: 1.2em;">${formatNumber(count)}</strong>
  `;

  resultsSection.style.display = 'block';
}

function handleCalculate() {
  const input = validateInput();

  if (!input) {
    showError('⚠️ Будь ласка, введіть коректні натуральні числа n та k.');
    return;
  }

  const { n, k } = input;

  if (k > n) {
    showError(`❌ Помилка: k (${k}) не може бути більшим за n (${n})`);
    return;
  }

  if (n > 20) {
    showError('⚠️ Значення n занадто велике (максимум 20). Виберіть меншу кількість.');
    return;
  }

  const count = calculateCombinations(n, k);

  if (count === null) {
    showError('❌ Помилка при розрахунку. Переконайтеся, що n ≥ k ≥ 0.');
    return;
  }

  combinationsList.style.display = 'none';
  combinationsGrid.innerHTML = '';

  showResults(n, k, count);
}

function handleShowCombinations() {
  const input = validateInput();

  if (!input) {
    return;
  }

  const { n, k } = input;
  const combinations = generateCombinations(n, k);

  if (combinations.length === 0) {
    showError('❌ Не вдалося згенерувати сполучення.');
    return;
  }

  combinationsGrid.innerHTML = '';

  document.getElementById('total-combinations').textContent = combinations.length;
  document.getElementById('final-count').textContent = combinations.length;

  combinations.forEach((combo, index) => {
    const row = document.createElement('div');
    row.className = 'combination-row';
    row.style.animationDelay = `${index * 0.03}s`;
    row.textContent = `${index + 1} -> (${combo})`;
    combinationsGrid.appendChild(row);
  });

  combinationsList.style.display = 'block';
}

function updateShowCombinationsBtn() {
  const input = validateInput();

  if (!input) {
    showCombinationsBtn.disabled = true;
    return;
  }

  const { n, k } = input;
  const count = calculateCombinations(n, k);

  if (count === null || count === 0) {
    showCombinationsBtn.disabled = true;
  } else if (count > 5000) {
    showCombinationsBtn.textContent = '⚠️ Занадто багато сполучень (більше 5000)';
    showCombinationsBtn.disabled = true;
  } else {
    showCombinationsBtn.disabled = false;
    showCombinationsBtn.textContent = `✨ Показати всі сполучення (${count})`;
  }
}

calculateBtn.addEventListener('click', handleCalculate);
showCombinationsBtn.addEventListener('click', handleShowCombinations);

nInput.addEventListener('input', updateShowCombinationsBtn);
kInput.addEventListener('input', updateShowCombinationsBtn);

nInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') handleCalculate();
});

kInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') handleCalculate();
});

window.addEventListener('load', () => {
  updateShowCombinationsBtn();
  handleCalculate();
});
