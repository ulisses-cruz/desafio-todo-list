import {
  Item,
  ItemMedia,
  ItemTitle,
  ItemContent,
  ItemActions,
  ItemDescription,
} from "@/components/ui/item";
import { Spinner } from "@/components/ui/spinner";
import { Calendar, CalendarCheck } from "lucide-react";
import { useTaskStore, type Task } from "@/store/useTaskStore";

interface Props {
  task: Task;
}

export function TaskItem({ task }: Props) {
  const toggleTask = useTaskStore((state) => state.toggleTask);
  const updatingTask = useTaskStore((state) => state.updatingTask);

  return (
    <Item
      variant={task.completed ? "muted" : "outline"}
      className="cursor-pointer"
      onClick={() => toggleTask(task.id)}
      asChild
    >
      <a href="#">
        <ItemMedia variant="icon">
          {task.completed ? <CalendarCheck /> : <Calendar />}
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{task.title}</ItemTitle>
          <ItemDescription>{task.description}</ItemDescription>
        </ItemContent>
        {updatingTask.includes(task.id) && (
          <ItemActions>
            <Spinner />
          </ItemActions>
        )}
      </a>
    </Item>
  );
}
