document.addEventListener('DOMContentLoaded', function() {
    const button = document.getElementById('blue-theme-button');
    button.addEventListener('click', function() {
        document.body.style.transition = 'background-color 1s';
        document.body.style.backgroundColor = 'blue';
        document.body.style.color = 'white';
    });
});