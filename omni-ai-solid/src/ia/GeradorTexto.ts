import { GeradorIA } from "./GeradorIA";
import { IGeraTexto } from "./interfaces";

// LSP + ISP: Implementa apenas IGeraTexto — não há herança de métodos
// que não fazem sentido para este modelo. Nunca lança exceções inesperadas.
export class GeradorTexto extends GeradorIA implements IGeraTexto {
  constructor() {
    super("GPT-4o");
  }

  gerar(prompt: string): string {
    return this.gerarTexto(prompt);
  }

  gerarTexto(prompt: string): string {
    return `[Texto Gerado por ${this.nomeModelo}]: ${prompt}`;
  }
}
