import { createContext, useContext, useState, ReactNode, useEffect } from "react";

export interface Dossier {
  id: string;
  naam: string;
  adres: string;
  email: string;
  telefoon: string;
  type: "Label C" | "Maatwerkadvies" | "Label A" | "BENG";
  status: "Nieuw" | "In behandeling" | "Gepland" | "Uitgevoerd" | "Afgerond";
  datum: string;
  medewerker?: string;
  opmerkingen?: string;
}

interface DossierContextType {
  dossiers: Dossier[];
  addDossier: (dossier: Omit<Dossier, "id" | "status" | "datum">) => void;
  updateDossierStatus: (id: string, status: Dossier["status"]) => void;
}

const DossierContext = createContext<DossierContextType | undefined>(undefined);

export function DossierProvider({ children }: { children: ReactNode }) {
  const [dossiers, setDossiers] = useState<Dossier[]>(() => {
    const saved = localStorage.getItem("crm_dossiers");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("crm_dossiers", JSON.stringify(dossiers));
  }, [dossiers]);

  const addDossier = (data: Omit<Dossier, "id" | "status" | "datum">) => {
    const newDossier: Dossier = {
      ...data,
      id: Math.random().toString(36).substr(2, 9),
      status: "Nieuw",
      datum: new Date().toLocaleDateString("nl-NL"),
    };
    setDossiers((prev) => [newDossier, ...prev]);
  };

  const updateDossierStatus = (id: string, status: Dossier["status"], appointmentData?: { datum: string; tijd: string; medewerker: string }) => {
    setDossiers((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status, ...appointmentData } : d))
    );
  };

  return (
    <DossierContext.Provider value={{ dossiers, addDossier, updateDossierStatus }}>
      {children}
    </DossierContext.Provider>
  );
}

export function useDossiers() {
  const context = useContext(DossierContext);
  if (!context) {
    throw new Error("useDossiers must be used within a DossierProvider");
  }
  return context;
}