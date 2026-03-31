import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { CheckSquare, FolderKanban, Clock, TrendingUp } from "lucide-react";
import DashboardChart from "@/components/dashboard-chart";

export default async function DashboardPage() {
  const session = await auth();
  const userId = session!.user.id;

  const [totalProjects, totalTasks, doneTasks, inProgressTasks] = await Promise.all([
    prisma.project.count({ where: { ownerId: userId } }),
    prisma.task.count({ where: { project: { ownerId: userId } } }),
    prisma.task.count({ where: { project: { ownerId: userId }, status: "DONE" } }),
    prisma.task.count({ where: { project: { ownerId: userId }, status: "IN_PROGRESS" } }),
  ]);

  const recentTasks = await prisma.task.findMany({
    where: { project: { ownerId: userId } },
    orderBy: { createdAt: "desc" },
    take: 5,
    include: { project: { select: { name: true, color: true } } },
  });

  const completionRate = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

  const stats = [
    { label: "Projetos", value: totalProjects, icon: FolderKanban, color: "text-indigo-600", bg: "bg-indigo-50" },
    { label: "Total de Tarefas", value: totalTasks, icon: CheckSquare, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Em Andamento", value: inProgressTasks, icon: Clock, color: "text-yellow-600", bg: "bg-yellow-50" },
    { label: "Taxa de Conclusão", value: `${completionRate}%`, icon: TrendingUp, color: "text-green-600", bg: "bg-green-50" },
  ];

  const statusLabels: Record<string, string> = {
    TODO: "A fazer",
    IN_PROGRESS: "Em andamento",
    IN_REVIEW: "Em revisão",
    DONE: "Concluído",
  };

  const statusColors: Record<string, string> = {
    TODO: "bg-gray-100 text-gray-600",
    IN_PROGRESS: "bg-yellow-100 text-yellow-700",
    IN_REVIEW: "bg-blue-100 text-blue-700",
    DONE: "bg-green-100 text-green-700",
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Visão geral dos seus projetos e tarefas</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
              <div className={`w-10 h-10 ${stat.bg} rounded-xl flex items-center justify-center`}>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <h2 className="text-base font-semibold text-gray-900 mb-4">Status das tarefas</h2>
          <DashboardChart
            data={[
              { name: "A fazer", value: totalTasks - doneTasks - inProgressTasks, color: "#e5e7eb" },
              { name: "Em andamento", value: inProgressTasks, color: "#fbbf24" },
              { name: "Concluídas", value: doneTasks, color: "#6366f1" },
            ]}
          />
        </div>

        {/* Recent Tasks */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <h2 className="text-base font-semibold text-gray-900 mb-4">Tarefas recentes</h2>
          {recentTasks.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-8">Nenhuma tarefa ainda.</p>
          ) : (
            <div className="space-y-3">
              {recentTasks.map((task) => (
                <div key={task.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                  <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: task.project.color }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{task.title}</p>
                    <p className="text-xs text-gray-400">{task.project.name}</p>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColors[task.status]}`}>
                    {statusLabels[task.status]}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
