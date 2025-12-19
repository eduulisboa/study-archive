// 🚀 STEP 2: Sending Data (POST)
// We will capture form data and send it to the API.

const form = document.getElementById('signup-form');
const responseArea = document.getElementById('response-area');
const serverResponse = document.getElementById('server-response');

// 1. Listen for the "submit" event (when user hits Enter or clicks button)
form.addEventListener('submit', async function(event) {
    
    // 🛑 STOP the page from reloading!
    // Forms naturally want to refresh the page. We must stop that.
    event.preventDefault();

    // 2. Collect the data from the inputs
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;

    // Create our data object
    const myData = {
        name: name,
        email: email
    };

    try {
        // 3. Send the POST request
        const response = await fetch('https://jsonplaceholder.typicode.com/users', {
            method: 'POST', // Important: We are SENDING, not getting
            headers: {
                'Content-Type': 'application/json' // Tell server: "I am sending JSON data"
            },
            body: JSON.stringify(myData) // Convert JS Object -> JSON String
        });

        // 4. Handle the response
        const result = await response.json();
        
        // Show the success message
        responseArea.classList.add('visible');
        serverResponse.textContent = JSON.stringify(result, null, 2);

        console.log("Success! Server said:", result);

    } catch (error) {
        console.error("Error:", error);
        alert("Failed to send data");
    }
});
