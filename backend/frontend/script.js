script.js
const API_URL = "http://localhost:3000/users";

// Load users
async function loadUsers() {

  const response =
    await fetch(API_URL);

  const users =
    await response.json();

  const userList =
    document.getElementById("userList");

  userList.innerHTML = "";

  users.forEach(user => {

    const li =
      document.createElement("li");

    li.innerHTML =
      `
      <strong>${user.name}</strong>
      <br>
      ${user.email}
      `;

    userList.appendChild(li);
  });
}

// Add user
async function addUser() {

  const name =
    document.getElementById("name").value;

  const email =
    document.getElementById("email").value;

  await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type":
      "application/json"
    },
    body: JSON.stringify({
      name,
      email
    })
  });

  document.getElementById("name").value = "";
  document.getElementById("email").value = "";

  loadUsers();
}

// Load users when page opens
loadUsers();