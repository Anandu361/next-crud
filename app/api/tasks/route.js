import { tasks } from "./data";

export async function GET() {
  return Response.json(tasks);
}

export async function POST(resquest) {
  const body = await resquest.json();
  const newTask = {
    id: Date.now(),
    title: body.title,
    completed: false
  };
  tasks.push(newTask);
  return Response.json(newTask);
}
