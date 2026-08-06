import "./styles/style.css";

import { createTodo } from "./modules/app";
import { renderProjects, renderTodos } from "./modules/ui";

renderProjects();

createTodo(
    "Study Javascript",
    "Complete Todo List",
    "2026-08-10",
    "High"
);

createTodo(
    "Workout",
    "Go to Gym",
    "2026-08-07",
    "Medium"
);

renderTodos();