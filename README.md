# Escola Digital — Plataforma de cursos online

Plataforma de cursos online em pt-BR, um projeto da **Origen Labs**. O conteúdo do catálogo fica em `src/data.ts`.

## O que é

A Escola Digital ensina tecnologia e segurança digital em linguagem simples, com aulas em módulos, **quizzes**, **cenários simulados** e uma **pontuação de segurança** (checklist) para o aluno acompanhar o próprio progresso.

## Cursos

| Curso | Status | Preço |
| --- | --- | --- |
| Segurança Digital | Disponível | R$ 14,90 |
| Apps de Bancos Digitais | Em breve | R$ 14,90 |
| Apps de Mensagens | Em breve | R$ 14,90 |
| Redes Sociais | Em breve | R$ 14,90 |
| E-mail | Em breve | R$ 14,90 |
| Configurações Android | Em breve | R$ 14,90 |
| Configurações iPhone | Em breve | R$ 14,90 |
| Usar Computador | Em breve | R$ 14,90 |
| Inteligência Artificial | Em breve | R$ 14,90 |
| Ganhar Dinheiro na Internet | Em breve | R$ 14,90 |

### Segurança Digital — o primeiro curso disponível

- **Golpes no WhatsApp** — clonagem e SIM swapping
- **Golpes do Pix e Bancos** — Pix agendado, faturas e ligações falsas
- **Links Perigosos e Sites Falsos** — como detectar phishing em SMS, e-mails e páginas copiadas
- **Senhas, Celular e Privacidade** — barreiras físicas e lógicas no telefone
- **Golpes com IA** (bônus) — deepfakes de voz e imagem
- **Manual de Emergência** (bônus) — o que fazer depois de cair num golpe (MED, boletim de ocorrência, bloqueio do celular)

## Tecnologias

- React 19 + Vite + Tailwind CSS 4
- Google Gemini (`@google/genai`)
- Express (servidor) e `dotenv`
- `motion` (animações), `lucide-react` (ícones), `canvas-confetti` e `html2canvas`

## Como rodar localmente

**Pré-requisitos:** Node.js

```bash
npm install
```

Copie `.env.example` para `.env.local` e preencha `GEMINI_API_KEY` com a sua chave do Google Gemini. Depois:

```bash
npm run dev      # abre em http://localhost:3000
npm run build    # gera a versão de produção
npm run preview  # serve a versão de produção localmente
```

---

Um projeto **Origen Labs** — tecnologia explicada em linguagem simples.
