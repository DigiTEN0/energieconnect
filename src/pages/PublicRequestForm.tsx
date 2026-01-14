import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Zap, Send, CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { toast } from "sonner";
import { useDossiers } from "@/contexts/DossierContext";

const formSchema = z.object({
  naam: z.string().min(2, "Naam moet minimaal 2 karakters bevatten").max(100),
  email: z.string().email("Voer een geldig e-mailadres in").max(255),
  telefoon: z.string().min(10, "Voer een geldig telefoonnummer in").max(15),
  adres: z.string().min(5, "Voer een volledig adres in").max(255),
  postcode: z.string().regex(/^[1-9][0-9]{3}\s?[a-zA-Z]{2}$/, "Voer een geldige postcode in"),
  plaats: z.string().min(2, "Voer een plaatsnaam in").max(100),
  type: z.string().min(1, "Selecteer een type aanvraag"),
  opmerkingen: z.string().max(1000).optional(),
});

type FormData = z.infer<typeof formSchema>;

const aanvraagTypes = [
  { value: "Label C", label: "Energielabel C (kantoor)" },
  { value: "Label A", label: "Energielabel Woning" },
  { value: "Maatwerkadvies", label: "Maatwerkadvies" },
  { value: "BENG", label: "EPA-W Bouwbesluit" },
  { value: "Label C", label: "Verduurzamingsadvies" },
];

export default function PublicRequestForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { addDossier } = useDossiers();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      naam: "",
      email: "",
      telefoon: "",
      adres: "",
      postcode: "",
      plaats: "",
      type: "",
      opmerkingen: "",
    },
  });

  const onSubmit = (data: FormData) => {
    addDossier({
      naam: data.naam,
      email: data.email,
      telefoon: data.telefoon,
      adres: `${data.adres}, ${data.postcode} ${data.plaats}`,
      type: data.type as any,
      opmerkingen: data.opmerkingen,
    });
    setIsSubmitted(true);
    toast.success("Uw aanvraag is succesvol verzonden!");
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 flex items-center justify-center p-4">
        <div className="max-w-md w-full text-center animate-fade-in">
          <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-8 h-8 text-success" />
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-2">
            Aanvraag ontvangen!
          </h1>
          <p className="text-muted-foreground mb-6">
            Bedankt voor uw aanvraag. We nemen binnen 24 uur contact met u op om de details te bespreken.
          </p>
          <Button onClick={() => setIsSubmitted(false)} variant="outline">
            Nieuwe aanvraag
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5">
      {/* Header */}
      <header className="border-b border-border/50 bg-background/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary">
              <Zap className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <span className="font-bold text-foreground text-lg">EnergieLabel</span>
              <span className="text-muted-foreground text-sm ml-2">Professionals</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Info */}
          <div className="lg:sticky lg:top-24">
            <h1 className="text-4xl font-bold text-foreground mb-4 tracking-tight">
              Vraag uw energielabel aan
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Vul het formulier in en ontvang binnen 24 uur een offerte op maat. 
              Onze gecertificeerde adviseurs staan voor u klaar.
            </p>

            <div className="space-y-4">
              {[
                "Gecertificeerde EPA-adviseurs",
                "Snelle doorlooptijd (gemiddeld 5 werkdagen)",
                "Vaste prijzen zonder verrassingen",
                "Persoonlijke begeleiding",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-success/10 flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-success" />
                  </div>
                  <span className="text-foreground">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-12 p-6 rounded-xl bg-card border border-border/50">
              <h3 className="font-semibold text-foreground mb-2">Vragen?</h3>
              <p className="text-muted-foreground text-sm mb-4">
                Neem contact met ons op voor persoonlijk advies.
              </p>
              <div className="space-y-2 text-sm">
                <p className="text-foreground">📞 085 - 123 4567</p>
                <p className="text-foreground">✉️ info@energielabel.nl</p>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="bg-card rounded-2xl border border-border/50 shadow-lg p-8 animate-slide-up">
            <h2 className="text-xl font-semibold text-foreground mb-6">
              Aanvraagformulier
            </h2>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                <FormField
                  control={form.control}
                  name="naam"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="input-label">Naam *</FormLabel>
                      <FormControl>
                        <Input placeholder="Volledige naam of bedrijfsnaam" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid sm:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="input-label">E-mailadres *</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="uw@email.nl" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="telefoon"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="input-label">Telefoonnummer *</FormLabel>
                        <FormControl>
                          <Input type="tel" placeholder="06 - 12345678" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="adres"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="input-label">Adres *</FormLabel>
                      <FormControl>
                        <Input placeholder="Straatnaam en huisnummer" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid sm:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="postcode"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="input-label">Postcode *</FormLabel>
                        <FormControl>
                          <Input placeholder="1234 AB" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="plaats"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="input-label">Plaats *</FormLabel>
                        <FormControl>
                          <Input placeholder="Amsterdam" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="type"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="input-label">Type aanvraag *</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Selecteer type aanvraag" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {aanvraagTypes.map((type) => (
                            <SelectItem key={type.value} value={type.value}>
                              {type.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="opmerkingen"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="input-label">Opmerkingen</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Eventuele aanvullende informatie..."
                          className="resize-none"
                          rows={4}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" size="lg" className="w-full mt-6">
                  <Send className="w-4 h-4 mr-2" />
                  Aanvraag versturen
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 mt-16 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-muted-foreground">
          © 2026 EnergieLabel Professionals. Alle rechten voorbehouden.
        </div>
      </footer>
    </div>
  );
}
