import { getTasks, updateTasks } from "../data";

export async function DELETE(request, { params }) {
  const resolvedParams = await params;
  const id = parseInt(resolvedParams.id);
  const tasks = getTasks();
  const index = tasks.findIndex(task => task.id === id);
  
  if (index !== -1) {
    tasks.splice(index, 1);
    updateTasks(tasks);
    console.log("Deleted task ID:", id);
    console.log("Remaining tasks:", tasks);
  } else {
    console.log("Task not found with ID:", id);
  }

  return Response.json({ message: "Task deleted" });
}

export async function PUT(request, { params }) {
  const resolvedParams = await params;
  const id = parseInt(resolvedParams.id);
  const body = await request.json();
  const tasks = getTasks();

  const task = tasks.find(task => task.id === id);

  if (task) {
    task.title = body.title ?? task.title;
    task.completed = body.completed ?? task.completed;
    updateTasks(tasks);
  }

  return Response.json({ message: "Task updated" });
}
