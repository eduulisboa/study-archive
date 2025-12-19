// 🚀 USER INPUT EXERCISES

console.log("input_script.js is loaded!");

// 1. SELECT ELEMENTS
// Goal: Get references to the input, button, and output div.

// TODO: Select the input field (id="name-input") and save it to 'nameInput'
let nameInput = document.getElementById('name-input');

// TODO: Select the button (id="greet-btn") and save it to 'greetButton'
let greetButton = document.getElementById('greet-btn');

// TODO: Select the output div (id="output-message") and save it to 'outputDiv'
let outputDiv = document.getElementById('output-message');


// 2. ADD EVENT LISTENER
// Goal: When button is clicked, read the value and show a message.

/* 
   Steps inside the function:
   1. Get the value from the input field (hint: nameInput.value)
   2. Create a greeting string: "Hello, " + value + "!"
   3. Update the outputDiv.innerText with the greeting
*/

greetButton.addEventListener('click', function() {
    let name = nameInput.value;
    let greeting = "Hello, " + name + "!";
    outputDiv.innerText = greeting;
});
