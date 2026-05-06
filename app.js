const input = document.getElementById('todoInput');
const dateInput = document.getElementById('todoDate');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const countText = document.getElementById('countText');
const clearDoneBtn = document.getElementById('clearDoneBtn');
const tabs = document.querySelectorAll('.tab');

let todos = JSON.parse(localStorage.getItem('todos') || '[]');
let currentFilter = 'all';

function formatDate(dateStr) {
  if (!dateStr) return null;
  const [y, m, d] = dateStr.split('-');
  return `${y}.${m}.${d}`;
}

function getFiltered() {
  if (currentFilter === 'active') return todos.filter(t => !t.done);
  if (currentFilter === 'done') return todos.filter(t => t.done);
  return todos;
}

function render() {
  todoList.innerHTML = '';

  const filtered = getFiltered();

  filtered.forEach((todo) => {
    const index = todos.indexOf(todo);
    const li = document.createElement('li');
    if (todo.done) li.classList.add('done');

    const info = document.createElement('div');
    info.className = 'todo-info';
    info.addEventListener('click', () => toggle(index));

    const textSpan = document.createElement('span');
    textSpan.className = 'todo-text';
    textSpan.textContent = todo.text;
    info.appendChild(textSpan);

    if (todo.date) {
      const dateSpan = document.createElement('span');
      dateSpan.className = 'todo-date';
      dateSpan.textContent = '📅 ' + formatDate(todo.date);
      info.appendChild(dateSpan);
    }

    const btn = document.createElement('button');
    btn.textContent = '✕';
    btn.addEventListener('click', () => remove(index));

    li.appendChild(info);
    li.appendChild(btn);
    todoList.appendChild(li);
  });

  const total = todos.length;
  const doneCount = todos.filter(t => t.done).length;
  const activeCount = total - doneCount;
  countText.textContent = `전체 ${total}개 · 진행중 ${activeCount}개 · 완료 ${doneCount}개`;

  localStorage.setItem('todos', JSON.stringify(todos));
}

function addTodo() {
  const text = input.value.trim();
  if (!text) return;
  todos.push({ text, date: dateInput.value || null, done: false });
  input.value = '';
  dateInput.value = '';
  render();
}

function toggle(index) {
  todos[index].done = !todos[index].done;
  render();
}

function remove(index) {
  todos.splice(index, 1);
  render();
}

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    currentFilter = tab.dataset.filter;
    render();
  });
});

clearDoneBtn.addEventListener('click', () => {
  todos = todos.filter(t => !t.done);
  render();
});

addBtn.addEventListener('click', addTodo);
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTodo();
});

render();
