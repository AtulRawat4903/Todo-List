import Todo from "./todo";
import Project from "./project";

const projects = [];

function createProject(name) {
    const project = new Project(name);

    projects.push(project);
    return project;
}

const defaultProject = createProject("Default");

let currentProject = defaultProject;

function setCurrentProject(project) {
    currentProject = project;
}

function getCurrentProject() {
    return currentProject;
}

function createTodo(title, description, dueDate, priority) {
    const todo = new Todo(title, description, dueDate, priority);

    currentProject.todos.push(todo);
    return todo;
}

export {
    projects,
    createProject,
    createTodo,
    getCurrentProject,
    setCurrentProject,
};