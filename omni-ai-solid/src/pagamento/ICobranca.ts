// DIP: Abstração (interface) que representa qualquer sistema de cobrança.
// O sistema depende desta interface, não de uma implementação concreta.
export interface ICobranca {
  cobrar(usuarioId: string, valor: number): void;
}
