// API endpoint
const API_URL = 'https://jsonplaceholder.typicode.com/users';

// DOM elements
const loadBtn = document.getElementById('loadBtn');
const reloadBtn = document.getElementById('reloadBtn');
const usersContainer = document.getElementById('usersContainer');
const loadingDiv = document.getElementById('loading');
const errorDiv = document.getElementById('error');
const errorMessage = document.getElementById('errorMessage');

// Event listeners
loadBtn.addEventListener('click', loadUsers);
reloadBtn.addEventListener('click', reloadUsers);

/**
 * Fetch users from the API using async/await
 */
async function fetchUsers() {
    try {
        // Show loading message
        showLoading(true);
        hideError();

        // Fetch data from the API
        const response = await fetch(API_URL);

        // Check if the response is successful
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        // Parse the JSON response
        const users = await response.json();

        // Return the users data
        return users;
    } catch (error) {
        // Handle network errors or JSON parsing errors
        showError(`Failed to fetch users: ${error.message}`);
        return null;
    } finally {
        // Hide loading message (executes regardless of success or failure)
        showLoading(false);
    }
}

/**
 * Load and display users
 */
async function loadUsers() {
    // Fetch the users
    const users = await fetchUsers();

    // If fetch was successful, display users
    if (users && users.length > 0) {
        displayUsers(users);
    }
}

/**
 * Reload users (clear and fetch again)
 */
async function reloadUsers() {
    // Clear previous data
    clearUsers();

    // Fetch and display new data
    await loadUsers();
}

/**
 * Display users in the container
 * @param {Array} users - Array of user objects from the API
 */
function displayUsers(users) {
    // Clear the container
    usersContainer.innerHTML = '';

    // Create and append a card for each user
    users.forEach(user => {
        const userCard = createUserCard(user);
        usersContainer.appendChild(userCard);
    });
}

/**
 * Create a user card DOM element
 * @param {Object} user - User object containing id, name, email, address, etc.
 * @returns {HTMLElement} - The user card element
 */
function createUserCard(user) {
    // Create the card container
    const card = document.createElement('div');
    card.className = 'user-card';

    // Destructure user data (with fallback values)
    const {
        name = 'N/A',
        email = 'N/A',
        address = {}
    } = user;

    const {
        street = 'N/A',
        city = 'N/A'
    } = address;

    // Build the card HTML
    card.innerHTML = `
        <h3>${escapeHtml(name)}</h3>
        <div class="user-info">
            <div class="info-row">
                <span class="info-label">Email</span>
                <span class="info-value">${escapeHtml(email)}</span>
            </div>
            <div class="info-row">
                <span class="info-label">Address</span>
                <div class="address">
                    <div class="info-value">${escapeHtml(street)}</div>
                    <div class="info-value">${escapeHtml(city)}</div>
                </div>
            </div>
        </div>
    `;

    return card;
}

/**
 * Escape HTML special characters to prevent XSS attacks
 * @param {string} text - Text to escape
 * @returns {string} - Escaped text
 */
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return String(text).replace(/[&<>"']/g, m => map[m]);
}

/**
 * Show or hide the loading message
 * @param {boolean} show - Whether to show the loading message
 */
function showLoading(show) {
    loadingDiv.style.display = show ? 'block' : 'none';
}

/**
 * Show error message
 * @param {string} message - Error message to display
 */
function showError(message) {
    errorMessage.textContent = message;
    errorDiv.style.display = 'block';
}

/**
 * Hide error message
 */
function hideError() {
    errorDiv.style.display = 'none';
}

/**
 * Clear all user cards from the container
 */
function clearUsers() {
    usersContainer.innerHTML = '';
}
