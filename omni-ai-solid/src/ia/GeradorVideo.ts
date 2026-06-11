import { GeradorIA } from "./GeradorIA";
import { IGeraVideo } from "./interfaces";

// OCP em ação: Novo recurso de vídeo adicionado ZERO alterações
// nas classes existentes. Apenas estende GeradorIA e implementa IGeraVideo.
export class GeradorVideo extends GeradorIA implements IGeraVideo {
  constructor() {
    super("Sora");
  }

  gerar(prompt: string): string {
    return this.gerarVideo(prompt);
  }

  gerarVideo(prompt: string): string {
    return `[Vídeo Gerado por ${this.nomeModelo}]: clipe baseado em "${prompt}"`;
  }
}
