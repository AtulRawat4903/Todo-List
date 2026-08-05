import Project from "./project";

const projects = [];

const defaultProject = new Project("Default");

projects.push(defaultProject);

let currentProject = defaultProject;

export { projects, currentProject };