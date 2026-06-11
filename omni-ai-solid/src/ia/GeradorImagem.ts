import { GeradorIA } from "./GeradorIA";
import { IGeraImagem } from "./interfaces";

// LSP + ISP: Implementa apenas IGeraImagem. Pode ser substituído
// por qualquer outro GeradorIA sem quebrar o sistema.
export class GeradorImagem extends GeradorIA implements IGeraImagem {
  constructor() {
    super("DALL-E 3");
  }

  gerar(prompt: string): string {
    return this.gerarImagem(prompt);
  }

  gerarImagem(prompt: string): string {
    return `[Imagem Gerada por ${this.nomeModelo}]: URL baseada em "${prompt}"`;
  }
}
