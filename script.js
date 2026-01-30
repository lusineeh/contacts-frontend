const API = "http://localhost:3000";

let token = localStorage.getItem("token");

function register() {
  fetch(`${API}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username: regUsername.value,
      password: regPassword.value
    })
  }).then(r => r.json()).then(alertResponse);
}

function login() {
  fetch(`${API}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username: loginUsername.value,
      password: loginPassword.value
    })
  })
    .then(r => r.json())
    .then(data => {
      token = data.token;
      localStorage.setItem("token", token);
      alert("Logged in");
    });
}

function createContact() {
  fetch(`${API}/api/contacts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({
      name: name.value,
      email: email.value,
      phone: phone.value
    })
  }).then(loadContacts);
}

function loadContacts() {
  fetch(`${API}/api/contacts`, {
    headers: { Authorization: `Bearer ${token}` }
  })
    .then(r => r.json())
    .then(data => {
      contacts.innerHTML = "";
      data.forEach(c => {
        const li = document.createElement("li");
        li.textContent = `${c.name} — ${c.phone}`;
        contacts.appendChild(li);
      });
    });
}

function alertResponse(res) {
  alert(JSON.stringify(res));
}
