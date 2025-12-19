// 1. SELECT ELEMENTS
const inputField = document.getElementById('todo-input');
const addButton = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

// 2. DEFINE THE FUNCTION TO ADD A TASK
function addTask() {
    // Get the value from the input
    const taskText = inputField.value;

    // Validation: Don't add empty tasks
    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create a new list item (li)
    const li = document.createElement('li');
    
    // Set the text content
    // We create a span for the text so we can style it if needed
    const span = document.createElement('span');
    span.innerText = taskText;
    li.appendChild(span);

    // Create a delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.innerText = "Delete";
    deleteBtn.classList.add('delete-btn');
    
    // Add event listener to the delete button
    deleteBtn.addEventListener('click', function() {
        todoList.removeChild(li);
    });

    // Append button to the li
    li.appendChild(deleteBtn);

    // Append the li to the ul list
    todoList.appendChild(li);

    // Clear the input field
    inputField.value = "";
}

// 3. LISTEN FOR CLICKS
addButton.addEventListener('click', addTask);

// Optional: Allow pressing "Enter" key to add task
inputField.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        addTask();
    }
});
