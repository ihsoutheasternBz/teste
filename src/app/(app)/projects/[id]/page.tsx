import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import KanbanBoard from "@/components/kanban-board";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ProjectPage({ params }: PageProps) {
  const { id } = await params;
  const session = await auth();
  const userId = session!.user.id;

  const project = await prisma.project.findFirst({
    where: { id, ownerId: userId },
    include: { tasks: { orderBy: { createdAt: "asc" } } },
  });

  if (!project) notFound();

  return (
    <div className="p-8 h-full flex flex-col">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: project.color }} />
          <h1 className="text-2xl font-bold text-gray-900">{project.name}</h1>
        </div>
        {project.description && (
          <p className="text-gray-500 ml-6">{project.description}</p>
        )}
      </div>
      <KanbanBoard projectId={project.id} initialTasks={project.tasks} />
    </div>
  );
}
