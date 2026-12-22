// Step 1: Select DOM elements using document.getElementById()
const studentNameInput = document.getElementById('studentName');
const mathInput = document.getElementById('mathMarks');
const physicsInput = document.getElementById('physicsMarks');
const chemistryInput = document.getElementById('chemistryMarks');
const englishInput = document.getElementById('englishMarks');
const csInput = document.getElementById('csMarks');

const calculateBtn = document.getElementById('calculateBtn');
const resetBtn = document.getElementById('resetBtn');
const errorMessage = document.getElementById('errorMessage');
const resultBox = document.getElementById('resultBox');

const displayName = document.getElementById('displayName');
const displayTotal = document.getElementById('displayTotal');
const displayPercentage = document.getElementById('displayPercentage');
const displayGrade = document.getElementById('displayGrade');
const gradeBadge = document.getElementById('gradeBadge');

// Step 2: Function to assign a grade using conditional statements (if, else if, else)
function getGrade(percentage) {
  if (percentage >= 90) {
    return 'A+';
  } else if (percentage >= 80) {
    return 'A';
  } else if (percentage >= 70) {
    return 'B';
  } else if (percentage >= 60) {
    return 'C';
  } else if (percentage >= 50) {
    return 'D';
  } else {
    return 'F';
  }
}

// Step 3: Function to validate inputs, calculate total & percentage, and update DOM
function calculateResult() {
  const name = studentNameInput.value.trim();

  const subjectFields = [
    { label: 'Mathematics', value: mathInput.value.trim() },
    { label: 'Physics', value: physicsInput.value.trim() },
    { label: 'Chemistry', value: chemistryInput.value.trim() },
    { label: 'English', value: englishInput.value.trim() },
    { label: 'Computer Science', value: csInput.value.trim() }
  ];

  // Validate student name
  if (name === '') {
    showError('Please enter the student name.');
    return;
  }

  // Validate each subject mark (must not be empty, must be between 0 and 100)
  let totalMarks = 0;

  for (let i = 0; i < subjectFields.length; i++) {
    const rawValue = subjectFields[i].value;

    if (rawValue === '') {
      showError('Please enter marks for ' + subjectFields[i].label + '.');
      return;
    }

    const mark = Number(rawValue);

    if (Number.isNaN(mark) || mark < 0 || mark > 100) {
      showError(subjectFields[i].label + ' marks must be between 0 and 100.');
      return;
    }

    totalMarks += mark;
  }

  // Hide any previous error message
  errorMessage.classList.remove('visible');
  errorMessage.textContent = '';

  // Calculate percentage (out of 500 total marks)
  const percentage = (totalMarks / 500) * 100;
  const grade = getGrade(percentage);

  // Update DOM dynamically without refreshing the page
  displayName.textContent = name;
  displayTotal.textContent = totalMarks + ' / 500';
  displayPercentage.textContent = percentage.toFixed(2) + '%';
  displayGrade.textContent = grade;
  gradeBadge.textContent = 'Grade ' + grade;

  // Reveal the result card
  resultBox.classList.remove('hidden');
}

// Helper function to display validation errors
function showError(message) {
  errorMessage.textContent = message;
  errorMessage.classList.add('visible');
  resultBox.classList.add('hidden');
}

// Step 4: Use addEventListener() to handle button clicks
calculateBtn.addEventListener('click', calculateResult);

resetBtn.addEventListener('click', function () {
  errorMessage.classList.remove('visible');
  errorMessage.textContent = '';
  resultBox.classList.add('hidden');
});
