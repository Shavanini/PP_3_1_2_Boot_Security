const usersUrl = '/api/admin/users';
const rolesUrl = '/api/admin/roles';

let allRoles = [];

document.addEventListener('DOMContentLoaded', async function () {
    await loadRoles();
    await loadUsers();

    document.getElementById('newUserForm').addEventListener('submit', createUser);
    document.getElementById('editUserForm').addEventListener('submit', updateUser);
    document.getElementById('deleteUserForm').addEventListener('submit', deleteUser);
});

async function loadUsers() {
    const response = await fetch(usersUrl);

    if (!response.ok) {
        alert('Ошибка загрузки пользователей');
        return;
    }

    const users = await response.json();
    renderUsersTable(users);
}

async function loadRoles() {
    const response = await fetch(rolesUrl);

    if (!response.ok) {
        alert('Ошибка загрузки ролей');
        return;
    }

    allRoles = await response.json();

    fillRolesSelect(document.getElementById('newRoles'), []);
    fillRolesSelect(document.getElementById('editRoles'), []);
    fillRolesSelect(document.getElementById('deleteRoles'), []);
}

function renderUsersTable(users) {
    const tableBody = document.getElementById('usersTableBody');
    tableBody.innerHTML = '';

    users.forEach(user => {
        const row = document.createElement('tr');

        row.innerHTML = `
            <td>${user.id}</td>
            <td>${escapeHtml(user.name)}</td>
            <td>${escapeHtml(user.surname)}</td>
            <td>${user.age}</td>
            <td>${escapeHtml(user.username)}</td>
            <td>${formatRoles(user.roles)}</td>
            <td>
                <button type="button"
                        class="btn btn-info text-white"
                        onclick="openEditModal(${user.id})">
                    Edit
                </button>
            </td>
            <td>
                <button type="button"
                        class="btn btn-danger"
                        onclick="openDeleteModal(${user.id})">
                    Delete
                </button>
            </td>
        `;

        tableBody.appendChild(row);
    });
}

async function openEditModal(id) {
    const response = await fetch(`${usersUrl}/${id}`);

    if (!response.ok) {
        alert('Пользователь не найден');
        return;
    }

    const user = await response.json();

    document.getElementById('editId').value = user.id;
    document.getElementById('editName').value = user.name;
    document.getElementById('editSurname').value = user.surname;
    document.getElementById('editAge').value = user.age;
    document.getElementById('editUsername').value = user.username;
    document.getElementById('editPassword').value = '';

    const selectedRoleIds = user.roles.map(role => role.id);
    fillRolesSelect(document.getElementById('editRoles'), selectedRoleIds);

    $('#editModal').modal('show');
}

async function openDeleteModal(id) {
    const response = await fetch(`${usersUrl}/${id}`);

    if (!response.ok) {
        alert('Пользователь не найден');
        return;
    }

    const user = await response.json();

    document.getElementById('deleteId').value = user.id;
    document.getElementById('deleteName').value = user.name;
    document.getElementById('deleteSurname').value = user.surname;
    document.getElementById('deleteAge').value = user.age;
    document.getElementById('deleteUsername').value = user.username;

    const selectedRoleIds = user.roles.map(role => role.id);
    fillRolesSelect(document.getElementById('deleteRoles'), selectedRoleIds);

    $('#deleteModal').modal('show');
}

async function createUser(event) {
    event.preventDefault();

    const user = {
        name: document.getElementById('newName').value,
        surname: document.getElementById('newSurname').value,
        age: Number(document.getElementById('newAge').value),
        username: document.getElementById('newUsername').value,
        password: document.getElementById('newPassword').value,
        roleIds: getSelectedRoleIds(document.getElementById('newRoles'))
    };

    const response = await fetch(usersUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(user)
    });

    if (!response.ok) {
        alert('Ошибка создания пользователя');
        return;
    }

    document.getElementById('newUserForm').reset();

    await loadUsers();

    $('#users-table-tab').tab('show');
}

async function updateUser(event) {
    event.preventDefault();

    const id = document.getElementById('editId').value;

    const user = {
        name: document.getElementById('editName').value,
        surname: document.getElementById('editSurname').value,
        age: Number(document.getElementById('editAge').value),
        username: document.getElementById('editUsername').value,
        password: document.getElementById('editPassword').value,
        roleIds: getSelectedRoleIds(document.getElementById('editRoles'))
    };

    const response = await fetch(`${usersUrl}/${id}`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(user)
    });

    if (!response.ok) {
        alert('Ошибка редактирования пользователя');
        return;
    }

    $('#editModal').modal('hide');

    await loadUsers();
}

async function deleteUser(event) {
    event.preventDefault();

    const id = document.getElementById('deleteId').value;

    const response = await fetch(`${usersUrl}/${id}`, {
        method: 'DELETE'
    });

    if (!response.ok) {
        alert('Ошибка удаления пользователя');
        return;
    }

    $('#deleteModal').modal('hide');

    await loadUsers();
}

function fillRolesSelect(selectElement, selectedRoleIds) {
    selectElement.innerHTML = '';

    allRoles.forEach(role => {
        const option = document.createElement('option');
        option.value = role.id;
        option.textContent = role.shortName;

        if (selectedRoleIds.includes(role.id)) {
            option.selected = true;
        }

        selectElement.appendChild(option);
    });
}

function getSelectedRoleIds(selectElement) {
    return Array.from(selectElement.selectedOptions)
            .map(option => Number(option.value));
}

function formatRoles(roles) {
    return roles
            .map(role => escapeHtml(role.shortName))
            .join(' ');
}

function escapeHtml(value) {
    if (value === null || value === undefined) {
        return '';
    }

    return String(value)
            .replaceAll('&', '&amp;')
            .replaceAll('<', '&lt;')
            .replaceAll('>', '&gt;')
            .replaceAll('"', '&quot;')
            .replaceAll("'", '&#039;');
}