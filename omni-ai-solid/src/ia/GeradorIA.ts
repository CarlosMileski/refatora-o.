// OCP: Classe base abstrata para qualquer gerador de conteúdo de IA.
// Novos tipos (vídeo, 3D etc.) estendem esta classe sem alterar
// o orquestrador ou as classes existentes.
export abstract class GeradorIA {
  constructor(protected readonly nomeModelo: string) {}

  abstract gerar(prompt: string): string;
}
