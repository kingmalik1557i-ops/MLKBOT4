// Replace with your Apps Script Web App URL
const SHEET_URL = 'https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec';

let userId = 123456; // Example user ID
let username = 'malik'; // Example username

// Load total points from Google Sheet
async function getTotalPoints() {
    try {
        const response = await fetch(${SHEET_URL}?action=get&userId=${userId});
        const data = await response.json();
        document.getElementById('total-power').innerText = Total Power: ${data.points || 0};
    } catch (err) {
        console.error('Error fetching points:', err);
    }
}

// Update points (call when user opens bot)
async function updatePoints() {
    try {
        const response = await fetch(${SHEET_URL}?action=update&userId=${userId}&username=${username});
        const data = await response.json();
        document.getElementById('total-power').innerText = Total Power: ${data.points || 0};
    } catch (err) {
        console.error('Error updating points:', err);
    }
}

// Run when page loads
window.onload = function() {
    getTotalPoints();
    // Simulate mining on open
    updatePoints();
};