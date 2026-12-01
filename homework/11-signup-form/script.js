// Task 11: signupForm (Medium)
// Validate a signup form with three fields.
//
// - Name: empty "Name is required", shorter than 2 "Name is too short".
// - Email: empty "Email is required", no "@" or "." "Enter a valid email".
// - Password: empty "Password is required", shorter than 8 "Use at least 8 characters".
// - Check all three fields on every submit. Write one check function per field.
// - All correct: show "Welcome, " and the name in #success, then reset the form.
//
// Expected result:
// Submit empty: three errors.
// Correct data: no errors, welcome message, empty fields.

// your code
const form = document.getElementById('form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const nameError = document.getElementById('name-error');
const emailError = document.getElementById('email-error');
const passwordError = document.getElementById('password-error');
const success = document.getElementById('success');

function checkName() {
  const name = nameInput.value.trim();

  if (!name) {
    nameError.textContent = 'Name is required';
    return false;
  }

  if (name.length < 2) {
    nameError.textContent = 'Name is too short';
    return false;
  }

  nameError.textContent = '';
  return true;
}

function checkEmail() {
  const email = emailInput.value.trim();

  if (!email) {
    emailError.textContent = 'Email is required';
    return false;
  }

  if (!email.includes('@') || !email.includes('.')) {
    emailError.textContent = 'Enter a valid email';
    return false;
  }

  emailError.textContent = '';
  return true;
}

function checkPassword() {
  const password = passwordInput.value;

  if (!password) {
    passwordError.textContent = 'Password is required';
    return false;
  }

  if (password.length < 8) {
    passwordError.textContent = 'Use at least 8 characters';
    return false;
  }

  passwordError.textContent = '';
  return true;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  success.textContent = '';

  const nameIsValid = checkName();
  const emailIsValid = checkEmail();
  const passwordIsValid = checkPassword();

  if (nameIsValid && emailIsValid && passwordIsValid) {
    const name = nameInput.value.trim();
    form.reset();
    success.textContent = 'Welcome, ' + name;
  }
});
