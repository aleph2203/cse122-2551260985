'use strict';

const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const todoCount = document.getElementById('todo-count');

let todos = [
    { id: 1, text: 'Đọc chương HTML5 cơ bản', done: true },
    { id: 2, text: 'Làm bài tập CSS Grid', done: false },
    { id: 3, text: 'Quay video OBS nộp bài', done: false }
];
let nextId = 4;

function updateCount() {
    const remaining = todos.filter((todo) => !todo.done).length;
    todoCount.textContent = `Còn ${remaining} việc chưa hoàn thành`;
}

function renderTodos() {
    todoList.replaceChildren();

    todos.forEach((todo) => {
        const item = document.createElement('li');
        item.className = todo.done ? 'done' : '';

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'o-danh-dau';
        checkbox.checked = todo.done;
        checkbox.setAttribute('aria-label', `Đánh dấu hoàn thành: ${todo.text}`);
        checkbox.addEventListener('change', () => toggleTodo(todo.id));

        const text = document.createElement('span');
        text.className = 'ten-cong-viec';
        text.textContent = todo.text;
        text.addEventListener('click', () => toggleTodo(todo.id));

        const deleteButton = document.createElement('button');
        deleteButton.type = 'button';
        deleteButton.className = 'nut-xoa';
        deleteButton.textContent = 'Xóa';
        deleteButton.setAttribute('aria-label', `Xóa công việc: ${todo.text}`);
        deleteButton.addEventListener('click', () => deleteTodo(todo.id));

        item.append(checkbox, text, deleteButton);
        todoList.append(item);
    });

    updateCount();
}

function addTodo(text) {
    const cleanText = text.trim();

    if (!cleanText) {
        todoInput.focus();
        return;
    }

    todos.push({
        id: nextId,
        text: cleanText,
        done: false
    });
    nextId += 1;
    renderTodos();
    todoInput.value = '';
    todoInput.focus();
}

function toggleTodo(id) {
    todos = todos.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
    );
    renderTodos();
}

function deleteTodo(id) {
    todos = todos.filter((todo) => todo.id !== id);
    renderTodos();
}

todoForm.addEventListener('submit', (event) => {
    event.preventDefault();
    addTodo(todoInput.value);
});

renderTodos();
