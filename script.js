// script.js

// Function to trigger confetti animation
function triggerConfetti() {
    // Create your confetti animation logic here, example:
    const canvas = document.createElement('canvas');
    document.body.appendChild(canvas);
    // Set up and run your confetti animation...
}

// Handling Yes and No button clicks
document.getElementById('yesButton').addEventListener('click', function() {
    alert('You clicked Yes!');
    triggerConfetti();
});

document.getElementById('noButton').addEventListener('click', function() {
    alert('You clicked No!');
});
