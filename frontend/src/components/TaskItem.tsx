import {
  Item,
  ItemTitle,
  ItemContent,
  ItemActions,
  ItemDescription,
} from "@/components/ui/item";
import { Spinner } from "@/components/ui/spinner";
import { Checkbox } from "@/components/ui/checkbox";
import { useTaskStore, type Task } from "@/store/useTaskStore";

interface Props {
  task: Task;
}

export function TaskItem({ task }: Props) {
  const toggleTask = useTaskStore((state) => state.toggleTask);
  const updatingTask = useTaskStore((state) => state.updatingTask);

  return (
    <Item
      variant="outline"
      asChild
      onClick={() => toggleTask(task.id)}
      className={!task.completed ? "bg-accent" : "bg-muted"}
      style={!task.completed ? {} : { ["--accent" as string]: "var(--muted)" }}
    >
      <a href="#">
        <Checkbox
          checked={task.completed}
          className="cursor-pointer border-primary"
        />
        <ItemContent>
          <ItemTitle className={task.completed ? "line-through" : ""}>
            {task.title}
          </ItemTitle>
          <ItemDescription className={task.completed ? "line-through" : ""}>
            {task.description}
          </ItemDescription>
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
