import fs from "fs";
import path from "path";

const dataFilePath = path.join(process.cwd(), "tasks.json");

function loadTasks() {
  try {
    const data = fs.readFileSync(dataFilePath, "utf-8");
    return JSON.parse(data);
  } catch {
    const defaultTasks = [
      { id: 1, title: "Task 1", completed: false },
      { id: 2, title: "Task 2", completed: true },
      { id: 3, title: "Task 3", completed: false }
    ];
    saveTasks(defaultTasks);
    return defaultTasks;
  }
}

function saveTasks(tasksData) {
  fs.writeFileSync(dataFilePath, JSON.stringify(tasksData, null, 2));
}

export function getTasks() {
  return loadTasks();
}

export function updateTasks(tasksData) {
  saveTasks(tasksData);
}
