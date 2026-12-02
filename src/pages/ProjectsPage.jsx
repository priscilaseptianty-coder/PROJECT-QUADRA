import { useState } from "react";
import { Plus, CheckSquare, Square, Camera, Calendar, DollarSign } from "lucide-react";
import { useAtelier } from "../context/AtelierContext.jsx";

export default function ProjectsPage() {
  const { projects, createProject, updateProject, showToast } = useAtelier();
  const [selectedId, setSelectedId] = useState(projects[0]?.id || null);
  const [showNewForm, setShowNewForm] = useState(false);
  const [newProj, setNewProj] = useState({
    name: "",
    location: "",
    type: "Renovation · Residence",
    budgetTotal: 1500000000,
  });

  const [newTask, setNewTask] = useState("");
  const [newMaterial, setNewMaterial] = useState("");
  const [newExpense, setNewExpense] = useState({ title: "", amount: "" });
  const [newRab, setNewRab] = useState({ category: "", planned: "" });
  const [newPhotoUrl, setNewPhotoUrl] = useState("");

  const activeProject =
    projects.find((p) => p.id === selectedId) || projects[0] || null;

  function handleCreateProject(e) {
    e.preventDefault();
    if (!newProj.name.trim()) return;
    const id = createProject(newProj);
    setSelectedId(id);
    setNewProj({
      name: "",
      location: "",
      type: "Renovation · Residence",
      budgetTotal: 1500000000,
    });
    setShowNewForm(false);
  }

  function handleAddTask(e) {
    e.preventDefault();
    if (!newTask.trim() || !activeProject) return;
    updateProject(activeProject.id, (p) => ({
      ...p,
      tasks: [...p.tasks, { id: Date.now(), title: newTask.trim(), done: false }],
    }));
    setNewTask("");
    showToast("Task added");
  }

  function handleAddMaterial(e) {
    e.preventDefault();
    if (!newMaterial.trim() || !activeProject) return;
    updateProject(activeProject.id, (p) => ({
      ...p,
      materialsChecklist: [
        ...p.materialsChecklist,
        { id: Date.now(), name: newMaterial.trim(), checked: false },
      ],
    }));
    setNewMaterial("");
    showToast("Material added to checklist");
  }

  function handleAddExpense(e) {
    e.preventDefault();
    if (!newExpense.title.trim() || !activeProject) return;
    updateProject(activeProject.id, (p) => ({
      ...p,
      expenses: [
        ...p.expenses,
        {
          id: Date.now(),
          date: new Date().toISOString().slice(0, 10),
          title: newExpense.title.trim(),
          amount: Number(newExpense.amount) || 0,
        },
      ],
    }));
    setNewExpense({ title: "", amount: "" });
    showToast("Expense recorded");
  }

  function handleAddRab(e) {
    e.preventDefault();
    if (!newRab.category.trim() || !activeProject) return;
    updateProject(activeProject.id, (p) => ({
      ...p,
      rabItems: [
        ...p.rabItems,
        {
          id: Date.now(),
          category: newRab.category.trim(),
          planned: Number(newRab.planned) || 0,
        },
      ],
    }));
    setNewRab({ category: "", planned: "" });
    showToast("RAB item added");
  }

  function handleAddPhoto(e) {
    e.preventDefault();
    if (!newPhotoUrl.trim() || !activeProject) return;
    updateProject(activeProject.id, (p) => ({
      ...p,
      photos: [newPhotoUrl.trim(), ...p.photos],
    }));
    setNewPhotoUrl("");
    showToast("Site photo added");
  }

  const totalSpent = activeProject
    ? activeProject.expenses.reduce((s, e) => s + e.amount, 0)
    : 0;

  return (
    <main className="paper-texture min-h-screen py-16 px-6 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs uppercase tracking-[0.24em] text-[#B85E40] font-semibold">
              Project Studio
            </span>
            <h1 className="font-serif text-4xl sm:text-6xl text-[#2B2623] mt-2">
              Construction &amp; Renovation Management
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setShowNewForm((s) => !s)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#B85E40] transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Create New Project
          </button>
        </div>

        {/* Create New Project Form */}
        {showNewForm && (
          <form
            onSubmit={handleCreateProject}
            className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-6 mb-10 grid grid-cols-1 sm:grid-cols-4 gap-4"
          >
            <input
              type="text"
              required
              placeholder="Project Name"
              value={newProj.name}
              onChange={(e) =>
                setNewProj((p) => ({ ...p, name: e.target.value }))
              }
              className="px-4 py-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
            />
            <input
              type="text"
              required
              placeholder="Location (e.g. Ubud, Bali)"
              value={newProj.location}
              onChange={(e) =>
                setNewProj((p) => ({ ...p, location: e.target.value }))
              }
              className="px-4 py-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
            />
            <input
              type="number"
              required
              placeholder="Target Budget (IDR)"
              value={newProj.budgetTotal}
              onChange={(e) =>
                setNewProj((p) => ({ ...p, budgetTotal: e.target.value }))
              }
              className="px-4 py-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
            />
            <button
              type="submit"
              className="py-3 rounded-xl bg-[#B85E40] text-[#F3F0E7] text-xs uppercase tracking-[0.14em] font-semibold cursor-pointer"
            >
              Launch Project
            </button>
          </form>
        )}

        {/* Project Tabs */}
        <div className="flex flex-wrap gap-3 mb-8">
          {projects.map((proj) => (
            <button
              key={proj.id}
              type="button"
              onClick={() => setSelectedId(proj.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                activeProject?.id === proj.id
                  ? "bg-[#33394C] text-[#F3F0E7]"
                  : "bg-[#FAF8F3] border border-[#D6C7B0] text-[#77736F]"
              }`}
            >
              {proj.name}
            </button>
          ))}
        </div>

        {activeProject && (
          <div className="space-y-8">
            {/* Progress Tracking */}
            <section className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-7">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <div>
                  <span className="text-xs uppercase tracking-[0.16em] text-[#B85E40] font-semibold">
                    {activeProject.type} · {activeProject.location}
                  </span>
                  <h2 className="font-serif text-3xl text-[#2B2623]">
                    {activeProject.name}
                  </h2>
                </div>
                <div className="text-right">
                  <span className="text-xs text-[#77736F] block">
                    Overall Progress
                  </span>
                  <strong className="font-serif text-3xl text-[#B85E40]">
                    {activeProject.progress}%
                  </strong>
                </div>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={activeProject.progress}
                onChange={(e) =>
                  updateProject(activeProject.id, (p) => ({
                    ...p,
                    progress: Number(e.target.value),
                  }))
                }
                aria-label="Update construction progress"
                className="w-full accent-[#B85E40]"
              />
            </section>

            {/* RAB & Expenses */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <section className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-7 space-y-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-2xl text-[#2B2623]">
                    Project Budget / RAB
                  </h3>
                  <DollarSign className="w-5 h-5 text-[#B85E40]" />
                </div>
                <div className="space-y-2.5 text-sm">
                  {activeProject.rabItems.map((rab) => (
                    <div
                      key={rab.id}
                      className="flex justify-between p-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0]/60"
                    >
                      <span>{rab.category}</span>
                      <strong>
                        IDR {new Intl.NumberFormat("id-ID").format(rab.planned)}
                      </strong>
                    </div>
                  ))}
                </div>
                <form onSubmit={handleAddRab} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="RAB item"
                    value={newRab.category}
                    onChange={(e) =>
                      setNewRab((p) => ({ ...p, category: e.target.value }))
                    }
                    className="flex-1 px-3 py-2 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-xs"
                  />
                  <input
                    type="number"
                    placeholder="Amount"
                    value={newRab.planned}
                    onChange={(e) =>
                      setNewRab((p) => ({ ...p, planned: e.target.value }))
                    }
                    className="w-32 px-3 py-2 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-xs"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-[#33394C] text-[#F3F0E7] text-xs font-semibold cursor-pointer"
                  >
                    Add
                  </button>
                </form>
              </section>

              <section className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-7 space-y-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-2xl text-[#2B2623]">
                    Expense Records
                  </h3>
                  <span className="text-xs font-semibold text-[#B85E40]">
                    Spent: IDR {new Intl.NumberFormat("id-ID").format(totalSpent)}
                  </span>
                </div>
                <div className="space-y-2.5 text-sm">
                  {activeProject.expenses.map((exp) => (
                    <div
                      key={exp.id}
                      className="flex justify-between p-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0]/60"
                    >
                      <span>
                        {exp.title}{" "}
                        <small className="text-[#77736F]">({exp.date})</small>
                      </span>
                      <strong>
                        IDR {new Intl.NumberFormat("id-ID").format(exp.amount)}
                      </strong>
                    </div>
                  ))}
                </div>
                <form onSubmit={handleAddExpense} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Expense description"
                    value={newExpense.title}
                    onChange={(e) =>
                      setNewExpense((p) => ({ ...p, title: e.target.value }))
                    }
                    className="flex-1 px-3 py-2 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-xs"
                  />
                  <input
                    type="number"
                    placeholder="IDR"
                    value={newExpense.amount}
                    onChange={(e) =>
                      setNewExpense((p) => ({ ...p, amount: e.target.value }))
                    }
                    className="w-32 px-3 py-2 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-xs"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-[#33394C] text-[#F3F0E7] text-xs font-semibold cursor-pointer"
                  >
                    Record
                  </button>
                </form>
              </section>
            </div>

            {/* Material Checklist & Task Management */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <section className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-7 space-y-4">
                <h3 className="font-serif text-2xl text-[#2B2623]">
                  Material Checklist
                </h3>
                <div className="space-y-2">
                  {activeProject.materialsChecklist.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        updateProject(activeProject.id, (p) => ({
                          ...p,
                          materialsChecklist: p.materialsChecklist.map((m) =>
                            m.id === item.id ? { ...m, checked: !m.checked } : m
                          ),
                        }))
                      }
                      className="w-full flex items-center gap-3 p-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0]/60 text-left text-sm cursor-pointer"
                    >
                      {item.checked ? (
                        <CheckSquare className="w-4 h-4 text-[#B85E40]" />
                      ) : (
                        <Square className="w-4 h-4 text-[#77736F]" />
                      )}
                      <span className={item.checked ? "line-through text-[#77736F]" : ""}>
                        {item.name}
                      </span>
                    </button>
                  ))}
                </div>
                <form onSubmit={handleAddMaterial} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Add material requirement..."
                    value={newMaterial}
                    onChange={(e) => setNewMaterial(e.target.value)}
                    className="flex-1 px-3 py-2 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-xs"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-[#33394C] text-[#F3F0E7] text-xs font-semibold cursor-pointer"
                  >
                    Add
                  </button>
                </form>
              </section>

              <section className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-7 space-y-4">
                <h3 className="font-serif text-2xl text-[#2B2623]">
                  Task Management
                </h3>
                <div className="space-y-2">
                  {activeProject.tasks.map((task) => (
                    <button
                      key={task.id}
                      type="button"
                      onClick={() =>
                        updateProject(activeProject.id, (p) => ({
                          ...p,
                          tasks: p.tasks.map((t) =>
                            t.id === task.id ? { ...t, done: !t.done } : t
                          ),
                        }))
                      }
                      className="w-full flex items-center gap-3 p-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0]/60 text-left text-sm cursor-pointer"
                    >
                      {task.done ? (
                        <CheckSquare className="w-4 h-4 text-[#B85E40]" />
                      ) : (
                        <Square className="w-4 h-4 text-[#77736F]" />
                      )}
                      <span className={task.done ? "line-through text-[#77736F]" : ""}>
                        {task.title}
                      </span>
                    </button>
                  ))}
                </div>
                <form onSubmit={handleAddTask} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Add construction task..."
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                    className="flex-1 px-3 py-2 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-xs"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-[#33394C] text-[#F3F0E7] text-xs font-semibold cursor-pointer"
                  >
                    Add
                  </button>
                </form>
              </section>
            </div>

            {/* Timeline & Site Photos */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <section className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-7 space-y-4">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-[#B85E40]" />
                  <h3 className="font-serif text-2xl text-[#2B2623]">
                    Construction Timeline
                  </h3>
                </div>
                <div className="space-y-3">
                  {activeProject.timeline.map((step) => (
                    <div
                      key={step.id}
                      className="flex items-center justify-between p-3.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0]/60 text-sm"
                    >
                      <div>
                        <strong className="block text-[#2B2623]">{step.phase}</strong>
                        <span className="text-xs text-[#77736F]">{step.period}</span>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-[#B85E40]/15 text-[#B85E40] text-xs font-semibold">
                        {step.status}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-7 space-y-4">
                <div className="flex items-center gap-2">
                  <Camera className="w-5 h-5 text-[#B85E40]" />
                  <h3 className="font-serif text-2xl text-[#2B2623]">
                    Site Progress Photos
                  </h3>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {activeProject.photos.map((url, idx) => (
                    <img
                      key={idx}
                      src={url}
                      alt={`Site progress ${idx + 1}`}
                      className="rounded-xl aspect-[4/3] w-full object-cover border border-[#D6C7B0]"
                    />
                  ))}
                </div>
                <form onSubmit={handleAddPhoto} className="flex gap-2">
                  <input
                    type="url"
                    placeholder="Paste site photo URL..."
                    value={newPhotoUrl}
                    onChange={(e) => setNewPhotoUrl(e.target.value)}
                    className="flex-1 px-3 py-2 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-xs"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-[#33394C] text-[#F3F0E7] text-xs font-semibold cursor-pointer"
                  >
                    Upload
                  </button>
                </form>
              </section>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
