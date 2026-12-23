"use strict";
(function () {
    const form = document.getElementById('contact-form');
    const status = document.getElementById('form-status');
    if (form && status) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            status.hidden = false;
            status.classList.remove('hidden');
            form.reset();
        });
    }
})();
