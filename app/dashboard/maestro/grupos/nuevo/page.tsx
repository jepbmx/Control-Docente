import Sidebar from "@/components/common/Sidebar";
import Topbar from "@/components/common/Topbar";
import LogoutButton from "@/components/common/LogoutButton";
import NewGroupForm from "@/components/maestro/NewGroupForm";

export default function NuevoGrupoPage() {
  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">
      <Sidebar role="maestro" />

      <main className="flex-1 p-4 md:p-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <Topbar
            title="Registrar nuevo grupo"
            subtitle="Crea un nuevo grupo y asígnalo a tu panel de control."
          />
          <div className="self-start md:self-auto">
            <LogoutButton />
          </div>
        </div>

        <div className="max-w-4xl">
          <NewGroupForm />
        </div>
      </main>
    </div>
  );
}
