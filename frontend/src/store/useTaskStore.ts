import { toast } from "sonner";
import { api } from "@/lib/api";
import { create } from "zustand";

export interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  createdAt: string;
}

interface TaskState {
  tasks: Task[];
  errors: Record<string, string[]> | null;
  clearErrors: () => void;
  fetchingTask: boolean;
  fetchTasks: () => Promise<void>;
  addingTask: boolean;
  addTask: (title: string, description: string) => Promise<boolean>;
  updatingTask: number[];
  toggleTask: (id: number) => Promise<void>;
}

export const useTaskStore = create<TaskState>((set) => ({
  tasks: [],
  errors: null,
  clearErrors: () => {
    set({ errors: null });
  },
  fetchingTask: false,
  fetchTasks: async () => {
    try {
      set({ fetchingTask: true });
      const response = await api.get("/tasks");
      if (!response.ok)
        throw new Error(`${response.status}: ${response.statusText}`);
      const tasks = await response.json();
      set({ tasks });
    } catch (error) {
      if (error instanceof TypeError) {
        toast.error("Erro de conecção", {
          description: "Por favor, verifique sua conecção",
          position: "top-center",
          classNames: {
            icon: "text-destructive",
          },
        });
      } else {
        toast.error("Erro pegando tarefas", {
          position: "top-center",
          description: (error as Error).message,
          classNames: {
            icon: "text-destructive",
          },
        });
      }
      console.error("Error fetching tasks:", error);
    } finally {
      set({ fetchingTask: false });
    }
  },
  addingTask: false,
  addTask: async (title, description) => {
    try {
      set({ addingTask: true });
      const response = await api.post("/tasks", { title, description });
      if (!response.ok) {
        toast.error("Erro criando tarefa", {
          position: "top-center",
          description: `${response.status}: ${response.statusText}`,
          classNames: {
            icon: "text-destructive",
          },
        });

        const errors = await response.json();
        set({ errors });
        return false;
      }
      const newTask = await response.json();
      set((state) => ({ tasks: [...state.tasks, newTask] }));
      return true;
    } catch (error) {
      if (error instanceof TypeError) {
        toast.error("Erro de conecção", {
          description: "Por favor, verifique sua conecção",
          position: "top-center",
          classNames: {
            icon: "text-destructive",
          },
        });
      }
      console.error("Error adding task:", error);
      return false;
    } finally {
      set({ addingTask: false });
    }
  },
  updatingTask: [],
  toggleTask: async (id) => {
    try {
      set(({ updatingTask }) => ({ updatingTask: [...updatingTask, id] }));
      const response = await api.patch(`/tasks/${id}`, {});

      if (!response.ok) {
        throw new Error(`${response.status}: ${response.statusText}`);
      }

      const updatedTask = await response.json();
      set((state) => ({
        tasks: state.tasks.map((t) => (t.id === id ? updatedTask : t)),
      }));
    } catch (error) {
      toast.error("Erro atualizando tarefa", {
        position: "top-center",
        description: (error as Error).message,
        classNames: {
          icon: "text-destructive",
        },
      });
      console.error("Error toggling task:", error);
    } finally {
      set(({ updatingTask }) => ({
        updatingTask: updatingTask.filter((taskId) => taskId !== id),
      }));
    }
  },
}));
