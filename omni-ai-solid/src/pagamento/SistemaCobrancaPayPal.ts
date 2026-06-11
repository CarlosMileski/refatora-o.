import { ICobranca } from "./ICobranca";

// DIP: Implementação alternativa — trocar de Stripe para PayPal
// é zero mudanças no restante do sistema.
export class SistemaCobrancaPayPal implements ICobranca {
  cobrar(usuarioId: string, valor: number): void {
    console.log(`[PayPal] Cobrando R$${valor.toFixed(2)} do usuário ${usuarioId}`);
  }
}
