# Todo List

A todo list app with drag-and-drop reordering, inline editing, a dark theme, and `localStorage` persistence — built with vanilla HTML, CSS, and JavaScript. A learning project from my web development practice series.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)




## Features

- Add tasks with the button or the Enter key
- Click a task to mark it complete / incomplete
- Double-click to edit a task inline (clearing the text deletes it)
- Drag and drop to reorder tasks
- Mark-all and clear-all actions, with a live task counter
- Dark theme toggle
- Tasks persist across reloads via `localStorage`
- Friendly empty state when there are no tasks
- Task text is inserted as text nodes, so typed HTML can't inject markup

## Tech Stack

- HTML5
- CSS3 (theming with CSS variables)
- Vanilla JavaScript (no frameworks or libraries)
- Font Awesome icons (CDN)

## How to Run

```bash
git clone https://github.com/AyyazMunawar/Todo_List.git
cd Todo_List
```

Then open `index.html` in your browser. No build step or server needed.

## Project Structure

```
Todo_List/
├── index.html   # App markup
├── style.css    # Styling and dark theme
└── script.js    # Task logic, drag-and-drop, localStorage
```

## What I Learned

- CRUD-style state management in vanilla JS and keeping the DOM in sync
- Persisting app state with `localStorage` and restoring it on load
- Implementing drag-and-drop reordering with native HTML5 drag events
- Safe DOM insertion using text nodes instead of `innerHTML` for user input

## Future Improvements

- Persist the chosen theme between visits
- Filters (All / Active / Completed) and due dates
- Keyboard-accessible delete buttons and a confirm step for clear-all

## Author

**Ayyaz Munawar** — BSIT student learning web development
GitHub: [@AyyazMunawar](https://github.com/AyyazMunawar)

## License

This project is open source and available under the [MIT License](https://opensource.org/licenses/MIT).
