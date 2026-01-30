import {
  Item,
  ItemMedia,
  ItemTitle,
  ItemContent,
  ItemDescription,
} from "@/components/ui/item";
import { Calendar, CalendarCheck } from "lucide-react";
import { useTaskStore, type Task } from "@/store/useTaskStore";

interface Props {
  task: Task;
}

export function TaskItem({ task }: Props) {
  const toggleTask = useTaskStore((state) => state.toggleTask);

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
      </a>
    </Item>
  );
}
