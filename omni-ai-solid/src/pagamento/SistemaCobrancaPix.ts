import { ICobranca } from "./ICobranca";

// DIP: Mais uma implementação — Pix —
// inserida sem nenhuma alteração nas classes existentes.
export class SistemaCobrancaPix implements ICobranca {
  cobrar(usuarioId: string, valor: number): void {
    console.log(`[Pix] Cobrando R$${valor.toFixed(2)} do usuário ${usuarioId}`);
  }
}
