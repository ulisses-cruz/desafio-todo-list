import { useState } from "react";
import { useNavigate } from "react-router";
import { CalendarPlus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useTaskStore } from "@/store/useTaskStore";
import { Textarea } from "@/components/ui/textarea";
import { Item, ItemContent, ItemTitle } from "@/components/ui/item";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";

export function TaskForm() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const errors = useTaskStore((state) => state.errors);
  const addTask = useTaskStore((state) => state.addTask);
  const addingTask = useTaskStore((state) => state.addingTask);
  const clearErrors = useTaskStore((state) => state.clearErrors);

  const handleSubmit = async () => {
    if (title.trim().length < 2 || description.trim().length < 4) return;
    const added = await addTask(title, description);
    if (added) navigate("/");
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
              disabled={addingTask}
            />
            {errors?.title && (
              <ul>
                {errors.title.map((error) => (
                  <li key={error} className="text-destructive">
                    {error}
                  </li>
                ))}
              </ul>
            )}
          </Field>
          <Field>
            <FieldLabel htmlFor="description">Descrição</FieldLabel>
            <Textarea
              id="description"
              className="resize-none"
              placeholder="Descrição da tarefa"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={addingTask}
            />
            {errors?.description && (
              <ul>
                {errors.description.map((error) => (
                  <li key={error} className="text-destructive">
                    {error}
                  </li>
                ))}
              </ul>
            )}
          </Field>
          <Field>
            <div className="flex justify-end gap-2">
              <Button
                variant="outline"
                onClick={() => {
                  clearErrors();
                  navigate("/");
                }}
                disabled={addingTask}
              >
                Cancelar
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={
                  title.trim().length < 2 ||
                  description.trim().length < 4 ||
                  addingTask
                }
              >
                {addingTask && <Spinner />}
                {addingTask ? "Criando..." : "Criar"}
              </Button>
            </div>
          </Field>
        </FieldGroup>
      </ItemContent>
    </Item>
  );
}
