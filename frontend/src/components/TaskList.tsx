import { useEffect, useState } from "react";
import { TaskItem } from "@/components/TaskItem";
import { TaskEmpty } from "@/components/TaskEmpty";
import { useTaskStore } from "@/store/useTaskStore";
import { NewTaskBtn } from "@/components/NewTaskBtn";
import { TaskLoading } from "@/components/TaskLoading";

export function TaskList() {
  const [fetching, setFetching] = useState(true);
  const tasks = useTaskStore((state) => state.tasks);
  const fetchTasks = useTaskStore((state) => state.fetchTasks);

  useEffect(() => {
    async function doFetch() {
      setFetching(true);
      await fetchTasks();
      setFetching(false);
    }
    doFetch();
  }, [fetchTasks]);

  if (fetching) {
    return <TaskLoading length={5} />;
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-end">
        {tasks.length ? <NewTaskBtn /> : ""}
      </div>
      {tasks.length ? (
        <div className="grid gap-4">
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
