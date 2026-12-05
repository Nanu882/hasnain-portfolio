alert("Thank you for visiting Hasnain.dev!");

function showMessage() {
    document.getElementById("message").innerText =
        "Thank you for visiting Hasnain.dev!";
}

function changeTheme() {
    document.body.classList.toggle("light-mode");
}

// Digital Clock
function updateClock() {
    let now = new Date();
    document.getElementById("clock").innerText =
        now.toLocaleTimeString();
}

setInterval(updateClock, 1000);
updateClock();

// Calculator
function calculate(operator) {
    let first = document.getElementById("num1").value;
    let second = document.getElementById("num2").value;

    if (first === "" || second === "") {
        document.getElementById("result").innerText =
            "Please enter both numbers!";
        return;
    }

    let a = Number(first);
    let b = Number(second);
    let result;

    if (operator === "+") result = a + b;
    else if (operator === "-") result = a - b;
    else if (operator === "*") result = a * b;
    else if (operator === "/") {
        result = b === 0 ? "Cannot divide by zero" : a / b;
    }

    document.getElementById("result").innerText =
        "Result: " + result;
}

function clearCalculator() {
    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    document.getElementById("result").innerText = "Result: 0";
}

// To-Do List
function createTask(task, completed = false) {
    let li = document.createElement("li");
    li.dataset.completed = String(completed);

    let taskText = document.createTextNode(task);
    li.appendChild(taskText);

    if (completed) {
        li.style.textDecoration = "line-through";
    }

    li.onclick = function() {
        let isCompleted = li.dataset.completed === "true";
        li.dataset.completed = String(!isCompleted);

        li.style.textDecoration =
            isCompleted ? "none" : "line-through";

        saveTasks();
        updateTaskCounters();
    };

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";

    deleteBtn.onclick = function(event) {
        event.stopPropagation();
        li.remove();
        saveTasks();
        updateTaskCounters();
    };

    li.appendChild(deleteBtn);
    document.getElementById("taskList").appendChild(li);
}

function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    createTask(task);
    input.value = "";

    saveTasks();
    updateTaskCounters();
}

function updateTaskCounters() {
    let tasks = document.querySelectorAll("#taskList li");

    let completed = document.querySelectorAll(
        "#taskList li[data-completed='true']"
    ).length;

    document.getElementById("taskCounter").innerText =
        "Total Tasks: " + tasks.length;

    document.getElementById("completedCounter").innerText =
        "Completed Tasks: " + completed;
}

// Save tasks in browser
function saveTasks() {
    let tasks = [];

    document.querySelectorAll("#taskList li").forEach(function(li) {
        tasks.push({
            text: li.firstChild.textContent,
            completed: li.dataset.completed === "true"
        });
    });

    localStorage.setItem("myTasks", JSON.stringify(tasks));
}

// Load saved tasks when website opens
function loadTasks() {
    let savedTasks = JSON.parse(
        localStorage.getItem("myTasks") || "[]"
    );

    savedTasks.forEach(function(task) {
        createTask(task.text, task.completed);
    });

    updateTaskCounters();
}

loadTasks();


