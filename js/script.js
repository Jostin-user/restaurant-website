// Map Error Handling
function showMapError() {
    const mapContainer = document.querySelector('.map-container');
    const mapIframe = mapContainer.querySelector('iframe');
    const mapError = mapContainer.querySelector('.map-error');

    if (mapIframe && mapError) {
        mapIframe.style.display = 'none';
        mapError.style.display = 'block';
    }
}

// Check map loading on page load
document.addEventListener('DOMContentLoaded', function() {
    const mapIframe = document.querySelector('.map-container iframe');
    if (mapIframe) {
        mapIframe.addEventListener('error', showMapError);
        // Also check after a timeout in case the iframe loads but fails
        setTimeout(() => {
            if (mapIframe.contentWindow.length === 0) {
                showMapError();
            }
        }, 1500);
    }
});
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking on a link
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!hamburger.contains(event.target) && !navMenu.contains(event.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }
});