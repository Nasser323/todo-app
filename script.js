let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");
let taskCount = document.getElementById("taskCount");
let searchInput = document.getElementById("searchInput");

let tasks = [];

if (localStorage.getItem("tasks")) {
    tasks = JSON.parse(localStorage.getItem("tasks"));
    showTasks();
}

addBtn.addEventListener("click", function () {

    if (taskInput.value.trim() == "") {
        return;
    }

    let task = {
        text: taskInput.value,
        done: false
    };

    tasks.push(task);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    taskInput.value = "";

    showTasks();

});

function showTasks() {

    taskList.innerHTML = "";

    for (let i = 0; i < tasks.length; i++) {

        let li = document.createElement("li");
        li.className = "task";

        let check = document.createElement("input");
        check.type = "checkbox";
        check.checked = tasks[i].done;

        let text = document.createElement("span");
        text.innerText = tasks[i].text;

        if (tasks[i].done) {
            text.className = "done";
        }

        check.addEventListener("change", function () {

            tasks[i].done = check.checked;

            localStorage.setItem("tasks", JSON.stringify(tasks));

            showTasks();

        });

        let edit = document.createElement("button");
        edit.innerText = "Edit";
        edit.className = "editBtn";

        edit.onclick = function () {

            let newTask = prompt("Edit task", tasks[i].text);

            if (newTask != null && newTask.trim() != "") {

                tasks[i].text = newTask;

                localStorage.setItem("tasks", JSON.stringify(tasks));

                showTasks();

            }

        };

        let del = document.createElement("button");
        del.innerText = "Delete";
        del.className = "deleteBtn";

        del.onclick = function () {

            tasks.splice(i, 1);

            localStorage.setItem("tasks", JSON.stringify(tasks));

            showTasks();

        };

        li.appendChild(check);
        li.appendChild(text);
        li.appendChild(edit);
        li.appendChild(del);

        taskList.appendChild(li);

    }

    taskCount.innerText = tasks.length;

}

searchInput.addEventListener("keyup", function () {

    let word = searchInput.value.toLowerCase();

    let allTasks = document.querySelectorAll(".task");

    for (let i = 0; i < allTasks.length; i++) {

        let text = allTasks[i].querySelector("span").innerText.toLowerCase();

        if (text.includes(word)) {
            allTasks[i].style.display = "flex";
        } else {
            allTasks[i].style.display = "none";
        }

    }

});