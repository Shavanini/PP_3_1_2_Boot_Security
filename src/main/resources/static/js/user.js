const currentUserUrl = '/api/user';

document.addEventListener('DOMContentLoaded', async function () {
    await loadCurrentUser();
});

async function loadCurrentUser() {
    const response = await fetch(currentUserUrl);

    if (!response.ok) {
        alert('Ошибка загрузки пользователя');
        return;
    }

    const user = await response.json();
    renderCurrentUser(user);
}

function renderCurrentUser(user) {
    const tableBody = document.getElementById('userTableBody');

    tableBody.innerHTML = `
        <tr>
            <td>${user.id}</td>
            <td>${escapeHtml(user.name)}</td>
            <td>${escapeHtml(user.surname)}</td>
            <td>${user.age}</td>
            <td>${escapeHtml(user.username)}</td>
            <td>${formatRoles(user.roles)}</td>
        </tr>
    `;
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