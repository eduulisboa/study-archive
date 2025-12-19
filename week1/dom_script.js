// 🚀 DOM MANIPULATION EXERCISES

console.log("dom_script.js is loaded and ready!");

// 1. SELECTING ELEMENTS
// Goal: Get references to the HTML elements so we can control them.

// TODO: Select the element with the id 'status-message' and save it to a variable called 'statusDisplay'
// hint: document.getElementById('status-message')
// let statusDisplay = ...
let statusDisplay = document.getElementById('status-message')

// TODO: Select the button with the id 'action-btn' and save it to a variable called 'button'
// let button = ...

let button = document.getElementById('action-btn')

// TODO: Select the box with the id 'color-box' and save it to a variable called 'box'
// let box = ...
let box = document.getElementById('color-box')


// 2. EVENTS & MANIPULATION
// Goal: Make things happen when the user interacts.

// TODO: Add an event listener to the button so that when it is clicked:
// 1. Change the text of 'statusDisplay' to "You clicked the button!" (hint: .innerText)
// 2. Change the background color of 'box' to "coral" or any color you like (hint: .style.backgroundColor)

/*
button.addEventListener('click', function() {
    // Your code here
    console.log("Button clicked!");
    
    // Change text:
    // statusDisplay.innerText = ...
    
    // Change color:
    // box.style.backgroundColor = ...
});
*/
button.addEventListener('click', function() {
    statusDisplay.innerText = "You clicked the button!"
    if (box.style.backgroundColor === "coral") {
        box.style.backgroundColor = "#2c2e23ff";
    } else {
        box.style.backgroundColor = "coral"
    }
})