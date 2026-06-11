# OmniAI — Refatoração SOLID

Refatoração completa da arquitetura legada da plataforma OmniAI aplicando os 5 princípios S.O.L.I.D.

---

## Estrutura do Projeto

```
src/
├── ia/
│   ├── interfaces.ts        # ISP — interfaces segregadas por capacidade
│   ├── GeradorIA.ts         # OCP — classe base abstrata extensível
│   ├── GeradorTexto.ts      # LSP + ISP — só implementa IGeraTexto
│   ├── GeradorImagem.ts     # LSP + ISP — só implementa IGeraImagem
│   ├── GeradorAudio.ts      # LSP + ISP — só implementa IGeraAudio
│   └── GeradorVideo.ts      # OCP — novo recurso sem alterar código existente
├── pagamento/
│   ├── ICobranca.ts         # DIP — abstração do sistema de cobrança
│   ├── SistemaCobrancaStripe.ts
│   ├── SistemaCobrancaPayPal.ts
│   └── SistemaCobrancaPix.ts
├── servicos/
│   ├── ServicoCobranca.ts   # SRP — responsabilidade única: cobrar
│   └── OrquestradorIA.ts    # SRP + OCP — orquestra sem implementar
└── index.ts                 # Composição e demonstração
```

---

## Decisões Arquiteturais por Princípio

### SRP — Single Responsibility Principle

**Problema:** `AssistenteOmniIA` acumulava três responsabilidades distintas:
roteamento de requisições, geração de conteúdo e faturamento.

**Solução:** Cada responsabilidade foi isolada em sua própria classe:

| Classe | Responsabilidade única |
|---|---|
| `GeradorTexto / GeradorImagem / GeradorAudio` | Gerar um tipo específico de conteúdo |
| `ServicoCobranca` | Registrar cobranças |
| `OrquestradorIA` | Coordenar o fluxo entre gerador e cobrança |

Agora uma mudança no sistema de pagamento não afeta os geradores, e
vice-versa.

---

### OCP — Open/Closed Principle

**Problema:** O método `processarRequisicaoUsuario` usava `if/else` para
decidir o que fazer. Adicionar vídeo exigiria alterar esse método — violando
"aberto para extensão, fechado para modificação".

**Solução:** `OrquestradorIA` usa um `Map<string, GeradorIA>`. Cada tipo
de conteúdo é um objeto registrado em tempo de composição. Para lançar
geração de vídeo bastou criar `GeradorVideo` e registrá-lo:

```typescript
orquestrador.registrarGerador("VIDEO", new GeradorVideo());
```

Zero linhas alteradas nas classes existentes.

---

### LSP — Liskov Substitution Principle

**Problema:** `ModeloFocadoEmTexto` herdava de `AssistenteOmniIA` mas
lançava `Error` em `gerarImagem` e `gerarAudio`. Qualquer código que
esperasse um `AssistenteOmniIA` poderia explodir em runtime.

**Solução:** A hierarquia foi corrigida com a classe abstrata `GeradorIA`.
Cada subclasse implementa **apenas** o contrato que consegue honrar:

- `GeradorTexto extends GeradorIA implements IGeraTexto`
- `GeradorImagem extends GeradorIA implements IGeraImagem`

Nenhuma subclasse lança exceções inesperadas. Qualquer `GeradorIA` pode
substituir outro sem surpresas.

---

### ISP — Interface Segregation Principle

**Problema:** A interface `IModelosIA` obrigava **todos** os modelos a
implementar texto, imagem e áudio, mesmo os que não suportavam.

**Solução:** A interface foi fragmentada em contratos coesos e independentes:

```typescript
interface IGeraTexto  { gerarTexto(prompt: string): string; }
interface IGeraImagem { gerarImagem(prompt: string): string; }
interface IGeraAudio  { gerarAudio(prompt: string): string; }
interface IGeraVideo  { gerarVideo(prompt: string): string; }
```

Cada modelo de IA implementa somente as interfaces relevantes à sua
capacidade real.

---

### DIP — Dependency Inversion Principle

**Problema:** `registrarCobranca` instanciava `SistemaCobrancaStripe`
diretamente. Trocar para PayPal ou Pix exigiria alterar essa classe.

**Solução:** Foi criada a abstração `ICobranca`. `ServicoCobranca` recebe
a implementação via construtor (injeção de dependências). Para trocar o
gateway de pagamento, basta alterar **uma linha** no ponto de composição:

```typescript
// Antes (acoplado):
const stripe = new SistemaCobrancaStripe();

// Depois (desacoplado — troca em 1 linha):
const sistemaCobranca = new SistemaCobrancaPix();
const servicoCobranca = new ServicoCobranca(sistemaCobranca);
```

---

## Como Executar

```bash
npm install
npm start
```

### Saída esperada

```
===== OmniAI — Sistema Refatorado (SOLID) =====

[ServicoCobranca] Iniciando cobrança para usuário user_42...
[Stripe] Cobrando R$1.50 do usuário user_42
[ServicoCobranca] Cobrança registrada com sucesso.
[Texto Gerado por GPT-4o]: Explique SOLID em 3 linhas

[ServicoCobranca] Iniciando cobrança para usuário user_42...
[Stripe] Cobrando R$1.50 do usuário user_42
[ServicoCobranca] Cobrança registrada com sucesso.
[Imagem Gerada por DALL-E 3]: URL baseada em "Pôr do sol no Pão de Açúcar"

[ServicoCobranca] Iniciando cobrança para usuário user_42...
[Stripe] Cobrando R$1.50 do usuário user_42
[ServicoCobranca] Cobrança registrada com sucesso.
[Áudio Gerado por ElevenLabs]: arquivo de voz para "Bem-vindo à OmniAI!"

[ServicoCobranca] Iniciando cobrança para usuário user_42...
[Stripe] Cobrando R$1.50 do usuário user_42
[ServicoCobranca] Cobrança registrada com sucesso.
[Vídeo Gerado por Sora]: clipe baseado em "Timelapse de São Paulo"

[Erro esperado] Tipo de geração não suportado: "3D". Registre um gerador para este tipo.
```
