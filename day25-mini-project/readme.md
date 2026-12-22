
# 🌐 Day 24 Mini Project - Portfolio Interactivity

## 📌 Project Overview

This project is a personal portfolio website created using HTML, CSS, and JavaScript.

The main objective is to make the portfolio website interactive and learn JavaScript concepts like DOM manipulation, Local Storage, Session Storage, event handling, and JSON.

## 🚀 Features

### 🌙 1. Theme Toggle
- Light Mode and Dark Mode.
- Save selected theme in Local Storage.
- Restore theme after page refresh.
- Apply system preference if no theme is saved.
- Update button text and aria-pressed attribute.

### 📂 2. Project Filter
- Filter projects by All, Web, and MERN.
- Highlight selected filter button.
- Save selected filter in Local Storage.
- Restore selected filter after refreshing.
- Show a message when no projects are available.

### ✉️ 3. Contact Form
- Validate name, email, and message.
- Display separate error messages.
- Show live character counter.
- Automatically save contact form drafts.
- Restore saved drafts after refreshing.
- Clear Draft functionality.
- Remove draft after successful submission.
- Use debounce with setTimeout() and clearTimeout().

### 📝 4. Guestbook
- Add new notes with name and message.
- Validate name (2-40 characters).
- Validate message (5-140 characters).
- Show live character counter.
- Display newest notes first.
- Save notes in Local Storage.
- Delete individual notes.
- Clear all notes with confirmation.
- Display time ago for each note.
- Show full date using title attribute.
- Keep a maximum of 50 notes.

### 📥 5. Import and Export Notes
- Export guestbook notes as a JSON file.
- Import notes using FileReader API.
- Use Blob API to create downloadable files.
- Validate imported JSON data before saving.

### 👥 6. Visit Counter
- Count visits once per browser session.
- Store total visits in Local Storage.
- Store the last visit date.
- Display welcome message for first-time visitors.

### ⬆️ 7. Back To Top
- Show button when scrolling down.
- Smooth scrolling to the top.

### 📱 8. Responsive Design
- Mobile-friendly layout.
- Navigation menu toggle.
- Responsive sections and buttons.

### 📅 9. Footer
- Automatically update copyright year.
- Display last updated date.
- Display visit information.

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript
- Local Storage
- Session Storage
- DOM Manipulation
- Event Listeners
- JSON
- Blob API
- FileReader API
- setTimeout()
- setInterval()

## 📁 Project Structure

```text
Portfolio-Project/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## 💾 Local Storage Keys

| Key | Purpose |
|---|---|
| portfolio.theme | Saves selected theme |
| portfolio.filter | Saves selected filter |
| portfolio.draft | Saves contact form draft |
| portfolio.entries | Saves guestbook notes |
| portfolio.visits | Stores total visits |
| portfolio.lastVisit | Stores last visit date |
| portfolio.sessionVisit | Tracks session visits |

## 🧪 Testing and Robustness

Testing is performed using Browser DevTools → Application → Local Storage.

- [ ] Test valid saved data.
- [ ] Test missing storage keys.
- [ ] Test broken JSON such as `{oops`.
- [ ] Test incorrect values such as `123` and `"x"`.
- [ ] Test an object instead of an array for guestbook entries.
- [ ] Test unknown theme values.
- [ ] Test unknown project filter values.
- [ ] Test when Local Storage is blocked.
- [ ] Test when Session Storage is blocked.
- [ ] Test contact draft restoration.
- [ ] Test guestbook add, delete, and clear operations.
- [ ] Test JSON export and import.
- [ ] Test responsive design on mobile screens.

### Expected Result

The website should load with default values when stored data is missing or invalid.

If browser storage is blocked, the application should continue running without crashing, although saving and restoring data may not work.

## 🔐 Security and Code Quality

- Use `textContent` to display user-generated text.
- Avoid using `innerHTML` with user input.
- Use try...catch for storage operations.
- Use const by default.
- Validate imported JSON data.
- Do not store passwords or sensitive information.
- Organize JavaScript into small functions.

## 🎯 Learning Outcomes

After completing this project, I learned:

- How to use Local Storage and Session Storage.
- How to save and restore website preferences.
- How to create interactive forms.
- How to validate user input.
- How to use event delegation.
- How to import and export JSON files.
- How to use Blob and FileReader APIs.
- How to handle errors using try...catch.
- How to manipulate HTML elements using JavaScript.
- How to create responsive websites.

## 👩‍💻 Author

**MERN Stack Developer - Learner**

## ⭐ Conclusion

This project helped me improve my JavaScript skills by building an interactive portfolio website with theme preferences, project filtering, contact drafts, a guestbook, data persistence, and JSON import/export functionality.

**Thank you for visiting my project! ❤️**
