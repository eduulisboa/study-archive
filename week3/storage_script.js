// 🚀 GOAL: Make the browser remember what we type!

// 1. ACCESS: Get the textarea and buttons from HTML
// const noteArea = ...
// const saveButton = ...
// const clearButton = ...
const noteArea = document.getElementById('my-note')
const saveButton = document.getElementById('save-btn')
const clearButton = document.getElementById('clear-btn')

// 2. LOAD: When the page starts, check if there is a saved note
// Hint: localStorage.getItem('myNote')
// If it exists, put it inside noteArea.value

const savedNote = localStorage.getItem('myNote')
if (savedNote) {
    noteArea.value = savedNote
}
// 3. SAVE: When 'Save' is clicked, save the text
// saveButton.addEventListener('click', () => {
    // Hint: localStorage.setItem('myNote', ...)
    // alert('Saved!');
// });
saveButton.addEventListener('click', () => {
    localStorage.setItem('myNote', noteArea.value)
    alert('Saved!')
})

// 4. CLEAR: When 'Clear' is clicked, remove the note
// clearButton.addEventListener('click', () => {
    // Hint: localStorage.removeItem('myNote')
    // Clear the textarea value
// });
clearButton.addEventListener('click', () => {
    localStorage.removeItem('myNote')
    noteArea.value = ''
})
