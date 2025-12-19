const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

const API_URL = 'https://jsonplaceholder.typicode.com/todos';

// 1. GET - Load Tasks on Start
async function loadTodos() {
    try {
        // Limit to 5 for cleanliness
        const response = await fetch(`${API_URL}?_limit=5`);
        const todos = await response.json();
        
        todos.forEach(todo => {
            addTodoToDOM(todo); // Re-use our helper function
        });
    } catch (error) {
        console.error("Error loading todos:", error);
    }
}

// 2. POST - Add New Task
todoForm.addEventListener('submit', async function(event) {
    event.preventDefault();

    const title = todoInput.value;

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            body: JSON.stringify({
                title: title,
                completed: false
            }),
            headers: {
                'Content-type': 'application/json; charset=UTF-8',
            },
        });

        const newTodo = await response.json();
        
        // JSONPlaceholder always returns ID 201 for new items
        // In a real app, this would be a real unique ID
        console.log("Created:", newTodo);

        addTodoToDOM(newTodo);
        todoInput.value = ''; // Clear input

    } catch (error) {
        alert("Failed to add task!");
    }
});

// 3. DELETE - Remove Task
async function deleteTodo(id, elementToRemove) {
    try {
        await fetch(`${API_URL}/${id}`, {
            method: 'DELETE',
        });

        // If server says OK, remove it from screen
        elementToRemove.remove();
        console.log(`Deleted task ${id}`);

    } catch (error) {
        alert("Could not delete task");
    }
}

// Helper: Create HTML for a task
function addTodoToDOM(todo) {
    const li = document.createElement('li');
    
    // Safety check: JSONPlaceholder sometimes returns weird IDs for POST
    // We'll use the title if ID is missing (just for this demo)
    
    li.innerHTML = `
        <span>${todo.title}</span>
        <button class="delete-btn" title="Delete">🗑️</button>
    `;

    // Add Delete Click Event SPECIFICALLY to this button
    const deleteBtn = li.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', () => {
        deleteTodo(todo.id, li);
    });

    // Optional: Click text to toggle complete (Local visual only)
    li.addEventListener('click', (e) => {
        if(e.target !== deleteBtn) {
            li.classList.toggle('completed');
        }
    });

    // Add to top of list
    todoList.prepend(li);
}

// Start the app!
loadTodos();
