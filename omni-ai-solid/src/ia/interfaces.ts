// ISP: Em vez de uma única interface "faz-tudo",
// cada capacidade de IA tem sua própria interface coesa.
// Modelos implementam apenas o que de fato suportam.

export interface IGeraTexto {
  gerarTexto(prompt: string): string;
}

export interface IGeraImagem {
  gerarImagem(prompt: string): string;
}

export interface IGeraAudio {
  gerarAudio(prompt: string): string;
}

export interface IGeraVideo {
  gerarVideo(prompt: string): string;
}
