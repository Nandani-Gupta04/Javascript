function loadJSON(key,fallback){
    try{
        const value=localStorage.getItem(key);
    
    if (value === null) {
            return fallback;
        }
        return JSON.parse(value);
}catch(error){
    console.log("Loading error:", error);
        return fallback;
}
}
function saveJSON(key,value){
    try {
        localStorage.setItem(key, JSON.stringify(value));

    } catch (error) {
        console.log("Saving error:", error);
    }
}
saveJSON("portfolio.test", "Hello");

console.log(loadJSON("portfolio.test", "Default"));

const KEYS = {
    theme: "portfolio.theme",
    filter: "portfolio.filter",
    draft: "portfolio.draft",
    entries: "portfolio.entries",
    visits: "portfolio.visits",
    lastVisit: "portfolio.lastVisit",
    sessionVisit: "portfolio.sessionVisit"
};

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

function timeAgo(dateString) {
    const seconds = Math.floor(
        (Date.now() - new Date(dateString).getTime()) / 1000
    );

    if (!Number.isFinite(seconds)) return "Unknown time";
    if (seconds < 60) return "Just now";
    if (seconds < 3600) return Math.floor(seconds / 60) + " minutes ago";
    if (seconds < 86400) return Math.floor(seconds / 3600) + " hours ago";
    if (seconds < 2592000) return Math.floor(seconds / 86400) + " days ago";

    return Math.floor(seconds / 2592000) + " months ago";
}


function initGuestbook() {

    const form = document.querySelector("#guest-form");
    const name = document.querySelector("#guest-name");
    const message = document.querySelector("#guest-message");
    const list = document.querySelector("#guest-list");
    const count = document.querySelector("#guest-count");

    const nameError = document.querySelector("#guest-name-error");
    const messageError = document.querySelector("#guest-message-error");
    const counter = document.querySelector("#guest-message-counter");

    const clearButton = document.querySelector("#clear-notes");
    const exportButton = document.querySelector("#export-notes");
    const importButton = document.querySelector("#import-notes-button");
    const fileInput = document.querySelector("#import-notes");
    const status = document.querySelector("#guest-status");

    if (!form || !name || !message || !list || !count) {
        console.error("Guestbook HTML elements missing!");
        return;
    }

    const saved = loadJSON(KEYS.entries, []);

    let entries = Array.isArray(saved) ? saved.filter(function(entry) {
        return entry &&
            typeof entry === "object" &&
            !Array.isArray(entry) &&
            (typeof entry.id === "number" || typeof entry.id === "string") &&
            typeof entry.name === "string" &&
            typeof entry.message === "string" &&
            typeof entry.createdAt === "string" &&
            !Number.isNaN(Date.parse(entry.createdAt));
    }).slice(0, 50) : [];


    function render() {

        list.textContent = "";

        count.textContent = entries.length + " notes";

        if (entries.length === 0) {
            const empty = document.createElement("li");
            empty.textContent = "No notes yet. Be the first!";
            list.append(empty);
            return;
        }

        entries.forEach(function(entry) {

            const item = document.createElement("li");
            item.dataset.id = String(entry.id);

            const bold = document.createElement("strong");
            bold.textContent = entry.name;

            const paragraph = document.createElement("p");
            paragraph.textContent = entry.message;

            const time = document.createElement("small");
            time.textContent = timeAgo(entry.createdAt);
            time.title = new Date(entry.createdAt).toLocaleString("en-IN");

            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.textContent = "Delete";
            deleteButton.dataset.action = "delete";

            item.append(bold, paragraph, time, deleteButton);
            list.append(item);
        });
    }



    message.addEventListener("input", function() {
        counter.textContent = message.value.length + " / 140";
    });



    form.addEventListener("submit", function(event) {

        event.preventDefault();

        const userName = name.value.trim();
        const userMessage = message.value.trim();

        nameError.textContent = "";
        messageError.textContent = "";

        if (userName.length < 2 || userName.length > 40) {
            nameError.textContent = "Name must be 2 to 40 characters.";
            name.focus();
            return;
        }

        if (userMessage.length < 5 || userMessage.length > 140) {
            messageError.textContent = "Message must be 5 to 140 characters.";
            message.focus();
            return;
        }

        entries.unshift({
            id: Date.now(),
            name: userName,
            message: userMessage,
            createdAt: new Date().toISOString()
        });

        entries = entries.slice(0, 50);

        saveJSON(KEYS.entries, entries);

        render();

        form.reset();
        counter.textContent = "0 / 140";

        if (status) status.textContent = "Note added successfully!";
    });


    // Delete note

    list.addEventListener("click", function(event) {

        const button = event.target.closest('[data-action="delete"]');

        if (!button || !list.contains(button)) return;

        const item = button.closest("[data-id]");

        if (!item) return;

        entries = entries.filter(function(entry) {
            return String(entry.id) !== item.dataset.id;
        });

        saveJSON(KEYS.entries, entries);
        render();
    });


    // Clear all

    if (clearButton) {
        clearButton.addEventListener("click", function() {

            if (!confirm("Delete all notes?")) return;

            entries = [];

            saveJSON(KEYS.entries, entries);
            render();

            if (status) status.textContent = "All notes deleted.";
        });
    }



    if (exportButton) {
        exportButton.addEventListener("click", function() {

            const blob = new Blob(
                [JSON.stringify(entries, null, 2)],
                { type: "application/json" }
            );

            const url = URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = url;
            link.download = "guestbook-notes.json";

            link.click();

            setTimeout(function() {
                URL.revokeObjectURL(url);
            }, 1000);

            if (status) status.textContent = "Notes exported!";
        });
    }



    if (importButton && fileInput) {

        importButton.addEventListener("click", function() {
            fileInput.click();
        });

        fileInput.addEventListener("change", function() {

            const file = fileInput.files[0];

            if (!file) return;

            const reader = new FileReader();

            reader.onload = function() {

                try {

                    const imported = JSON.parse(reader.result);

                    if (!Array.isArray(imported)) {
                        throw new Error("Invalid file");
                    }

                    entries = imported.filter(function(entry) {

                        return entry &&
                            typeof entry === "object" &&
                            !Array.isArray(entry) &&
                            (typeof entry.id === "number" || typeof entry.id === "string") &&
                            typeof entry.name === "string" &&
                            entry.name.trim().length >= 2 &&
                            entry.name.trim().length <= 40 &&
                            typeof entry.message === "string" &&
                            entry.message.trim().length >= 5 &&
                            entry.message.trim().length <= 140 &&
                            typeof entry.createdAt === "string" &&
                            !Number.isNaN(Date.parse(entry.createdAt));

                    }).slice(0, 50);

                    saveJSON(KEYS.entries, entries);
                    render();

                    if (status) status.textContent = "Notes imported!";

                } catch(error) {

                    if (status) status.textContent = "Invalid JSON file.";

                }

                fileInput.value = "";
            };

            reader.readAsText(file);
        });
    }



    const timer = setInterval(render, 60000);

    window.addEventListener("pagehide", function() {
        clearInterval(timer);
    }, { once: true });

    render();
}

initGuestbook();
