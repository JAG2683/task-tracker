let tasks = [];

const taskForm = document.getElementById("taskForm");
const taskTable = document.getElementById("taskTable");

function handleSubmission(event) {
  event.preventDefault();

  const taskName = document.getElementById("taskName").value;
  const taskDescription = document.getElementById("taskDescription").value;
  const taskDeadline = document.getElementById("taskDeadline").value;

  if (!taskName || !taskDeadline) {
    alert("Task name and deadline are required!");
    return;
  }

  tasks.push({
    name: taskName,
    description: taskDescription,
    deadline: taskDeadline,
    completed: false
  });

  render();
}

function render() {
  taskTable.innerHTML = `
    <tr>
      <th>Task</th>
      <th>Description</th>
      <th>Deadline</th>
      <th>Action</th>
    </tr>
    ${tasks.map((task, index) => `
      <tr style="${task.completed ? 'text-decoration: line-through;' : ''}">
        <td>${task.name}</td>
        <td>${task.description}</td>
        <td>${task.deadline}</td>
        <td>
          <button onclick="markTaskComplete(${index})">Complete</button>
          <button onclick="removeTask(${index})">Remove</button>
        </td>
      </tr>
    `).join("")}
  `;
}

function markTaskComplete(index) {
  tasks[index].completed = true;
  render();
}

function removeTask(index) {
  tasks.splice(index, 1);
  render();
}

function init() {
  taskTable.innerHTML = "";
  tasks = [];
  render();
}

taskForm.addEventListener("submit", handleSubmission);
init();
