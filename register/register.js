let form = document.getElementById(`form`);
let email = document.querySelector(`.email`);
let password = document.querySelector(`.password`);
let profile = document.querySelector(`.name`);
let PassEl = document.querySelector(`.password-sec`);
let submit = document.querySelector(`.submit`);

form.addEventListener(`submit`, (e) => {
  e.preventDefault();
  if (password.value.length >= 6) {
    password.classList.remove(`red`);
    let rezult = {
      profile: profile.value,
      email: email.value,
      password: password.value,
    };
    form.reset();
    console.log(rezult);
  } else {
    password.value = "";
    password.placeholder = `Parol kamida 6ta bo'lishi kerak`;
    password.classList.add(`red`);
  }
});

submit.addEventListener(`keydown`, (e) => {
  if (e.key == "Enter") submit.click();
});
