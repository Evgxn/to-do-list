import getTemplate from "../templates/taskTemplate.js";
import Storage from "./classes/Storage.js";

const $tasks = document.querySelector("#tasks");
const $taskDone = document.querySelector("#taskDone");

const taskForm = document.getElementById("taskForm");
const createTask = document.getElementById("createTask");

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const task = createTask.value;

  createTask.value = "";

  const item = Storage.taskList.append(task);
  insertTemplate($tasks, getTemplate(item));
});

$tasks.addEventListener("click", (event) => {
  const task = event.target.closest(".task");

  if (event.target.classList.contains("delete")) {
    task.remove();
    Storage.taskList.delete(task.id);
  }
  if (event.target.classList.contains("complete")) {
    task.remove();
    const item = Storage.taskList.edit(task.id);

    insertTemplate($taskDone, getTemplate(item));
  }
});

function insertTemplate(to, template) {
  to.insertAdjacentHTML("beforeend", template);
}

function run() {
  const data = Storage.taskList.get();

  console.log(data);

  data.forEach((item) =>
    item.isCompleted == false
      ? insertTemplate($tasks, getTemplate(item))
      : insertTemplate($taskDone, getTemplate(item))
  );
}

window.addEventListener("load", run);
