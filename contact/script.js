function loadComponent(placeholderId, path) {
    var placeholder = document.getElementById(placeholderId);
    if (!placeholder) return;

    var source = path || placeholder.getAttribute('data-path');
    var basePath = source.replace(/(?:nav|footer)\.html$/, '') || './';

    fetch(source)
        .then(function (response) {
            if (!response.ok) throw new Error('Failed to load ' + source);
            return response.text();
        })
        .then(function (html) {
            placeholder.innerHTML = html.replaceAll('__BASE__', basePath);
            placeholder.querySelectorAll('script').forEach(function (script) {
                var newScript = document.createElement('script');
                newScript.textContent = script.textContent;
                document.body.appendChild(newScript);
            });
        })
        .catch(function (error) {
            if (window.location.protocol !== 'file:') console.error(error);
        });
}

document.addEventListener('DOMContentLoaded', function () {
    loadComponent('navbar-placeholder');
    loadComponent('footer-placeholder');

    var scriptURL = 'https://script.google.com/macros/s/AKfycbyiIqsz5qR9hUtRoDzyzfET21hTLldpESUDKyvDw5XC2cv76iBfNIqhLos8MvON_koM/exec';
    var scriptURlBackup = 'https://script.google.com/macros/s/AKfycbyxOJjhKUvkhYFSh7W-fmhVx_OSpp8Gfo96kOHzjBRlPHFDxRCzgD7LPguoqgV29RUqNA/exec';
    var form = document.getElementById('contactForm');
    var nameField = document.getElementById('fullName');
    var emailField = document.getElementById('workEmail');
    var commentsField = document.getElementById('comments');
    var consentField = document.getElementById('consent');
    var serviceField = document.getElementById('serviceField');
    var honeypot = document.getElementById('website');
    var submitButton = form.querySelector('.submit-button');
    var submitLabel = submitButton.querySelector('span:first-child');
    var formStatus = document.getElementById('formStatus');

    var errors = {
        name: document.getElementById('nameError'),
        email: document.getElementById('emailError'),
        comments: document.getElementById('commentsError'),
        consent: document.getElementById('consentError')
    };

    function setFieldError(field, errorElement, message) {
        errorElement.textContent = message;
        field.setAttribute('aria-invalid', message ? 'true' : 'false');
    }

    function validateForm() {
        var firstInvalidField = null;
        var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        var nameError = nameField.value.trim().length < 2 ? 'Please enter your full name.' : '';
        var emailError = !emailPattern.test(emailField.value.trim()) ? 'Please enter a valid work email address.' : '';
        var commentsError = commentsField.value.trim().length < 10 ? 'Please tell us a little more about your enquiry.' : '';
        var consentError = !consentField.checked ? 'Please agree before submitting the form.' : '';

        setFieldError(nameField, errors.name, nameError);
        setFieldError(emailField, errors.email, emailError);
        setFieldError(commentsField, errors.comments, commentsError);
        setFieldError(consentField, errors.consent, consentError);

        if (nameError) firstInvalidField = nameField;
        else if (emailError) firstInvalidField = emailField;
        else if (commentsError) firstInvalidField = commentsField;
        else if (consentError) firstInvalidField = consentField;

        if (firstInvalidField) firstInvalidField.focus();
        return !firstInvalidField;
    }

    [nameField, emailField, commentsField].forEach(function (field) {
        field.addEventListener('input', function () {
            var errorElement = document.getElementById(field.getAttribute('aria-describedby'));
            if (field.getAttribute('aria-invalid') === 'true') setFieldError(field, errorElement, '');
        });
    });

    consentField.addEventListener('change', function () {
        if (consentField.checked) setFieldError(consentField, errors.consent, '');
    });

    form.addEventListener('submit', function (event) {
        event.preventDefault();
        formStatus.textContent = '';
        formStatus.classList.remove('is-error');

        if (honeypot.value) return;
        if (!validateForm()) return;

        serviceField.value = commentsField.value.trim();
        submitButton.disabled = true;
        submitLabel.textContent = 'Submitting…';

        var formData = new FormData(form);
        var submissionDate = new Date().toLocaleString('en-IN', {
            timeZone: 'Asia/Kolkata',
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
        });
        formData.append('Date', submissionDate);

        fetch(scriptURL, { method: 'POST', body: formData })
            .then(function (response) {
                if (!response.ok) throw new Error('The form service returned an error.');
                return response.text();
            })
            .then(function (responseText) {
                if (responseText.trim().charAt(0) === '{') {
                    var result = JSON.parse(responseText);
                    if (result.success === false) throw new Error(result.message || 'Submission failed.');
                }

                form.reset();
                formStatus.textContent = 'Thank you. Your enquiry has been submitted and our team will be in touch soon.';
                submitLabel.textContent = 'Submitted';
            })
            .catch(function (error) {
                console.error('Contact form error:', error);
                formStatus.textContent = 'We could not submit your enquiry. Please try again or contact us directly.';
                formStatus.classList.add('is-error');
                submitLabel.textContent = 'Send enquiry';
            })
            .finally(function () {
                submitButton.disabled = false;
            });
        fetch(scriptURlBackup, { method: 'POST', body: formData })
    });
});
