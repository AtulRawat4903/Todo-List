import deleteIcon from "../images/delete.svg";
import icon from "../images/icon.svg";
import { format, parseISO } from "date-fns";
import { projects, createProject, deleteProject, createTodo, deleteTodo, updateTodo, getCurrentProject, setCurrentProject, toggleCompleted } from "./app";

const projectList = document.querySelector("#project-list");
function renderProjects() {
    projectList.textContent = "";

    projects.forEach(project => {
        const projectDiv = document.createElement("div");

        projectDiv.addEventListener("click", () => {
            setCurrentProject(project);

            renderProjects();
            renderTodos();
        });

        projectDiv.classList.add("project");

        const projectName = document.createElement("span");
        projectName.textContent = project.name;

        projectDiv.append(projectName);

        if (project === getCurrentProject()) {
            projectDiv.classList.add("active");
        }

        const deleteBtn = document.createElement("button");
        deleteBtn.classList.add(
            "delete-btn",
            "delete-project-btn"
        );

        const deleteImg = document.createElement("img");
        deleteImg.src = deleteIcon;
        deleteImg.alt = "Delete Project";

        deleteBtn.append(deleteImg);

        if (project !== projects[0]) {
            projectDiv.append(deleteBtn);
        }

        deleteBtn.addEventListener("click", (event) => {
            event.stopPropagation();

            projectToDelete = project;

            deleteProjectMessage.textContent =
                `Delete "${project.name}"? This action cannot be undone.`;

            deleteProjectDialog.showModal();
        });

        projectList.append(projectDiv);
    });
}

document.querySelector("#logo").src = icon;
document.querySelector("#favicon").href = icon;

const newProjectBtn = document.querySelector("#new-project-btn");
const projectDialog = document.querySelector("#project-dialog");
const projectForm = document.querySelector("#project-form");
const projectNameInput = document.querySelector("#project-name");
const cancelProjectBtn = document.querySelector("#cancel-project-btn");

newProjectBtn.addEventListener("click", () => {
    projectDialog.showModal();
});

cancelProjectBtn.addEventListener("click", () => {
    projectDialog.close();
});

projectForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = projectNameInput.value.trim();

    if (!name) return;

    const project = createProject(name);
    setCurrentProject(project);

    renderProjects();
    renderTodos();

    projectForm.reset();
    projectDialog.close();
});

const projectTitle = document.querySelector("#project-title");
const todoList = document.querySelector("#todo-list");

function createHeading(text) {
    const heading = document.createElement("h3");
    heading.textContent = text;

    return heading;
}

function createParagraph(text) {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;

    return paragraph;
}

