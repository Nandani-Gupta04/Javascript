function initTheme() {
    const button=document.querySelector("#theme-toggle");
    if (button === null) return;

button.addEventListener("click",function(){
    document.documentElement.classList.toggle("dark");
const isDark = document.documentElement.classList.contains("dark");
if (isDark) {
            button.textContent = "Light Mode";
        } else {
            button.textContent = "Dark Mode";
        }
        button.setAttribute("aria-pressed", String(isDark));

});
}
initTheme();
function BacktoTop(){
       const button = document.querySelector("#back-to-top");

    if (button === null) return;
    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {
            button.classList.add("visible");
        } else {
            button.classList.remove("visible");
        }

    });
button.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}
BacktoTop();
function projectFilter() {

    const buttons = document.querySelectorAll("[data-filter]");
    const cards = document.querySelectorAll("[data-category]");
    const message = document.querySelector("#no-projects");

    if (!buttons.length || !cards.length) return;

    buttons.forEach(function (button) {

        button.addEventListener("click", function () {

            const filter = button.dataset.filter;
            let count = 0;

            buttons.forEach(btn =>
                btn.setAttribute("aria-pressed", String(btn === button))
            );

            cards.forEach(card => {

                const show = filter === "all" ||
                    card.dataset.category === filter;

                card.classList.toggle("hidden", !show);

                if (show) count++;

            });

            if (message) {
                message.classList.toggle("hidden", count !== 0);
            }

        });

    });

}

projectFilter();

projectFilter();

function Skills() {
    const skill1 = [
        "HTML", "CSS", "JavaScript",
        "C", "C++", "Angular", "React",
        "PHP", "Python", "Java", "SQL", "MongoDB"
    ];

    function play(skill1) {
        const list = document.querySelector("#skills-list");

        if (list === null) return;

        list.textContent = "";

        skill1.forEach(function (skill) {
            const li = document.createElement("li");
            li.textContent = skill;
            list.append(li);
        });
    }

    play(skill1);
}

Skills();
function Footer(){
    const year=document.querySelector("#year");
    if (year === null) return;
    year.textContent = new Date().getFullYear();
}
Footer();
function validate(){
    const form = document.querySelector("#contact-form");
    if (form === null) return;

    const name = document.querySelector("#name");
    const email = document.querySelector("#email");
    const message = document.querySelector("#message");

    const nameError = document.querySelector("#name-error");
    const emailError = document.querySelector("#email-error");
    const messageError = document.querySelector("#message-error");

    const status = document.querySelector("#form-status");
    const counter = document.querySelector("#message-counter");
    if(!name||!email || !message ||
        !nameError || !emailError || !messageError)return;
        message.setAttribute("maxlength", "300");
message.addEventListener("input", function () {

        const length = message.value.length;

        counter.textContent = length + " / 300";

        if (300 - length < 20) {
            counter.classList.add("warning");
        } else {
            counter.classList.remove("warning");
        }

    });
    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const userName = name.value.trim();
        const userEmail = email.value.trim();
        const userMessage = message.value.trim();

        let valid = true;

        nameError.textContent = "";
        emailError.textContent = "";
        messageError.textContent = "";

        if (status !== null) {
            status.textContent = "";
        }
        if (userName === "") {
            nameError.textContent = "Please enter your name.";
            valid = false;
        }

        const at = userEmail.indexOf("@");
        const dot = userEmail.lastIndexOf(".");

        if (
            userEmail.includes(" ") ||
            at <= 0 ||
            dot <= at + 1 ||
            dot === userEmail.length - 1
        ) {
            emailError.textContent = "Please enter valid email.";
            valid = false;
        }

        if (userMessage.length < 10) {
            messageError.textContent =
                "Message must be at least 10 characters.";

            valid = false;
        }

        if (!valid) {

            if (userName === "") {
                name.focus();
            } else if (
                userEmail.includes(" ") ||
                at <= 0 ||
                dot <= at + 1 ||
                dot === userEmail.length - 1
            ) {
                email.focus();
            } else {
                message.focus();
            }

            return;
        }

        if (status !== null) {
            status.textContent =
                "Thanks, " + userName + "! Your message was received.";
        }

        form.reset();

        counter.textContent = "0 / 300";
        counter.classList.remove("warning");

    });

}
validate();