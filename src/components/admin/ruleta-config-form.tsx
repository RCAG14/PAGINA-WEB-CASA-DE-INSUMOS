"use client";

import { useState, useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Snowflake } from "lucide-react";
import {
  guardarConfigRuletaAction,
  guardarDecoracionNavidenaAction,
} from "@/app/admin/accesorios/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { probabilidadesGiro, type ConfigRuleta } from "@/lib/ruleta";
import { getErrorMessage, toast } from "@/lib/toast";

const TH = "font-mono-technical text-xs uppercase tracking-wider";
const pct = (n: number) => `${n.toLocaleString("es-BO", { maximumFractionDigits: 1 })} %`;

const CAMPOS = [
  { clave: "envioGratis", label: "Envío gratis" },
  { clave: "descuento15", label: "15% de descuento" },
  { clave: "descuento5", label: "5% de descuento" },
] as const;

export function RuletaConfigForm({ config, decoracion }: { config: ConfigRuleta; decoracion: boolean }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [v, setV] = useState<ConfigRuleta>(config);
  const [copos, setCopos] = useState(decoracion);

  const sumaBase = v.envioGratis + v.descuento15 + v.descuento5;
  const giros = Array.from({ length: Math.max(1, Math.min(10, v.maxGiros || 1)) }, (_, i) => ({
    numero: i + 1,
    ...probabilidadesGiro(v, i + 1),
  }));

  function guardar(e: FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      try {
        await guardarConfigRuletaAction(v);
        router.refresh();
        toast.success("Ruleta guardada.");
      } catch (err) {
        toast.error({ title: "No se pudo guardar", description: getErrorMessage(err, "Revisa los valores.") });
      }
    });
  }

  function alternarCopos(activa: boolean) {
    setCopos(activa);
    startTransition(async () => {
      try {
        await guardarDecoracionNavidenaAction(activa);
        toast.success(activa ? "Copos de nieve activados." : "Copos de nieve desactivados.");
      } catch (err) {
        setCopos(!activa);
        toast.error({ title: "No se pudo guardar", description: getErrorMessage(err, "Intenta de nuevo.") });
      }
    });
  }

  const numero = (clave: keyof ConfigRuleta) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setV((c) => ({ ...c, [clave]: e.target.value === "" ? 0 : Number(e.target.value) }));

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between gap-4 rounded-xl border border-border/60 bg-card p-4 shadow-elevation-sm">
        <div className="flex items-start gap-3">
          <Snowflake className="mt-0.5 size-5 text-sky-500" />
          <div>
            <p className="text-sm font-semibold">Copos de nieve en el sitio</p>
            <p className="text-xs text-muted-foreground">
              Decoración navideña en todas las páginas públicas. Apágala cuando pasen las fiestas.
            </p>
          </div>
        </div>
        <Switch checked={copos} onCheckedChange={alternarCopos} disabled={pending} aria-label="Copos de nieve" />
      </div>

      <form onSubmit={guardar} className="flex flex-col gap-5 rounded-xl border border-border/60 bg-card p-5 shadow-elevation-sm">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold">Ruleta del regalo</p>
            <p className="text-xs text-muted-foreground">
              Si la apagas, el botón del regalo desaparece de la tienda.
            </p>
          </div>
          <Switch
            checked={v.activa}
            onCheckedChange={(x) => setV((c) => ({ ...c, activa: x }))}
            aria-label="Ruleta activa"
          />
        </div>

        <div>
          <p className="mb-2 font-mono-technical text-xs uppercase tracking-wider text-muted-foreground">
            Probabilidad del primer giro (%)
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            {CAMPOS.map((c) => (
              <div key={c.clave} className="flex flex-col gap-1.5">
                <Label htmlFor={`ru-${c.clave}`} className="text-xs">
                  {c.label}
                </Label>
                <Input
                  id={`ru-${c.clave}`}
                  type="number"
                  min={0}
                  max={100}
                  step="0.1"
                  value={v[c.clave]}
                  onChange={numero(c.clave)}
                />
              </div>
            ))}
          </div>
          <p className={sumaBase > 100 ? "mt-2 text-xs text-destructive" : "mt-2 text-xs text-muted-foreground"}>
            &quot;Vuelve a intentarlo&quot; en el primer giro: {pct(Math.max(0, 100 - sumaBase))}
            {sumaBase > 100 && " — los premios suman más de 100 %"}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="ru-inc" className="text-xs">
              Aumento por giro (puntos para CADA premio)
            </Label>
            <Input id="ru-inc" type="number" min={0} max={100} step="0.1" value={v.incremento} onChange={numero("incremento")} />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="ru-giros" className="text-xs">
              Giros por cupón
            </Label>
            <Input id="ru-giros" type="number" min={1} max={10} step={1} value={v.maxGiros} onChange={numero("maxGiros")} />
          </div>
        </div>

        <div className="overflow-x-auto rounded-lg border border-border/60">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className={TH}>Giro</TableHead>
                <TableHead className={`${TH} text-right`}>Envío gratis</TableHead>
                <TableHead className={`${TH} text-right`}>15%</TableHead>
                <TableHead className={`${TH} text-right`}>5%</TableHead>
                <TableHead className={`${TH} text-right`}>Otra vez</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {giros.map((g) => (
                <TableRow key={g.numero}>
                  <TableCell className="text-xs font-semibold">{g.numero}.º</TableCell>
                  <TableCell className="text-right text-xs">{pct(g.envio_gratis)}</TableCell>
                  <TableCell className="text-right text-xs">{pct(g.descuento_15)}</TableCell>
                  <TableCell className="text-right text-xs">{pct(g.descuento_5)}</TableCell>
                  <TableCell className="text-right text-xs text-muted-foreground">
                    {g.numero === giros.length ? `${pct(g.reintentar)} (sin premio)` : pct(g.reintentar)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <p className="text-xs text-muted-foreground">
          Solo tú ves estos porcentajes: el cliente ve una ruleta con casillas iguales. Se sigue
          girando mientras salga &quot;otra vez&quot;; si sale en el último giro, el cupón queda sin premio.
        </p>

        <Button type="submit" disabled={pending || sumaBase > 100} className="self-start">
          Guardar ruleta
        </Button>
      </form>
    </div>
  );
}
