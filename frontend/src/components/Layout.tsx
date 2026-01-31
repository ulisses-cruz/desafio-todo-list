import { Outlet } from "react-router";
import { Toaster } from "@/components/ui/sonner";

export function Layout() {
  return (
    <>
      <div className="min-h-screen bg-background py-8 h-dvh overflow-hidden">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold text-center mb-8">
            Lista de Tarefas
          </h1>
          <Outlet />
        </div>
      </div>
      <Toaster />
    </>
  );
}
