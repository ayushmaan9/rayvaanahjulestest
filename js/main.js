document.addEventListener('DOMContentLoaded', () => {

    // --- FAB Logic ---
    const fab = document.querySelector('.fab');
    if (fab) {
        fab.addEventListener('click', () => {
            fab.classList.toggle('active');
        });
    }

    // --- Welcome Popup Logic ---
    const welcomePopup = document.querySelector('.welcome-popup');
    if (welcomePopup) {
        setTimeout(() => {
            welcomePopup.classList.add('show');
        }, 7000);

        const closeWelcomePopup = welcomePopup.querySelector('.close-popup');
        if (closeWelcomePopup) {
            closeWelcomePopup.addEventListener('click', () => {
                welcomePopup.classList.remove('show');
            });
        }
    }

    // --- Exit-Intent Popup Logic ---
    const exitIntentPopup = document.querySelector('.exit-intent-popup');
    if (exitIntentPopup) {
        document.addEventListener('mouseout', (e) => {
            if (!e.relatedTarget && !localStorage.getItem('exitIntentShown')) {
                exitIntentPopup.classList.add('show');
                localStorage.setItem('exitIntentShown', 'true');
            }
        });

        const closeExitIntentPopup = exitIntentPopup.querySelector('.close-popup');
        if (closeExitIntentPopup) {
            closeExitIntentPopup.addEventListener('click', () => {
                exitIntentPopup.classList.remove('show');
            });
        }
    }

});
