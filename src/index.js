document.addEventListener("DOMContentLoaded", () => {
  // your code here
  const form = document.getElementById("create-task-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
  });

  const taskInput = document.getElementById("new-task-description");
  
  buildToDo(taskInput);
  form.reset(); 

  function buildToDo(task) {
    const taskList = document.getElementById("task");
    const li = document.createElement("li");
    li.textContent = task;
    taskList.appendChild(li);
  }
});
