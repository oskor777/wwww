function addTask() {
  const input = document.getElementById("taskInput");
  const text = input.value.trim();

  if (text === "") return alert("Iltimos task yozing!");

  const taskDiv = document.createElement("div");
  taskDiv.className = "task";

  const taskText = document.createElement("span");
  taskText.innerText = text;

  const editBtn = document.createElement("button");
  editBtn.innerText = "Edit";
  editBtn.onclick = function () {
    const newText = prompt("Yangi matn kiriting:", taskText.innerText);
    if (newText !== null && newText.trim() !== "") {
      taskText.innerText = newText;
    }
  };

  const delBtn = document.createElement("button");
  delBtn.innerText = "Delete";
  delBtn.onclick = function () {
    taskDiv.remove();
  };

  taskDiv.appendChild(taskText);
  taskDiv.appendChild(editBtn);
  taskDiv.appendChild(delBtn);

  document.getElementById("taskList").appendChild(taskDiv);

  input.value = "";
}
