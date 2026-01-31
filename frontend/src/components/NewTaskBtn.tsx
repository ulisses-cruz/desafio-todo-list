import { useNavigate } from "react-router";
import { CalendarPlus } from "lucide-react";
import { Button } from "@/components/ui/button";

export function NewTaskBtn() {
  const navigate = useNavigate();

  return (
    <Button onClick={() => navigate("/create")}>
      <CalendarPlus />
      Nova Tarefa
    </Button>
  );
}
