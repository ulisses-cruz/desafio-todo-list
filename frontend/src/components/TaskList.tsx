import { useEffect } from "react";
import { TaskItem } from "@/components/TaskItem";
import { TaskEmpty } from "@/components/TaskEmpty";
import { useTaskStore } from "@/store/useTaskStore";
import { NewTaskBtn } from "@/components/NewTaskBtn";
import { TaskLoading } from "@/components/TaskLoading";

export function TaskList() {
  const tasks = useTaskStore((state) => state.tasks);
  const fetchTasks = useTaskStore((state) => state.fetchTasks);
  const fetchingTask = useTaskStore((state) => state.fetchingTask);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  if (fetchingTask) {
    return <TaskLoading length={5} />;
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-end">
        {tasks.length ? <NewTaskBtn /> : ""}
      </div>
      {tasks.length ? (
        <div className="grid gap-4 overflow-y-scroll max-h-[80vh]">
          {tasks.map((task) => (
            <TaskItem task={task} key={task.id} />
          ))}
        </div>
      ) : (
        <TaskEmpty />
      )}
    </div>
  );
}
