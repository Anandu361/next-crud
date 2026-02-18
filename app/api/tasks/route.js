import { getTasks, updateTasks } from "./data";

export async function GET() {
  const tasks = getTasks();
  return Response.json(tasks);
}

export async function POST(resquest) {
  const body = await resquest.json();
  const tasks = getTasks();
  const newTask = {
    id: Date.now(),
    title: body.title,
    completed: false
  };
  tasks.push(newTask);
  updateTasks(tasks);
  return Response.json(newTask);
}
