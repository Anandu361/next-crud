import { tasks } from "../data";

export async function DELETE(request, { params }) {
  const id = parseInt(params.id);
  const index = tasks.findIndex(task => task.id === id);
  if (index !== -1) {
    tasks.splice(index, 1);
  }

  console.log("Deleting ID:", id);
  console.log("Current tasks:", tasks);

  return Response.json({ message: "Task deleted" });
}

export async function PUT(request, { params }) {
  const id = parseInt(params.id);
  const body = await request.json();

  const task = tasks.find(task => task.id === id);

  if (task) {
    task.title = body.title ?? task.title;
    task.completed = body.completed ?? task.completed;
  }

  return Response.json({ message: "Task updated" });
}
