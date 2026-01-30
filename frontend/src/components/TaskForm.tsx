import { useState } from "react";
import { useNavigate } from "react-router";
import { CalendarPlus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useTaskStore } from "@/store/useTaskStore";
import { Textarea } from "@/components/ui/textarea";
import { Item, ItemContent, ItemTitle } from "@/components/ui/item";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";

export function TaskForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const addTask = useTaskStore((state) => state.addTask);
  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (!title.trim()) return;
    setIsSubmitting(true);
    await addTask(title, description);
    setIsSubmitting(false);
    navigate("/");
  };

  return (
    <Item variant="outline" className="max-w-2xl mx-auto p-10">
      <ItemContent>
        <ItemTitle className="text-lg mb-8">
          <CalendarPlus />
          Criar Nova Tarefa
        </ItemTitle>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="title">Título</FieldLabel>
            <Input
              id="title"
              placeholder="Título da tarefa"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={isSubmitting}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="description">Descrição</FieldLabel>
            <Textarea
              id="description"
              className="resize-none"
              placeholder="Descrição da tarefa"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={isSubmitting}
            />
          </Field>
          <Field>
            <div className="flex justify-end gap-2">
              <Button
                variant="outline"
                onClick={() => navigate("/")}
                disabled={isSubmitting}
              >
                Cancelar
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={!title.trim() || isSubmitting}
              >
                {isSubmitting ? "Criando..." : "Criar"}
              </Button>
            </div>
          </Field>
        </FieldGroup>
      </ItemContent>
    </Item>
  );
}
