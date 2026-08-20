const loginForm = document.getElementById('loginForm');
const togglePassword = document.getElementById('togglePassword');
const passwordField = document.getElementById('password');
const statusMessage = document.getElementById('statusMessage');

const errors = {
  role: document.getElementById('roleError'),
  email: document.getElementById('emailError'),
  password: document.getElementById('passwordError'),
};

function clearErrors() {
  Object.values(errors).forEach((element) => {
    element.textContent = '';
  });
  statusMessage.textContent = '';
  statusMessage.className = '';
}

function validateEmail(value) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(value);
}

function validateForm() {
  clearErrors();

  const role = document.getElementById('userRole').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = passwordField.value.trim();
  let isValid = true;

  if (!role) {
    errors.role.textContent = 'Please select a role to continue.';
    isValid = false;
  }

  if (!email) {
    errors.email.textContent = 'Email is required.';
    isValid = false;
  } else if (!validateEmail(email)) {
    errors.email.textContent = 'Enter a valid email address.';
    isValid = false;
  }

  if (!password) {
    errors.password.textContent = 'Password is required.';
    isValid = false;
  } else if (password.length < 8) {
    errors.password.textContent = 'Password must be at least 8 characters.';
    isValid = false;
  }

  return isValid;
}

function showStatusMessage(message, type = 'error') {
  statusMessage.textContent = message;
  statusMessage.className = type === 'success' ? 'success-message' : 'error-message';
}

togglePassword.addEventListener('click', () => {
  const isPasswordVisible = passwordField.type === 'text';
  passwordField.type = isPasswordVisible ? 'password' : 'text';
  togglePassword.textContent = isPasswordVisible ? 'Show' : 'Hide';
  togglePassword.setAttribute('aria-label', `${isPasswordVisible ? 'Show' : 'Hide'} password`);
});

loginForm.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!validateForm()) {
    showStatusMessage('Please fix the highlighted fields before continuing.');
    return;
  }

  showStatusMessage('Login successful. Preparing secure connection...', 'success');

  // Placeholder for backend integration.
  // Replace this with fetch('/api/auth/login', { method: 'POST', body: JSON.stringify({ role, email, password })})
  setTimeout(() => {
    loginForm.reset();
    togglePassword.textContent = 'Show';
    passwordField.type = 'password';
  }, 1200);
});
