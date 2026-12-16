PROJECT 02 - INTERACTIVE TO-DO LIST WITH LOCALSTORAGE

Files
-----
index.html  - Page structure
style.css   - Page design and responsive layout
app.js      - Task operations and LocalStorage

How to run
----------
1. Extract the ZIP file.
2. Open the ToDo_List_Project folder in Visual Studio Code.
3. Open index.html using the Live Server extension.
4. Add a task, mark it complete, delete it, and refresh the page to test saving.

Features
--------
- Add tasks using the Add task button or Enter key.
- Mark tasks as completed.
- Delete individual tasks.
- Filter tasks: All, Active and Done.
- Display remaining and total task counts.
- Clear all completed tasks.
- Save tasks in browser LocalStorage so they remain after refresh.

How saving and loading work
---------------------------
The tasks are kept in a JavaScript array named tasks.
saveTasks() converts the array into a JSON string with JSON.stringify()
and stores it in LocalStorage using localStorage.setItem().
loadTasks() reads the saved string with localStorage.getItem(),
converts it back into an array using JSON.parse(), and handles invalid
saved data with try/catch.

The app calls loadTasks() when it starts and calls saveTasks() whenever
a task is added, completed, deleted, or cleared.

Before submitting
-----------------
- Test adding, completing and deleting tasks.
- Refresh the page and confirm that tasks remain.
- Test the All, Active and Done filters.
- Check the task counter.
- Push the project folder to your GitHub repository.
- Publish the website and submit the live link, GitHub link, and
  the short data-saving description in your InternCircle dashboard.

Note: This is a starter implementation. Review the code and make sure
you understand it before submitting your own project.
