import "./styles/style.css";
import Todo from "./modules/todo";
import {projects, currentProject} from "./modules/app";

const todo1 = new Todo(
    "Study Javascript",
    "Complete Todo List",
    "2026-08-10",
    "High"
)

const todo2 = new Todo(
    "Workout",
    "Go to Gym",
    "2026-08-07",
    "Medium"
)

currentProject.todos.push(todo1);
currentProject.todos.push(todo2);

console.log(projects);