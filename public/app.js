// URL of backend API
const API_URL = "/api/tasks";

const taskList = document.getElementById("tasks");
const form = document.getElementById("addForm");
const filterButtons = document.querySelectorAll("#filters button");

let currentFilter = "all";


// Load all tasks from backend

function loadTasks() {
  fetch(API_URL)
    .then(res => res.json())
    .then(tasks => {
      showTasks(tasks);
    })
    .catch(() => {
      taskList.innerHTML = "<p>Unable to load tasks</p>";
    });
}


// Display tasks on page

function showTasks(tasks) {
  taskList.innerHTML = "";

  // Apply filter
  const visibleTasks = tasks.filter(t =>
    currentFilter === "all" ? true : t.status === currentFilter
  );

  if (visibleTasks.length === 0) {
    taskList.innerHTML = "<p>No tasks found</p>";
    return;
  }

  visibleTasks.forEach(task => {
    const card = document.createElement("div");
    card.className = "card";

    const title = document.createElement("h3");
    title.textContent = task.title;

    const desc = document.createElement("p");
    desc.textContent = task.description || "";

    const tag = document.createElement("span");
    tag.className = "tag " + task.status;
    tag.textContent = task.status.replace("-", " ");

    const select = document.createElement("select");
    ["not-started", "in-progress", "backlog", "done"].forEach(status => {
      const option = document.createElement("option");
      option.value = status;
      option.textContent = status.replace("-", " ");
      if (status === task.status) option.selected = true;
      select.appendChild(option);
    });

    select.onchange = () => {
      updateStatus(task.id, select.value);
    };

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.onclick = () => {
      deleteTask(task.id);
    };

    card.appendChild(title);
    card.appendChild(desc);
    card.appendChild(tag);
    card.appendChild(select);
    card.appendChild(delBtn);
    taskList.appendChild(card);
  });
}


// Add new task

form.onsubmit = function (e) {
  e.preventDefault();

  const title = document.getElementById("title").value.trim();
  const description = document.getElementById("description").value.trim();
  const status = document.getElementById("status").value;

  if (!title) {
    alert("Please enter task title");
    return;
  }

  fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, description, status })
  })
    .then(() => {
      form.reset();
      loadTasks();
    })
    .catch(() => alert("Error adding task"));
};


// Update task status

function updateStatus(id, newStatus) {
  fetch(`${API_URL}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status: newStatus })
  }).then(loadTasks);
}


// Delete task

function deleteTask(id) {
  if (!confirm("Delete this task?")) return;
  fetch(`${API_URL}/${id}`, { method: "DELETE" }).then(loadTasks);
}


// Filter buttons

filterButtons.forEach(btn => {
  btn.onclick = () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    loadTasks();
  };
});


// Initial load

loadTasks();
