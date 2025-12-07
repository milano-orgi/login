let form = document.getElementById(`form`);
let email = document.querySelector(`.email`);
let password = document.querySelector(`.password`);
let submit = document.querySelector(`.submit`);

form.addEventListener(`submit`, (e) => {
  e.preventDefault();
  if (password.value.length >= 6) {
    password.classList.remove(`red`);
    let rezult = {
      email: email.value,
      password: password.value,
    };
    console.log(rezult);
    form.reset();
  } else {
    password.value = "";
    password.placeholder = `Parol kamida 6ta bo'lishi kerak`;
    password.classList.add(`red`);
  }
});

submit.addEventListener(`keydown`, (e) => {
  if (e.key == "Enter") submit.click();
});
