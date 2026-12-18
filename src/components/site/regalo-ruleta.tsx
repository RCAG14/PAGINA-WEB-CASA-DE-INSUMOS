import { cookies } from "next/headers";
import { RegaloRuletaCliente } from "@/components/site/regalo-ruleta-cliente";
import { consultarCupon, getConfigRuleta } from "@/lib/data/ruleta";
import { COOKIE_CUPON } from "@/lib/ruleta";

/**
 * Botón del regalo de /accesorios. No aparece si la ruleta está apagada en el
 * panel. Si el navegador ya tiene un cupón (cookie), retoma donde quedó.
 */
export async function RegaloRuleta() {
  const config = await getConfigRuleta();
  if (!config.activa) return null;

  const codigo = (await cookies()).get(COOKIE_CUPON)?.value;
  const estado = codigo ? await consultarCupon(codigo) : null;

  return (
    <RegaloRuletaCliente
      inicial={{
        conCupon: !!estado?.ok,
        girosRestantes: estado?.ok ? estado.maxGiros - estado.girosHechos : 0,
        premio: estado?.ok ? estado.premio : null,
      }}
    />
  );
}
