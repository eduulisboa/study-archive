// 🚀 STEP 1: Understand the Goal
// We want to get data from the internet (an API) and show it on our page.
// We will use a fake API called JSONPlaceholder.

const loadButton = document.getElementById('load-btn');
const userList = document.getElementById('user-list');

// API URL (The "Address" where the data lives)
const API_URL = 'https://jsonplaceholder.typicode.com/users';

async function fetchUsers() {
    // 1. Show loading state (optional but good UX)
    loadButton.innerText = "Loading...";
    loadButton.disabled = true;

    try {
        // 2. Go get the data! 🐶
        // 'await' waits for the data to come back before moving on.
        const response = await fetch(API_URL);

        // 3. Convert the response to JSON (JavaScript Object)
        const users = await response.json();

        // console.log(users); // Check the console to see the raw data!

        // 4. Display the data
        displayUsers(users);

    } catch (error) {
        console.error("Error fetching data:", error);
        alert("Something went wrong! Check the console.");
    } finally {
        // 5. Reset button
        loadButton.innerText = "Load Users";
        loadButton.disabled = false;
    }
}

function displayUsers(usersArray) {
    // Clear the list first so we don't duplicate
    userList.innerHTML = '';

    // Loop through each user and create HTML for them
    usersArray.forEach(user => {
        // Create List Item
        const li = document.createElement('li');
        li.className = 'user-card';

        // Create HTML content (using template literals ``)
        li.innerHTML = `
            <div class="avatar">${user.name.charAt(0)}</div>
            <div class="info">
                <h3>${user.name}</h3>
                <p>📞 ${user.phone}</p>
                <p>📧 ${user.email}</p>
                <p>🌐 ${user.website}</p>
            </div>
        `;

        // Add to the list
        userList.appendChild(li);
    });
}

// Add Click Event
loadButton.addEventListener('click', fetchUsers);
