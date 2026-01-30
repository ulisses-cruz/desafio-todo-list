import {
  Empty,
  EmptyMedia,
  EmptyTitle,
  EmptyHeader,
  EmptyContent,
  EmptyDescription,
} from "@/components/ui/empty";
import { useNavigate } from "react-router";
import { Button } from "@/components/ui/button";
import { CalendarCheck, CalendarPlus } from "lucide-react";

export function TaskEmpty() {
  const navigate = useNavigate();

  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <CalendarCheck />
        </EmptyMedia>
        <EmptyTitle>Nenhuma tarefa encontrada</EmptyTitle>
        <EmptyDescription>
          Clique em "Nova Tarefa" para começar.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button onClick={() => navigate("/create")}>
          <CalendarPlus /> Nova Tarefa
        </Button>
      </EmptyContent>
    </Empty>
  );
}
