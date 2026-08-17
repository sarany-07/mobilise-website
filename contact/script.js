const steps = document.querySelectorAll('.step');
const nextBtns = document.querySelectorAll('.next-trigger');
const liquid = document.querySelector('.liquid-layer');
const currentStepUI = document.getElementById('current-step');
let currentIdx = 0;

const backBtns = document.querySelectorAll('.back-trigger');

function changeStep(direction) {
    if (direction === 'next' && currentIdx >= steps.length - 1) return;
    if (direction === 'back' && currentIdx <= 0) return;

    gsap.to(liquid, {
        top: 0,
        duration: 0.6,
        ease: "power4.inOut",
        onComplete: () => {
            steps[currentIdx].classList.remove('active');
            if (direction === 'next') currentIdx++;
            else currentIdx--;
            steps[currentIdx].classList.add('active');

            if (currentStepUI) {
                currentStepUI.innerText = `0${currentIdx + 1}`;
            }

            gsap.to(liquid, {
                top: "-100%",
                duration: 0.6,
                ease: "power4.inOut",
                onComplete: () => {
                    gsap.set(liquid, { top: "100%" });
                }
            });
        }
    });
}

// nextBtns.forEach(btn => btn.addEventListener('click', () => changeStep('next')));
backBtns.forEach(btn => btn.addEventListener('click', () => changeStep('back')));

function loadComponent(placeholderId, path) {
    const el = document.getElementById(placeholderId);
    if (!el) return;
    const src = path || el.getAttribute('data-path');
    const basePath = src.replace(/(?:nav|footer)\.html$/, '') || './';
    fetch(src)
        .then(r => { if (!r.ok) throw new Error('Failed to load ' + src); return r.text(); })
        .then(html => {
            el.innerHTML = html.replaceAll('__BASE__', basePath);
            el.querySelectorAll('script').forEach(function (s) {
                var ns = document.createElement('script');
                ns.textContent = s.textContent;
                document.body.appendChild(ns);
            });
        })
        .catch(console.error);
}

document.addEventListener('DOMContentLoaded', () => {
    loadComponent('navbar-placeholder');
    loadComponent('footer-placeholder');
});

const name = document.getElementById("name");
const brandName = document.getElementById("brand");
const servicesName = document.getElementById("service");
const emailId = document.getElementById("email");
const submitBtn = document.querySelector(".submit-trigger");
const submitMessage = document.getElementById("submitMessage");

const errors = {
    name: document.getElementById('nameError'),
    brand: document.getElementById('brandNameError'),
    service: document.getElementById('serviceError'),
    email: document.getElementById('emailError')
};

let allElements = [name, brandName, servicesName, emailId];
let allErrors = Object.values(errors);


// Helper to show/hide error
function toggleError(condition, errorEl, eleId) {

    if (condition) {
        errorEl.style.visibility = "visible";
        eleId.scrollIntoView({ behavior: "smooth", block: "center" });
        return false;
    } else {
        errorEl.style.visibility = 'hidden';
        return true;
    }
}

allElements.forEach((ele, index) => {
    ele.addEventListener("focus", () => {
        allErrors[index].style.visibility = 'hidden'
    })
})


nextBtns.forEach((ele, index) => {

    ele.addEventListener("click", () => {

        const nextStepValid = [
            toggleError(name.value.trim() === '', errors.name, name),
            toggleError(brandName.value.trim() === '', errors.brand, brandName)
        ].every(Boolean);

        if (nextStepValid) {
            changeStep('next')
        }
    })
})


const scriptURL = "https://script.google.com/macros/s/AKfycbxWL15Hs73fm7GrWm8SVhaPVdFE5Dv-vyhejWmVqFOoUsJhKNCSCefWZU1niZPfSsut/exec"
const form = document.forms["contact-form"];

document.getElementById('contact-narrative').addEventListener('submit', function (e) {
    e.preventDefault(); // Prevent default form submission

    // Validate fields
    const isValid = [
        toggleError(name.value.trim() === '', errors.name, name),
        toggleError(emailId.value.trim() === '' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailId.value), errors.email, emailId),
        toggleError(brandName.value.trim() === '', errors.brand, brandName),
        toggleError(servicesName.value.trim() === '', errors.service, servicesName)
    ].every(Boolean);

    // If all validations pass
    if (isValid) {

        submitBtn.innerText = "submitting...";
        submitBtn.disabled = true;

        const formData = new FormData(form);
        const submissionDate = new Date().toLocaleString('en-IN', {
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

        fetch(scriptURL, { method: "POST", body: formData })
            .then(() => {
                submitBtn.innerText = "SUBMITTED";
                if (submitMessage) submitMessage.classList.add('visible');
                form.reset();
            })
            .catch((err) => {
                console.error('Error:', err);
                submitBtn.innerText = "SEND INQUIRY";
                submitBtn.disabled = false;
            })

    }
});
