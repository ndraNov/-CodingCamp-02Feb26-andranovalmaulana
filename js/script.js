// Menyimpan semua todo
let todos = [];
let currentFilter = "all"; // all | pending | completed


// Ambil elemen penting

const deleteAll = document.getElementById("deleteAll-btn");;
const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoDate = document.getElementById("todo-date");
const todoBody = document.getElementById("todo-body");
const filterBtn = document.getElementById("filter-btn");

filterBtn.addEventListener("click", function () {

    if (currentFilter === "all") {
        currentFilter = "pending";
        filterBtn.innerText = "Pending";
    }
    else if (currentFilter === "pending") {
        currentFilter = "completed";
        filterBtn.innerText = "Completed";
    }
    else {
        currentFilter = "all";
        filterBtn.innerText = "All";
    }

    renderTodos();
});

// urutan filter
const filters = ["all", "pending", "completed"];
let filterIndex = 0;

filterBtn.addEventListener("click", function () {
    filterIndex++;

    if (filterIndex >= filters.length) {
        filterIndex = 0;
    }

    currentFilter = filters[filterIndex];

    // Ubah teks tombol
    if (currentFilter === "all") {
        filterBtn.innerText = "All";
    } 
    else if (currentFilter === "pending") {
        filterBtn.innerText = "Pending";
    } 
    else {
        filterBtn.innerText = "Completed";
    }

    renderTodos();
});



// Event submit form → panggil addTodo()
todoForm.addEventListener("submit", function (e) {
    e.preventDefault();
    addTodo();
});

// FUNCTION ADD TODO
function addTodo() {
    if (todoInput.value.trim() === "" || todoDate.value === "") {
        alert("Please enter a todo and select a date.");
        return;
    }

    const newTodo = {
        text: todoInput.value.trim(),
        date: todoDate.value,
        status: "Pending"
    };

    todos.push(newTodo);
    console.log("Todos sekarang:", todos);

    // Reset input
    todoInput.value = "";
    todoDate.value = "";

    renderTodos();
}

// FUNCTION RENDER TODOS
function renderTodos() {
    todoBody.innerHTML = "";

    // Filter data
    let filteredTodos = todos;

    if (currentFilter === "pending") {
        filteredTodos = todos.filter(todo => todo.status === "Pending");
    } 
    else if (currentFilter === "completed") {
        filteredTodos = todos.filter(todo => todo.status === "Completed");
    }

    // Jika kosong
    if (filteredTodos.length === 0) {
        todoBody.innerHTML = "<p>No task found</p>";
        return;
    }

    // Tampilkan todo
    filteredTodos.forEach(function (todo, index) {
        const todoItem = document.createElement("div");

        todoItem.className =
            "grid grid-cols-4 items-center bg-slate-800 text-slate-200 rounded-lg px-4 py-3 mb-2";

        todoItem.innerHTML = `
            <div>${todo.text}</div>
            <div>${todo.date}</div>
            <div class="text-center cursor-pointer text-${
                todo.status === "Pending" ? "yellow" : "green"
            }-400"
                 onclick="toggleStatus(${index})">
                ${todo.status}
            </div>
            <div class="text-center">
                <button 
                    onclick="deleteTodo(${index})"
                    class="text-red-400 hover:text-red-600">
                    Delete
                </button>
            </div>
        `;

        todoBody.appendChild(todoItem);
    });

}



// FUNCTION DELETE TODO
function deleteTodo(index) {
    todos.splice(index, 1);
    renderTodos();
}

// Function Delete All Todos
function deleteAllTodos() {
    if (todos.length === 0) {
        alert("No todos to delete.");
        return;
    }

    if (confirm("Are you sure you want to delete all todos?")) {
        todos = [];
        renderTodos();
    }
}


function setFilter(filter) {
    currentFilter = filter;

    if (currentFilter === "all") {
            currentFilter = "pending";
        } else if (currentFilter === "pending") {
            currentFilter = "completed";
        } else {
            currentFilter = "all";
        }

        renderTodos();
};

// FUNCTION TOGGLE STATUS
function toggleStatus(index) {
    if (todos[index].status === "Pending") { 
        todos[index].status = "Completed";
    } else {
        todos[index].status = "Pending";
    }
    renderTodos();
}


