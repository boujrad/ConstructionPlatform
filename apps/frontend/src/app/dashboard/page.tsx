import { Building2, CheckCircle2, FileText, WalletCards } from "lucide-react";
import { fetchJson } from "@/lib/api";

type Project = {
  id: string;
  name: string;
  city: string;
  status: string;
  budgetGlobal: number;
  tasks: { id: string; title: string; status: string; progress: number }[];
  documents: { id: string; name: string; status: string }[];
};

async function getProjects() {
  try {
    return await fetchJson<Project[]>("/api/projects");
  } catch {
    return [];
  }
}

export default async function DashboardPage() {
  const projects = await getProjects();
  const totalBudget = projects.reduce((sum, project) => sum + Number(project.budgetGlobal || 0), 0);
  const totalTasks = projects.reduce((sum, project) => sum + project.tasks.length, 0);
  const totalDocs = projects.reduce((sum, project) => sum + project.documents.length, 0);

  return (
    <main className="min-h-screen bg-slate-50 p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">Tableau de bord</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-950">Gestion des projets de construction</h1>
        </div>

        <section className="grid gap-4 md:grid-cols-4">
          <Kpi title="Projets" value={projects.length.toString()} icon={<Building2 />} />
          <Kpi title="Budget global" value={`${totalBudget.toLocaleString("fr-FR")} MAD`} icon={<WalletCards />} />
          <Kpi title="Taches" value={totalTasks.toString()} icon={<CheckCircle2 />} />
          <Kpi title="Documents" value={totalDocs.toString()} icon={<FileText />} />
        </section>

        <section className="mt-8 rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 p-5">
            <h2 className="text-lg font-semibold text-slate-950">Projets recents</h2>
          </div>
          <div className="divide-y divide-slate-100">
            {projects.length === 0 ? (
              <p className="p-5 text-slate-500">Aucun projet trouve. Lancez la base de donnees et le seed.</p>
            ) : (
              projects.map((project) => (
                <article key={project.id} className="p-5">
                  <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
                    <div>
                      <h3 className="font-semibold text-slate-950">{project.name}</h3>
                      <p className="text-sm text-slate-500">{project.city} Â· {project.status}</p>
                    </div>
                    <div className="text-sm font-semibold text-blue-700">
                      {Number(project.budgetGlobal || 0).toLocaleString("fr-FR")} MAD
                    </div>
                  </div>
                  <div className="mt-4 grid gap-3 md:grid-cols-3">
                    {project.tasks.map((task) => (
                      <div key={task.id} className="rounded-lg bg-slate-50 p-3">
                        <p className="text-sm font-medium text-slate-900">{task.title}</p>
                        <p className="text-xs text-slate-500">{task.status} Â· {task.progress}%</p>
                      </div>
                    ))}
                  </div>
                </article>
              ))
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

function Kpi({ title, value, icon }: { title: string; value: string; icon: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between text-slate-500">
        <span className="text-sm font-medium">{title}</span>
        <span className="h-5 w-5">{icon}</span>
      </div>
      <p className="mt-3 text-2xl font-bold text-slate-950">{value}</p>
    </div>
  );
}
