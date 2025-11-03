const API = 'http://localhost:8080';  // ✅ points to your Spring Boot backend
const listEl = document.getElementById('todo-list');
const form = document.getElementById('todo-form');
const input = document.getElementById('title');

async function fetchTodos() {
  const res = await fetch(API);
  const todos = await res.json();
  render(todos);
}

function render(todos) {
  listEl.innerHTML = '';
  todos.forEach(t => {
    const li = document.createElement('li');
    li.className = 'todo' + (t.completed ? ' completed' : '');
    li.innerHTML = `
      <div class="left">
        <span class="title">${escapeHtml(t.title)}</span>
      </div>
      <div>
        <button class="small" data-delete="${t.id}">🗑</button>
      </div>
    `;
    listEl.appendChild(li);
  });
}

form.addEventListener('submit', async e => {
  e.preventDefault();
  const title = input.value.trim();
  if (!title) return;
  await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title })
  });
  input.value = '';
  fetchTodos();
});

listEl.addEventListener('click', async e => {
  const del = e.target.closest('[data-delete]');
  if (del) {
    const id = del.getAttribute('data-delete');
    await fetch(`${API}/${id}`, { method: 'DELETE' });
    fetchTodos();
  }
});

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));
}

// initial load
fetchTodos();
