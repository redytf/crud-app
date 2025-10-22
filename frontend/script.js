const apiUrl = "http://localhost:3000/users"; // backend endpoint
const userTable = document.querySelector("#userTable tbody");

// Load all users when page loads
document.addEventListener("DOMContentLoaded", loadUsers);

// Fetch and display all users
function loadUsers() {
  fetch(apiUrl)
    .then(res => res.json())
    .then(users => {
      userTable.innerHTML = users.length
        ? users
            .map(
              user => `
          <tr>
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>
              <button onclick="editUser('${user.id}', '${user.name}', '${user.email}')">Edit</button>
              <button onclick="deleteUser('${user.id}')">Delete</button>
            </td>
          </tr>
        `
            )
            .join("")
        : `<tr><td colspan="4" style="text-align:center;">No users found</td></tr>`;
    })
    .catch(err => console.error("Error loading users:", err));
}

// Create a new user
function createUser() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();

  if (!name || !email) {
    alert("⚠️ Please fill in both fields.");
    return;
  }

  fetch(apiUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email }),
  })
    .then(res => res.json())
    .then(() => {
      document.getElementById("name").value = "";
      document.getElementById("email").value = "";
      loadUsers();
    })
    .catch(err => console.error("Error creating user:", err));
}

// Delete user
function deleteUser(id) {
  if (!confirm("🗑️ Are you sure you want to delete this user?")) return;

  fetch(`${apiUrl}/${id}`, { method: "DELETE" })
    .then(res => {
      if (!res.ok) throw new Error("Failed to delete user");
      return res.json();
    })
    .then(() => loadUsers()) // ✅ Refresh table
    .catch(err => console.error("Error deleting user:", err));
}

// ✏️ Edit (Update) user
function editUser(id, currentName, currentEmail) {
  const newName = prompt("Enter new name:", currentName);
  const newEmail = prompt("Enter new email:", currentEmail);

  if (!newName || !newEmail) return;

  fetch(`${apiUrl}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: newName, email: newEmail }),
  })
    .then(res => {
      if (!res.ok) throw new Error("Failed to update user");
      return res.json();
    })
    .then(() => loadUsers()) // ✅ Refresh table
    .catch(err => console.error("Error updating user:", err));
}
