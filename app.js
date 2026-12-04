const form = document.querySelector('#task-form');
const input = document.querySelector('#task-input');
const list = document.querySelector('#task-list');
const emptyState = document.querySelector('#empty-state');

let tasks = JSON.parse(localStorage.getItem('abc-demo-tasks') ?? '[]');

function save() {
  localStorage.setItem('abc-demo-tasks', JSON.stringify(tasks));
}

function render() {
  list.replaceChildren();

  tasks.forEach((task, index) => {
    const item = document.createElement('li');
    item.className = `task${task.completed ? ' completed' : ''}`;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;
    checkbox.setAttribute('aria-label', `Mark ${task.text} complete`);
    checkbox.addEventListener('change', () => {
      tasks[index].completed = checkbox.checked;
      save();
      render();
    });

    const label = document.createElement('span');
    label.className = 'task-label';
    label.textContent = task.text;

    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'delete';
    remove.textContent = 'Remove';
    remove.addEventListener('click', () => {
      tasks.splice(index, 1);
      save();
      render();
    });

    item.append(checkbox, label, remove);
    list.append(item);
  });

  emptyState.hidden = tasks.length > 0;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  tasks.unshift({ text, completed: false });
  input.value = '';
  save();
  render();
  input.focus();
});

render();
