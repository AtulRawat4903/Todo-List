import { projects, createProject, getCurrentProject, setCurrentProject } from "./app";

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
        projectDiv.textContent = project.name;

        if (project === getCurrentProject()) {
            projectDiv.classList.add("active");
        }

        projectList.append(projectDiv);
    });
}

const newProjectBtn = document.querySelector("#new-project-btn");
newProjectBtn.addEventListener("click", () => {
    const name = prompt("Enter project name!");

    if (!name || !name.trim()) return;

    createProject(name.trim());
    renderProjects();
});

const todoList = document.querySelector("#todo-list");
function renderTodos() {
    todoList.textContent = "";

    const projectTitle = document.querySelector("#project-title");

    const currentProject = getCurrentProject();

    projectTitle.textContent = currentProject.name;

    currentProject.todos.forEach(todo => {
        const todoCard = document.createElement("div");
        todoCard.classList.add("todo-card");

        todoCard.innerHTML = `
            <h3>${todo.title}</h3>
            <p>${todo.description}</p>
            <p>${todo.dueDate}</p>
            <p>${todo.priority}</p>
        `;

        todoList.append(todoCard);

    })
}

export { renderProjects, renderTodos };