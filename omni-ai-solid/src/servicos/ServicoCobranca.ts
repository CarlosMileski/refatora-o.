import { ICobranca } from "../pagamento/ICobranca";

// SRP: Esta classe tem uma única responsabilidade — registrar cobranças.
// DIP: Depende da abstração ICobranca, nunca da implementação concreta.
export class ServicoCobranca {
  constructor(private readonly sistemaCobranca: ICobranca) {}

  registrarCobranca(usuarioId: string, valor: number): void {
    console.log(`[ServicoCobranca] Iniciando cobrança para usuário ${usuarioId}...`);
    this.sistemaCobranca.cobrar(usuarioId, valor);
    console.log(`[ServicoCobranca] Cobrança registrada com sucesso.`);
  }
}
