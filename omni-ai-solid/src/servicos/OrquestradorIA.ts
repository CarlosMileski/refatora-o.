import { GeradorIA } from "../ia/GeradorIA";
import { ServicoCobranca } from "./ServicoCobranca";

// SRP: Esta classe tem uma única responsabilidade — orquestrar a requisição.
//      Não sabe COMO gerar conteúdo nem COMO cobrar. Delega para especialistas.
// OCP: Para suportar novos tipos de IA, basta registrar um novo GeradorIA.
//      Este orquestrador nunca precisará ser alterado.
export class OrquestradorIA {
  private readonly geradores = new Map<string, GeradorIA>();

  constructor(private readonly servicoCobranca: ServicoCobranca) {}

  registrarGerador(tipo: string, gerador: GeradorIA): void {
    this.geradores.set(tipo.toUpperCase(), gerador);
  }

  processarRequisicao(usuarioId: string, tipo: string, prompt: string): string {
    const gerador = this.geradores.get(tipo.toUpperCase());

    if (!gerador) {
      throw new Error(`Tipo de geração não suportado: "${tipo}". Registre um gerador para este tipo.`);
    }

    console.log(`[Orquestrador] Processando requisição do tipo "${tipo}"...`);
    const resultado = gerador.gerar(prompt);

    // SRP: Delega a cobrança — não implementa ela aqui.
    this.servicoCobranca.registrarCobranca(usuarioId, 1.5);

    return resultado;
  }
}
