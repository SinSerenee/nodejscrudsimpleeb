const userForm = document.getElementById('userForm');
const userIdInput = document.getElementById('userId');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const ageInput = document.getElementById('age');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');
const userTableBody = document.querySelector('#userTable tbody');

const API_URL = window.location.origin + '/api/users';

async function loadUsers() {
  try {
    const response = await fetch(API_URL);
    const users = await response.json();
    userTableBody.innerHTML = '';

    users.forEach(user => {
      const row = userTableBody.insertRow();
      row.insertCell(0).textContent = user.id;
      row.insertCell(1).textContent = user.name;
      row.insertCell(2).textContent = user.email;
      row.insertCell(3).textContent = user.age;

      const actionsCell = row.insertCell(4);
      const editButton = document.createElement('button');
      editButton.textContent = 'Edit';
      editButton.className = 'edit-btn';
      editButton.onclick = () => editUser(user);
      actionsCell.appendChild(editButton);

      const deleteButton = document.createElement('button');
      deleteButton.textContent = 'Hapus';
      deleteButton.className = 'delete-btn';
      deleteButton.onclick = () => deleteUser(user.id);
      actionsCell.appendChild(deleteButton);
    });
  } catch (error) {
    console.error('Error loading users:', error);
  }
}

userForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = userIdInput.value;
  const userData = { 
    name: nameInput.value, 
    email: emailInput.value, 
    age: parseInt(ageInput.value) 
  };

  try {
    let response;
    if (id) {
      response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });
    } else {
      response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });
    }

    if (response.ok) {
      userForm.reset();
      userIdInput.value = '';
      submitBtn.textContent = 'Tambah User';
      cancelBtn.style.display = 'none';
      loadUsers();
    } else {
      const errorData = await response.json();
      alert('Gagal menyimpan user: ' + errorData.message);
    }
  } catch (error) {
    console.error('Error saving user:', error);
    alert('Terjadi kesalahan saat menyimpan user.');
  }
});

function editUser(user) {
  userIdInput.value = user.id;
  nameInput.value = user.name;
  emailInput.value = user.email;
  ageInput.value = user.age;
  submitBtn.textContent = 'Update User';
  cancelBtn.style.display = 'inline-block';
}

cancelBtn.addEventListener('click', () => {
  userForm.reset();
  userIdInput.value = '';
  submitBtn.textContent = 'Tambah User';
  cancelBtn.style.display = 'none';
});

async function deleteUser(id) {
  if (confirm('Apakah Anda yakin ingin menghapus user ini?')) {
    try {
      const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (response.ok) {
        loadUsers();
      } else {
        const errorData = await response.json();
        alert('Gagal menghapus user: ' + errorData.message);
      }
    } catch (error) {
      console.error('Error deleting user:', error);
      alert('Terjadi kesalahan saat menghapus user.');
    }
  }
}

document.addEventListener('DOMContentLoaded', loadUsers);
