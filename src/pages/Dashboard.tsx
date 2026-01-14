import { useState } from "react";
import { Navigate } from "react-router-dom";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { KanbanBoard } from "@/components/dashboard/KanbanBoard";
import { ActivityChart } from "@/components/dashboard/ActivityChart";
import { useAuth } from "@/contexts/AuthContext";
import { useDossiers } from "@/contexts/DossierContext";
import { ClipboardList, CheckCircle, Clock, Users, FileText, Calendar, MapPin, User, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

function DossierList() {
  const { dossiers, updateDossierStatus } = useDossiers();
  const { users } = useAuth();
  const [selectedDossierId, setSelectedDossierId] = useState<string | null>(null);
  const [appointmentData, setAppointmentData] = useState({
    datum: "",
    tijd: "",
    medewerker: "",
  });

  const handleStatusUpdate = (id: string, status: string) => {
    if (status === "Gepland") {
      setSelectedDossierId(id);
    } else {
      updateDossierStatus(id, status as any);
    }
  };

  const confirmAppointment = () => {
    if (selectedDossierId) {
      updateDossierStatus(selectedDossierId, "Gepland", appointmentData);
      setSelectedDossierId(null);
      setAppointmentData({ datum: "", tijd: "", medewerker: "" });
    }
  };

  const columns = [
    { id: "Nieuw", title: "Nieuwe aanvraag", color: "bg-kanban-new" },
    { id: "In behandeling", title: "In behandeling", color: "bg-kanban-progress" },
    { id: "Gepland", title: "Afspraak gepland", color: "bg-kanban-scheduled" },
    { id: "Uitgevoerd", title: "Uitgevoerd", color: "bg-kanban-executed" },
    { id: "Afgerond", title: "Afgerond", color: "bg-kanban-completed" },
  ];

  const inspecteurs = users.filter(u => u.role === "inspecteur" && u.approved);

  return (
    <>
      <div className="flex gap-4 overflow-x-auto pb-4">
        {columns.map((column) => (
          <div key={column.id} className="kanban-column min-w-[300px]">
            <div className="flex items-center justify-between p-4 border-b border-border/50">
              <div className="flex items-center gap-2">
                <div className={cn("w-2.5 h-2.5 rounded-full", column.color)} />
                <h3 className="font-semibold text-foreground">{column.title}</h3>
                <span className="text-xs font-medium text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
                  {dossiers.filter(d => d.status === column.id).length}
                </span>
              </div>
            </div>

            <div className="flex-1 p-3 space-y-3 overflow-y-auto max-h-[calc(100vh-320px)]">
              {dossiers
                .filter(d => d.status === column.id)
                .map((dossier) => (
                  <div key={dossier.id} className="kanban-card group">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-medium text-foreground truncate">{dossier.naam}</h4>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleStatusUpdate(dossier.id, "In behandeling")}>Naar Behandeling</DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleStatusUpdate(dossier.id, "Gepland")}>Naar Gepland</DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleStatusUpdate(dossier.id, "Uitgevoerd")}>Naar Uitgevoerd</DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleStatusUpdate(dossier.id, "Afgerond")}>Naar Afgerond</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                    <div className="mt-2 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <MapPin className="w-3.5 h-3.5" />
                        <span className="truncate">{dossier.adres}</span>
                      </div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="status-badge status-new">{dossier.type}</span>
                        {dossier.medewerker && (
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <User className="w-3 h-3" />
                            {dossier.medewerker}
                          </div>
                        )}
                        {dossier.datum && dossier.tijd && dossier.status === "Gepland" && (
                          <div className="flex items-center gap-1 text-xs text-muted-foreground w-full mt-1">
                            <Calendar className="w-3 h-3" />
                            {dossier.datum} om {dossier.tijd}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>

      <Dialog open={!!selectedDossierId} onOpenChange={(open) => !open && setSelectedDossierId(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Afspraak inplannen</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="date">Datum</Label>
              <Input
                id="date"
                type="date"
                value={appointmentData.datum}
                onChange={(e) => setAppointmentData({ ...appointmentData, datum: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="time">Tijd</Label>
              <Input
                id="time"
                type="time"
                value={appointmentData.tijd}
                onChange={(e) => setAppointmentData({ ...appointmentData, tijd: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="medewerker">Medewerker (Inspecteur)</Label>
              <Select
                value={appointmentData.medewerker}
                onValueChange={(val) => setAppointmentData({ ...appointmentData, medewerker: val })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecteer een inspecteur" />
                </SelectTrigger>
                <SelectContent>
                  {inspecteurs.map((i) => (
                    <SelectItem key={i.id} value={i.naam}>{i.naam}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSelectedDossierId(null)}>Annuleren</Button>
            <Button onClick={confirmAppointment}>Afspraak bevestigen</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

function AdminDashboard() {
  const { users, approveUser } = useAuth();
  const { dossiers } = useDossiers();
  const pendingUsers = users.filter((u) => !u.approved);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <MetricCard
          title="Totaal dossiers"
          value={dossiers.length.toString()}
          icon={<ClipboardList className="w-5 h-5" />}
          variant="primary"
        />
        <MetricCard
          title="Totaal gebruikers"
          value={users.length.toString()}
          icon={<Users className="w-5 h-5" />}
          variant="info"
        />
        <MetricCard
          title="Wachtend op goedkeuring"
          value={pendingUsers.length.toString()}
          icon={<Clock className="w-5 h-5" />}
          variant="warning"
        />
      </div>

      {pendingUsers.length > 0 && (
        <div className="bg-card rounded-xl border border-border/50 p-6 mb-8">
          <h2 className="text-lg font-semibold text-foreground mb-4">Wachtende Registraties</h2>
          <div className="space-y-4">
            {pendingUsers.map((u) => (
              <div key={u.id} className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                <div>
                  <p className="font-medium text-foreground">{u.naam}</p>
                  <p className="text-sm text-muted-foreground">{u.email} - {u.role}</p>
                </div>
                <Button onClick={() => approveUser(u.id)} size="sm">
                  Goedkeuren
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foreground">Dossiers Overzicht</h2>
        </div>
        <DossierList />
      </div>
    </>
  );
}

function InspecteurDashboard() {
  const { dossiers } = useDossiers();
  const { user } = useAuth();
  const myDossiers = dossiers.filter(d => d.medewerker === user?.naam);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <MetricCard
          title="Mijn toegewezen dossiers"
          value={myDossiers.length.toString()}
          icon={<ClipboardList className="w-5 h-5" />}
          variant="primary"
        />
        <MetricCard
          title="Afspraken deze week"
          value={myDossiers.filter(d => d.status === "Gepland").length.toString()}
          icon={<Calendar className="w-5 h-5" />}
          variant="info"
        />
      </div>
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-4">Mijn Toegewezen Dossiers</h2>
        <div className="flex gap-4 overflow-x-auto pb-4">
          {myDossiers.length === 0 ? (
            <p className="text-muted-foreground">U heeft momenteel geen toegewezen dossiers.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
              {myDossiers.map(dossier => (
                <div key={dossier.id} className="kanban-card">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-foreground">{dossier.naam}</h4>
                    <span className="status-badge status-new">{dossier.status}</span>
                  </div>
                  <div className="space-y-1.5 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" />
                      {dossier.adres}
                    </div>
                    {dossier.status === "Gepland" && (
                      <div className="flex items-center gap-1.5 text-accent font-medium">
                        <Calendar className="w-3.5 h-3.5" />
                        {dossier.datum} om {dossier.tijd}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function SupportDashboard() {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <MetricCard
          title="Open dossiers"
          value="0"
          icon={<ClipboardList className="w-5 h-5" />}
          variant="primary"
        />
      </div>
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-4">Alle dossiers</h2>
        <DossierList />
      </div>
    </>
  );
}

function KlantDashboard() {
  const { dossiers } = useDossiers();
  const { user } = useAuth();
  const myDossiers = dossiers.filter(d => d.email === user?.email);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <MetricCard
          title="Mijn dossiers"
          value={myDossiers.length.toString()}
          icon={<ClipboardList className="w-5 h-5" />}
          variant="primary"
        />
      </div>
      <div className="bg-card rounded-xl border border-border/50 p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Mijn dossiers</h2>
        {myDossiers.length === 0 ? (
          <p className="text-muted-foreground">U heeft nog geen dossiers aangevraagd.</p>
        ) : (
          <div className="space-y-4">
            {myDossiers.map((dossier) => (
              <div key={dossier.id} className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                <div>
                  <p className="font-medium text-foreground">{dossier.naam}</p>
                  <p className="text-sm text-muted-foreground">Status: {dossier.status}</p>
                  {dossier.status === "Gepland" && (
                    <p className="text-xs text-accent mt-1 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      Afspraak: {dossier.datum} om {dossier.tijd}
                    </p>
                  )}
                </div>
                <div className="text-right">
                  <span className="status-badge status-new">{dossier.type}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default function Dashboard() {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const subtitles: Record<string, string> = {
    admin: "Overzicht van alle lopende dossiers en activiteiten",
    inspecteur: "Uw toegewezen dossiers en afspraken",
    support: "Beheer dossiers en upload documenten",
    klant: "Bekijk uw dossiers en download documenten",
  };

  return (
    <DashboardLayout
      title={`Welkom, ${user?.naam.split(" ")[0]}`}
      subtitle={user ? subtitles[user.role] : ""}
    >
      <div className="space-y-8">
        {user?.role === "admin" && <AdminDashboard />}
        {user?.role === "inspecteur" && <InspecteurDashboard />}
        {user?.role === "support" && <SupportDashboard />}
        {user?.role === "klant" && <KlantDashboard />}
      </div>
    </DashboardLayout>
  );
}
