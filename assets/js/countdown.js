/**
 * CSSA — University of Kelaniya | Coming Soon Page Logic
 * Launch Target: December 14, 2026 at 12:00 PM (Sri Lanka Standard Time, UTC+05:30)
 */
(() => {
    const LAUNCH_DATE_ISO = '2026-12-14T12:00:00+05:30';

    function padZero(value) {
        return value < 10 ? `0${value}` : `${value}`;
    }

    function initFooterYear() {
        const yearEl = document.getElementById('current-year');
        if (yearEl) {
            yearEl.textContent = new Date().getFullYear();
        }
    }

    function initCountdown() {
        const daysEl = document.getElementById('days');
        const hoursEl = document.getElementById('hours');
        const minutesEl = document.getElementById('minutes');
        const secondsEl = document.getElementById('seconds');

        if (!daysEl || !hoursEl || !minutesEl || !secondsEl) {
            return;
        }

        const targetTimestamp = new Date(LAUNCH_DATE_ISO).getTime();
        let timerId = null;

        function updateCountdown() {
            const distance = targetTimestamp - Date.now();

            if (distance <= 0) {
                daysEl.textContent = '00';
                hoursEl.textContent = '00';
                minutesEl.textContent = '00';
                secondsEl.textContent = '00';
                if (timerId !== null) {
                    clearInterval(timerId);
                }
                return;
            }

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            daysEl.textContent = padZero(days);
            hoursEl.textContent = padZero(hours);
            minutesEl.textContent = padZero(minutes);
            secondsEl.textContent = padZero(seconds);
        }

        updateCountdown();
        timerId = setInterval(updateCountdown, 1000);
    }

    document.addEventListener('DOMContentLoaded', () => {
        initFooterYear();
        initCountdown();
    });
})();
