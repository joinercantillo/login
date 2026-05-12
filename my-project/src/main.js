import './style.css'

const form = document.querySelector("#form_login");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const email = data.get("email");
  const password = data.get("password");
  console.log({email, password});
  if (email === "a@a.com" && password === "123") {
    alert("Login successful");
  } else {
    alert("Login failed");
  }
});