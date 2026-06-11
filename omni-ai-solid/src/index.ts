import { SistemaCobrancaStripe } from "./pagamento/SistemaCobrancaStripe";
import { SistemaCobrancaPayPal } from "./pagamento/SistemaCobrancaPayPal";
import { SistemaCobrancaPix } from "./pagamento/SistemaCobrancaPix";
import { ServicoCobranca } from "./servicos/ServicoCobranca";
import { OrquestradorIA } from "./servicos/OrquestradorIA";
import { GeradorTexto } from "./ia/GeradorTexto";
import { GeradorImagem } from "./ia/GeradorImagem";
import { GeradorAudio } from "./ia/GeradorAudio";
import { GeradorVideo } from "./ia/GeradorVideo";

// ─────────────────────────────────────────────
// COMPOSIÇÃO: montagem do sistema via injeção de dependências
// ─────────────────────────────────────────────

// DIP: Podemos trocar entre Stripe, PayPal ou Pix mudando apenas esta linha
const sistemaCobranca = new SistemaCobrancaStripe();
// const sistemaCobranca = new SistemaCobrancaPayPal();
// const sistemaCobranca = new SistemaCobrancaPix();

const servicoCobranca = new ServicoCobranca(sistemaCobranca);
const orquestrador = new OrquestradorIA(servicoCobranca);

// OCP: Registro de geradores — adicionar vídeo não alterou nenhuma classe existente
orquestrador.registrarGerador("TEXTO", new GeradorTexto());
orquestrador.registrarGerador("IMAGEM", new GeradorImagem());
orquestrador.registrarGerador("AUDIO", new GeradorAudio());
orquestrador.registrarGerador("VIDEO", new GeradorVideo()); // Novo recurso!

// ─────────────────────────────────────────────
// USO
// ─────────────────────────────────────────────

const usuarioId = "user_42";

console.log("\n===== OmniAI — Sistema Refatorado (SOLID) =====\n");

const respostaTexto = orquestrador.processarRequisicao(usuarioId, "TEXTO", "Explique SOLID em 3 linhas");
console.log(respostaTexto);

console.log();

const respostaImagem = orquestrador.processarRequisicao(usuarioId, "IMAGEM", "Pôr do sol no Pão de Açúcar");
console.log(respostaImagem);

console.log();

const respostaAudio = orquestrador.processarRequisicao(usuarioId, "AUDIO", "Bem-vindo à OmniAI!");
console.log(respostaAudio);

console.log();

// OCP — Novo tipo de vídeo sem alterar nada do código anterior:
const respostaVideo = orquestrador.processarRequisicao(usuarioId, "VIDEO", "Timelapse de São Paulo");
console.log(respostaVideo);

console.log();

// Demonstração de erro tratado corretamente:
try {
  orquestrador.processarRequisicao(usuarioId, "3D", "Modelo de carro futurista");
} catch (e) {
  console.error(`[Erro esperado] ${(e as Error).message}`);
}
