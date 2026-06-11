import { ICobranca } from "./ICobranca";

// DIP: Implementação concreta de ICobranca para o Stripe.
// A lógica da AssistenteOmniIA nunca dependerá diretamente desta classe.
export class SistemaCobrancaStripe implements ICobranca {
  cobrar(usuarioId: string, valor: number): void {
    console.log(`[Stripe] Cobrando R$${valor.toFixed(2)} do usuário ${usuarioId}`);
  }
}
