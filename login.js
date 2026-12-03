const signUpButton = document.getElementById('signUp');
const signInButton = document.getElementById('signIn');
const container = document.getElementById('container');

signUpButton.addEventListener('click', () => {
  container.classList.add("right-panel-active");
});

signInButton.addEventListener('click', () => {
  container.classList.remove("right-panel-active");
});

let data = JSON.parse(localStorage.getItem("users")) || [];

const emailRegex = /^(?=.*[a-z])(?=.*[A-Z]).{5,}$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

const signUpForm = document.querySelector('.sign-up-container form');
const emailInput = signUpForm.querySelector('input[placeholder="Email"]');
const passwordInput = signUpForm.querySelector('input[placeholder="Password"]');
const nameInput = signUpForm.querySelector('input[placeholder="Name"]');

const emailError = document.createElement('div');
emailError.style.color = "red";
emailError.style.fontSize = "0.9rem";
emailError.style.marginTop = "5px";
emailInput.parentElement.appendChild(emailError);

const passwordError = document.createElement('div');
passwordError.style.color = "red";
passwordError.style.fontSize = "0.9rem";
passwordError.style.marginTop = "5px";
passwordInput.parentElement.appendChild(passwordError);

emailInput.addEventListener('input', () => {
  const email = emailInput.value.trim();
  emailError.textContent = !emailRegex.test(email) ? 'Email must be at least 5 characters long, with one uppercase and one lowercase letter.' : '';
});

passwordInput.addEventListener('input', () => {
  const password = passwordInput.value.trim();
  passwordError.textContent = !passwordRegex.test(password) ? 'Password must be at least 8 characters long, with one uppercase letter, one lowercase letter, and one number.' : '';
});

signUpForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  if (!emailRegex.test(email)) {
    emailError.textContent = 'Please fix the email validation errors above.';
    return;
  }
  if (!passwordRegex.test(password)) {
    passwordError.textContent = 'Please fix the password validation errors above.';
    return;
  }

  const userExists = data.some(user => user.email === email);

  if (userExists) {
    alert('User already exists. Please sign in.');
  } else {
    data.push({ name, email, password });
    localStorage.setItem("users", JSON.stringify(data));
    alert('Registration successful! Please sign in.');
    container.classList.remove("right-panel-active");
    signUpForm.reset();
  }
});

const signInForm = document.querySelector('.sign-in-container form');
const signInEmailInput = signInForm.querySelector('input[placeholder="Email"]');
const signInPasswordInput = signInForm.querySelector('input[placeholder="Password"]');

const signInEmailError = document.createElement('div');
signInEmailError.style.color = "red";
signInEmailError.style.fontSize = "0.9rem";
signInEmailError.style.marginTop = "5px";
signInEmailInput.parentElement.appendChild(signInEmailError);

const signInPasswordError = document.createElement('div');
signInPasswordError.style.color = "red";
signInPasswordError.style.fontSize = "0.9rem";
signInPasswordError.style.marginTop = "5px";
signInPasswordInput.parentElement.appendChild(signInPasswordError);

signInForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const email = signInEmailInput.value.trim();
  const password = signInPasswordInput.value.trim();

  if (!emailRegex.test(email)) {
    signInEmailError.textContent = 'Please fix the email validation errors above.';
    return;
  }
  if (!passwordRegex.test(password)) {
    signInPasswordError.textContent = 'Please fix the password validation errors above.';
    return;
  }

  data = JSON.parse(localStorage.getItem("users")) || [];
  const user = data.find(user => user.email === email && user.password === password);

  if (user) {
    localStorage.setItem("loggedInUser", JSON.stringify(user));
    alert(`Welcome back, ${user.name}!`);
    window.location.href = 'subject.html';
  } else {
    alert('Invalid email or password.');
  }
});

