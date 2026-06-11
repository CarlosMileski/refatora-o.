import { GeradorIA } from "./GeradorIA";
import { IGeraAudio } from "./interfaces";

// LSP + ISP: Responsabilidade única — gera áudio.
// Nenhum método herdado "inválido" presente na classe.
export class GeradorAudio extends GeradorIA implements IGeraAudio {
  constructor() {
    super("ElevenLabs");
  }

  gerar(prompt: string): string {
    return this.gerarAudio(prompt);
  }

  gerarAudio(prompt: string): string {
    return `[Áudio Gerado por ${this.nomeModelo}]: arquivo de voz para "${prompt}"`;
  }
}
