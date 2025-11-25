const inputBox = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function addTask() {
  const taskText = inputBox.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  let li = document.createElement("li");
  li.innerHTML = `
    <span class="task-text">${taskText}</span>
    <span class="delete">&times;</span>
  `;

  // Toggle completion
  li.querySelector(".task-text").addEventListener("click", function () {
    li.classList.toggle("completed");
  });

  // Delete task
  li.querySelector(".delete").addEventListener("click", function () {
    li.remove();
    saveData();
  });

  taskList.appendChild(li);
  inputBox.value = "";
  saveData();
}

// Save data to localStorage
function saveData() {
  localStorage.setItem("tasks", taskList.innerHTML);
}

// Show saved tasks
function showTasks() {
  taskList.innerHTML = localStorage.getItem("tasks") || "";
  // Reattach event listeners
  document.querySelectorAll("#taskList li").forEach(li => {
    li.querySelector(".task-text").addEventListener("click", function () {
      li.classList.toggle("completed");
      saveData();
    });
    li.querySelector(".delete").addEventListener("click", function () {
      li.remove();
      saveData();
    });
  });
}

showTasks();