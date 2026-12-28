# Lab 4: Todo App

A todo list in plain HTML, CSS and JavaScript. Add tasks, tick them off, edit them in place, filter the list and keep everything in `localStorage` so it survives a reload.

![Demo of the todo app](demo.gif)

[Watch the demo video (mp4)](demo.mp4)

## Features

- Add a task from the input at the top; empty input is ignored.
- Tick a task to mark it done, with the open-task count under the list.
- Double-click a task to edit it. Enter saves, Escape cancels, and clearing the text deletes the task.
- Filters for All, Active and Completed, with the active filter highlighted.
- Delete a single task with `×`, remove the done ones with Clear completed, or empty the list with Clear all.
- Tasks are saved to `localStorage` on every change and reloaded on start.
- Empty states for "no tasks yet" and "nothing in this filter".

## Stack

- `index.html`: the card layout, form, filter buttons and list container
- `style.css`: card, list rows and button styles
- `app.js`: vanilla JS, one `todos` array, a `renderTodos()` that rebuilds the list, and `localStorage` persistence
- No dependencies, no build step

## Run it

Open the file in a browser:

```bash
xdg-open index.html          # or double-click it

# or serve it
python3 -m http.server 8080
# then open http://localhost:8080/index.html
```

## Screenshots

![The list with two tasks done](screenshot-todo-list.png)

![The Completed filter](screenshot-completed-filter.png)
