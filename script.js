document.addEventListener('DOMContentLoaded', function() {
    const blueButton = document.getElementById('blueButton');
    blueButton.addEventListener('click', function() {
        if (document.body.classList.contains('blue-theme')) {
            return; // Do nothing if the theme is already blue
        }
        document.body.classList.add('blue-theme');
    });
});