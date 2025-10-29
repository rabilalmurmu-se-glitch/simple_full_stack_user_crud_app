const API_URL = "http://localhost:5000/api/v1/user";

const userForm = document.getElementById("userForm");
const usersTableBody = document.querySelector("#usersTable tbody");

// Fetch all users
async function fetchUsers() {
  try {
    const res = await fetch(API_URL);
    const users = await res.json();
    renderUsers(users);
  } catch (error) {
    console.log(error);
  }
}

// Render user table
function renderUsers(users) {
  usersTableBody.innerHTML = "";
  users.forEach((user) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${user.name}</td>
      <td>${user.email}</td>
      <td>${user.phone}</td>
      <td>${user.addr || "-"}</td>
      <td>${user.verified ? "✅" : "❌"}</td>
      <td>
        <button class="action-btn edit-btn" onclick="editUser('${
          user._id
        }')">Edit</button>
        <button class="action-btn delete-btn" onclick="deleteUser('${
          user._id
        }')">Delete</button>
      </td>
    `;
    usersTableBody.appendChild(row);
  });
}

// Handle form submit (Create/Update)
userForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const id = document.getElementById("userId").value;
  const data = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    addr: document.getElementById("addr").value,
    otp: document.getElementById("otp").value,
    verified: document.getElementById("verified").checked,
  };

  const method = id ? "PUT" : "POST";
  const url = id ? `${API_URL}/${id}` : API_URL;

  const res = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const err = await res.json();
    alert(`Error: ${err.error || "Failed to save user"}`);
    return;
  }

  userForm.reset();
  document.getElementById("userId").value = "";
  fetchUsers();
});

// Edit user
async function editUser(id) {
  const res = await fetch(`${API_URL}/${id}`);
  const user = await res.json();

  document.getElementById("userId").value = user._id;
  document.getElementById("name").value = user.name;
  document.getElementById("email").value = user.email;
  document.getElementById("phone").value = user.phone;
  document.getElementById("addr").value = user.addr || "";
  document.getElementById("otp").value = user.otp || "";
  document.getElementById("verified").checked = user.verified;
}

// Delete user
async function deleteUser(id) {
  if (confirm("Are you sure you want to delete this user?")) {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    fetchUsers();
  }
}

// Initial load
fetchUsers();
