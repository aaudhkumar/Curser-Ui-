document.addEventListener('DOMContentLoaded', function() {
    const button = document.getElementById('blue-theme-button');
    let isBlueTheme = false;

    button.addEventListener('click', function() {
        if (isBlueTheme) {
            return; // Do nothing if the theme is already blue
        }

        try {
            document.body.style.transition = 'background-color 1s, color 1s';
            document.body.style.backgroundColor = 'blue';
            document.body.style.color = 'white';
            isBlueTheme = true;
        } catch (error) {
            alert('Failed to change theme. Please try again later.');
        }
    });
});