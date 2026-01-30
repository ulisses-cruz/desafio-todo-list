import { CalendarPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router";

export function NewTaskBtn() {
  const navigate = useNavigate();

  return (
    <Button onClick={() => navigate("/create")}>
      <CalendarPlus />
      Nova Tarefa
    </Button>
  );
}
