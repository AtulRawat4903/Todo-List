import Todo from "./todo";
import Project from "./project";
import { saveProjects, loadProjects } from "./storage";

const storedProjects = loadProjects();
const projects = [];

storedProjects.forEach(savedProject => {
    const project = new Project(savedProject.name);

    savedProject.todos.forEach(savedTodo => {
        const todo = new Todo(
            savedTodo.title,
            savedTodo.description,
            savedTodo.dueDate,
            savedTodo.priority
        );

        todo.id = savedTodo.id;
        todo.completed = savedTodo.completed;
        todo.expanded = savedTodo.expanded;

        project.todos.push(todo);
    });

    projects.push(project);
});

if (projects.length === 0) {
    createProject("Default");
}

function createProject(name) {
    const project = new Project(name);

    projects.push(project);

    saveProjects(projects);
    return project;
}

let currentProject = projects[0];

function setCurrentProject(project) {
    currentProject = project;
}

function getCurrentProject() {
    return currentProject;
}

function deleteProject(project) {
    if (project === projects[0]) {
        return;
    }

    const index = projects.indexOf(project);

    if (index !== -1) {
        projects.splice(index, 1);
    }

    if (getCurrentProject() === project) {
        setCurrentProject(projects[0]);
    }

    saveProjects(projects);
}

function createTodo(title, description, dueDate, priority) {
    const todo = new Todo(title, description, dueDate, priority);

    currentProject.todos.push(todo);

    saveProjects(projects);

    return todo;
}

function deleteTodo(todo) {
    const index = currentProject.todos.indexOf(todo);

    if (index !== -1) {
        currentProject.todos.splice(index, 1);
        saveProjects(projects);
    }
}

function updateTodo(todo, title, description, dueDate, priority) {
    todo.title = title;
    todo.description = description;
    todo.dueDate = dueDate;
    todo.priority = priority;

    saveProjects(projects);
}

function toggleCompleted(todo) {
    todo.completed = !todo.completed;

    saveProjects(projects);
}

export {
    projects,
    createProject,
    deleteProject,
    createTodo,
    deleteTodo,
    updateTodo,
    getCurrentProject,
    setCurrentProject,
    toggleCompleted,
};