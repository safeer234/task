// Get Elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Add Task
addTaskBtn.addEventListener("click", () => {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  // Create <li>
  const li = document.createElement("li");
  li.className = "list-group-item d-flex justify-content-between align-items-center";

  // Task Text
  const span = document.createElement("span");
  span.textContent = taskText;

  // Buttons
  const btnGroup = document.createElement("div");

  // Toggle Button
  const toggleBtn = document.createElement("button");
  toggleBtn.textContent = "✔";
  toggleBtn.className = "btn btn-success btn-sm me-2";

  toggleBtn.addEventListener("click", () => {
    span.classList.toggle("completed");
  });

  // Delete Button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "🗑";
  deleteBtn.className = "btn btn-danger btn-sm";

  deleteBtn.addEventListener("click", () => {
    taskList.removeChild(li);
  });

  // Append buttons to group
  btnGroup.appendChild(toggleBtn);
  btnGroup.appendChild(deleteBtn);

  // Append span + buttons to li
  li.appendChild(span);
  li.appendChild(btnGroup);

  // Add li to ul
  taskList.appendChild(li);

  // Clear input
  taskInput.value = "";
});
