document.addEventListener('DOMContentLoaded', function() {
    const blueButton = document.getElementById('blueButton');
    blueButton.addEventListener('click', function() {
        if (document.body.style.backgroundColor === 'blue') {
            return; // No action if already blue
        }
        document.body.style.backgroundColor = 'blue';
        document.body.style.color = 'white';
        // Smooth transition effect
        document.body.style.transition = 'background-color 1s, color 1s';
    });
});