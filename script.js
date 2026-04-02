const form = document.getElementById('triangleForm');
const clearBtn = document.getElementById('clearBtn');
const message = document.getElementById('message');
const resultEmpty = document.getElementById('resultEmpty');
const resultContent = document.getElementById('resultContent');
const resultTitle = document.getElementById('resultTitle');
const resultDescription = document.getElementById('resultDescription');
const resultIcon = document.getElementById('resultIcon');
const inputs = Array.from(document.querySelectorAll('input'));
const exampleButtons = Array.from(document.querySelectorAll('.chip'));

function parseIntegerStrict(value) {
  if (!/^[-]?\d+$/.test(value.trim())) {
    return { valid: false, error: 'Допустимы только целые числа без букв и посторонних символов.' };
  }

  const num = Number(value);

  if (!Number.isInteger(num)) {
    return { valid: false, error: 'Значение должно быть целым числом.' };
  }

  if (num === 0) {
    return { valid: false, error: 'Сторона треугольника не может быть равна нулю.' };
  }

  if (num < 0) {
    return { valid: false, error: 'Сторона треугольника не может быть отрицательной.' };
  }

  return { valid: true, value: num };
}

function clearState() {
  message.textContent = '';
  message.className = 'message';
  inputs.forEach((input) => input.classList.remove('invalid'));
}

function showError(text, invalidIndexes = []) {
  clearState();
  message.textContent = text;
  message.classList.add('error');
  invalidIndexes.forEach((index) => inputs[index]?.classList.add('invalid'));
  resultContent.classList.add('hidden');
  resultEmpty.classList.remove('hidden');
  resultEmpty.textContent = 'Проверка не выполнена из-за ошибки ввода.';
}

function showSuccess(text) {
  clearState();
  message.textContent = text;
  message.classList.add('success');
}

function classifyTriangle(a, b, c) {
  if (a === b && b === c) {
    return {
      title: 'Равносторонний треугольник',
      description: 'Все три стороны равны между собой. Это частный случай равнобедренного треугольника.',
      icon: '△'
    };
  }

  if (a === b || a === c || b === c) {
    return {
      title: 'Равнобедренный треугольник',
      description: 'Две стороны равны между собой, а третья сторона отличается.',
      icon: '◭'
    };
  }

  return {
    title: 'Разносторонний треугольник',
    description: 'Все стороны имеют разную длину.',
    icon: '◮'
  };
}

function processTriangle(event) {
  event.preventDefault();

  const rawValues = inputs.map((input) => input.value);
  const parsedValues = rawValues.map(parseIntegerStrict);

  for (let i = 0; i < parsedValues.length; i += 1) {
    if (!parsedValues[i].valid) {
      showError(`Ошибка в поле ${String.fromCharCode(65 + i)}: ${parsedValues[i].error}`, [i]);
      return;
    }
  }

  const [a, b, c] = parsedValues.map((item) => item.value);

  if (a + b <= c || a + c <= b || b + c <= a) {
    showError('Треугольник с такими сторонами не существует: сумма любых двух сторон должна быть больше третьей.', [0, 1, 2]);
    return;
  }

  const result = classifyTriangle(a, b, c);

  showSuccess('Проверка выполнена успешно. Треугольник существует.');
  resultEmpty.classList.add('hidden');
  resultContent.classList.remove('hidden');
  resultTitle.textContent = result.title;
  resultDescription.textContent = `Стороны: ${a}, ${b}, ${c}. ${result.description}`;
  resultIcon.textContent = result.icon;
}

function clearForm() {
  inputs.forEach((input) => {
    input.value = '';
    input.classList.remove('invalid');
  });

  message.textContent = '';
  message.className = 'message';
  resultContent.classList.add('hidden');
  resultEmpty.classList.remove('hidden');
  resultEmpty.textContent = 'Здесь появится результат проверки после ввода сторон.';
  inputs[0].focus();
}

exampleButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const [a, b, c] = button.dataset.example.split(',');
    inputs[0].value = a;
    inputs[1].value = b;
    inputs[2].value = c;
    clearState();
  });
});

form.addEventListener('submit', processTriangle);
clearBtn.addEventListener('click', clearForm);