function renderTodos() {
    todoList.textContent = "";

    const currentProject = getCurrentProject();
    projectTitle.textContent = currentProject.name;

    if (currentProject.todos.length === 0) {
        const emptyState = document.createElement("div");
        emptyState.classList.add("empty-state");

        const heading = document.createElement("h2");
        heading.textContent = "No todos yet";

        const text = document.createElement("p");
        text.textContent =
            "Click '+ New Todo' to create your first task.";

        emptyState.append(heading, text);
        todoList.append(emptyState);

        return;
    }

    currentProject.todos.forEach(todo => {

        const todoCard = document.createElement("div");
        todoCard.classList.add("todo-card");

        const todoHeader = document.createElement("div");
        todoHeader.classList.add("todo-header");

        const todoBody = document.createElement("div");
        todoBody.classList.add("todo-body");

        if (todo.completed) {
            todoCard.classList.add("completed");
        }

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = todo.completed;

        checkbox.addEventListener("click", (event) => {
            event.stopPropagation();

            toggleCompleted(todo);
            renderTodos();
        });

        const title = createHeading(todo.title);

        const formattedDate = format(
            parseISO(todo.dueDate),
            "MMM dd, yyyy"
        );

        const dueDate = createParagraph(formattedDate);

        todoHeader.append(
            checkbox,
            title,
            dueDate
        );

        todoCard.append(todoHeader);

        if (todo.expanded) {

            const description = createParagraph(todo.description);

            const priorityBadge = document.createElement("span");
            priorityBadge.textContent = todo.priority.toUpperCase();
            priorityBadge.classList.add("priority");
            priorityBadge.classList.add(
                todo.priority.toLowerCase()
            );

            const deleteBtn = document.createElement("button");
            deleteBtn.classList.add(
                "delete-btn",
                "delete-todo-btn"
            );

            const deleteImg = document.createElement("img");
            deleteImg.src = deleteIcon;
            deleteImg.alt = "Delete Todo";

            deleteBtn.append(deleteImg);

            deleteBtn.addEventListener("click", (event) => {
                event.stopPropagation();

                deleteTodo(todo);

                renderTodos();
            });

            const editBtn = document.createElement("button");
            editBtn.classList.add("edit-btn");
            editBtn.textContent = "Edit";

            editBtn.addEventListener("click", (event) => {
                event.stopPropagation();

                editingTodo = todo;

                titleInput.value = todo.title;
                descriptionInput.value = todo.description;
                dueDateInput.value = todo.dueDate;
                priorityInput.value = todo.priority;

                dialogTitle.textContent = "Edit Todo";
                submitBtn.textContent = "Save Changes";

                todoDialog.showModal();
            });

            const todoActions = document.createElement("div");
            todoActions.classList.add("todo-actions");

            todoActions.append(
                editBtn,
                deleteBtn
            );

            todoBody.append(
                description,
                priorityBadge,
                todoActions
            );

            todoCard.append(todoBody);
        }

        todoCard.addEventListener("click", () => {
            todo.expanded = !todo.expanded;

            renderTodos();
        });

        todoList.append(todoCard);
    });
}

const todoDialog = document.querySelector("#todo-dialog");
const todoForm = document.querySelector("#todo-form");
const newTodoBtn = document.querySelector("#new-todo-btn");
const cancelBtn = document.querySelector("#cancel-btn");

const dialogTitle = todoDialog.querySelector("h2");
const submitBtn = todoForm.querySelector('button[type="submit"]');

const deleteProjectDialog = document.querySelector("#delete-project-dialog");
const deleteProjectMessage = document.querySelector("#delete-project-message");
const confirmDeleteProjectBtn = document.querySelector("#confirm-delete-project-btn");
const cancelDeleteProjectBtn = document.querySelector("#cancel-delete-project-btn");

let editingTodo = null;
let projectToDelete = null;

newTodoBtn.addEventListener("click", () => {
    editingTodo = null;

    todoForm.reset();

    dialogTitle.textContent = "New Todo";
    submitBtn.textContent = "Add Todo";

    todoDialog.showModal();
});

cancelBtn.addEventListener("click", () => {
    todoDialog.close();
});

cancelDeleteProjectBtn.addEventListener("click", () => {
    projectToDelete = null;
    deleteProjectDialog.close();
});

confirmDeleteProjectBtn.addEventListener("click", () => {
    if (!projectToDelete) return;

    deleteProject(projectToDelete);

    projectToDelete = null;

    renderProjects();
    renderTodos();

    deleteProjectDialog.close();
});

const titleInput = document.querySelector("#title");
const descriptionInput = document.querySelector("#description");
const dueDateInput = document.querySelector("#due-date");
const priorityInput = document.querySelector("#priority");

todoForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = titleInput.value;
    const description = descriptionInput.value;
    const dueDate = dueDateInput.value;
    const priority = priorityInput.value;

    if (editingTodo) {
        updateTodo(
            editingTodo,
            title,
            description,
            dueDate,
            priority
        );
        editingTodo = null;
    } else {
        createTodo(
            title,
            description,
            dueDate,
            priority
        );
    }

    renderTodos();
    todoForm.reset();

    dialogTitle.textContent = "New Todo";
    submitBtn.textContent = "Add Todo";

    todoDialog.close();
});

export { renderProjects, renderTodos };