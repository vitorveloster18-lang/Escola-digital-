import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

interface ModuleFAQProps {
  courseId: number;
  moduleId: number;
}

const FAQ_DATA: Record<string, FAQItem[]> = {
  // Course 1, Module 1: Golpes no WhatsApp
  "1_1": [
    {
      id: 1,
      question: "O WhatsApp pode bloquear minha conta por receber muitas mensagens?",
      answer: "Não diretamente, mas se muitas pessoas denunciarem sua conta por spam ou comportamento suspeito, o WhatsApp pode banir seu número temporariamente ou permanentemente."
    },
    {
      id: 2,
      question: "Ativar a Confirmação em duas etapas realmente impede invasões?",
      answer: "Sim, impede que criminosos usem seu número em outro celular, pois exige um PIN de 6 dígitos que só você sabe. Nunca compartilhe esse PIN com ninguém."
    },
    {
      id: 3,
      question: "Como sei se meu WhatsApp está clonado ou sendo monitorado?",
      answer: "Vá em Configurações > Aparelhos Conectados e confira a lista. Se houver algum computador ou celular desconhecido, clique nele e selecione \"Desconectar\" imediatamente."
    },
    {
      id: 4,
      question: "Recebi um código SMS que não pedi. O que devo fazer?",
      answer: "Ignore e apague o SMS. Alguém digitou seu número por engano ou está tentando roubar sua conta. Nunca repasse esse código de 6 dígitos para ninguém."
    }
  ],
  // Course 1, Module 2: Golpes do Pix e Bancos
  "1_2": [
    {
      id: 1,
      question: "E se eu mandar Pix para a pessoa errada?",
      answer: "Vá no extrato, toque na transação e procure \"Solicitar devolução\". Se não encontrar, ligue para o banco."
    },
    {
      id: 2,
      question: "O Pix funciona nos fins de semana?",
      answer: "Sim! O Pix funciona 24 horas, todos os dias, incluindo feriados."
    },
    {
      id: 3,
      question: "Tem limite de valor por Pix?",
      answer: "Sim. Cada banco define os limites. Você pode ajustar em Pix → Configurações → Meus Limites."
    },
    {
      id: 4,
      question: "É seguro fazer Pix pelo celular?",
      answer: "Sim, desde que use o app oficial do banco (baixado pela loja) e tenha biometria e verificação em duas etapas ativadas."
    }
  ],
  // Course 1, Module 3: Links Perigosos e Sites Falsos
  "1_3": [
    {
      id: 1,
      question: "Como diferenciar um link verdadeiro de um falso?",
      answer: "Olhe atentamente para o endereço (URL). Golpistas usam variações sutis, como trocar \"o\" por \"0\" (ex: n0ticias.com) ou usar extensões estranhas (.xyz, .top)."
    },
    {
      id: 2,
      question: "O cadeado de segurança (HTTPS) garante que o site é seguro?",
      answer: "Não mais! Hoje em dia, sites falsos também conseguem certificado de segurança (cadeado). O cadeado apenas indica que a conexão é criptografada, não que o dono do site é confiável."
    },
    {
      id: 3,
      question: "Se eu só clicar em um link, posso ter meu celular hackeado?",
      answer: "É raro ser hackeado apenas por abrir o link (a menos que haja uma vulnerabilidade grave no navegador). O perigo real é quando você preenche formulários ou baixa aplicativos do site."
    },
    {
      id: 4,
      question: "Recebi um aviso de compra aprovada via SMS com um número 0800. É confiável?",
      answer: "Quase sempre é golpe da \"Falsa Central\". Bancos não enviam SMS com números 0800 gerais. Ligue para o número oficial impresso atrás do seu cartão de crédito para conferir."
    }
  ],
  // Course 1, Module 4: Senhas, Celular e Privacidade
  "1_4": [
    {
      id: 1,
      question: "O que é o Bloqueio por IMEI e como funciona?",
      answer: "É o bloqueio do aparelho junto à operadora de telefonia. Com o número do IMEI (que você obtém digitando *#06# no discador), você impede que o celular roubado se conecte a qualquer rede móvel."
    },
    {
      id: 2,
      question: "Guardar minhas senhas no navegador (Chrome, Safari, etc.) é seguro?",
      answer: "É mais seguro do que usar a mesma senha para tudo ou anotar num bloco de notas, mas se alguém conseguir acesso físico e senha do seu celular desatento, poderá visualizá-las."
    },
    {
      id: 3,
      question: "Como ocultar os aplicativos de banco no celular?",
      answer: "A maioria dos celulares modernos possui uma função própria nas configurações de tela para \"Ocultar Aplicativos\" ou criar uma pasta segura e protegida por senha separada (ex: Pasta Segura da Samsung)."
    },
    {
      id: 4,
      question: "É necessário trocar de senha com frequência?",
      answer: "Mais importante do que trocar sempre é criar senhas fortes, únicas e fáceis de lembrar para você, mas impossíveis para sistemas descobrirem, utilizando letras, números e símbolos combinados."
    }
  ],
  // Course 1, Module 5: Golpes com IA
  "1_5": [
    {
      id: 1,
      question: "Como posso saber se um áudio de parente pedindo dinheiro foi gerado por IA?",
      answer: "Desconfie de urgência extrema. Faça uma pergunta íntima, cujo detalhe só vocês saibam, ou tente ligar de volta por chamada convencional do celular (linha analógica)."
    },
    {
      id: 2,
      question: "Vídeos de famosos recomendando investimentos são fáceis de forjar?",
      answer: "Sim! Golpistas usam softwares de deepfake para clonar rostos e vozes de jornalistas de TV, celebridades ou empresários. Nunca compre nada oferecido em anúncios repentinos de redes sociais."
    },
    {
      id: 3,
      question: "O que é a técnica da \"Palavra-Chave Familiar\"?",
      answer: "É uma palavra secreta combinada previamente com seus familiares. Se alguém ligar de outro número dizendo ser você e pedir Pix, basta pedir a palavra-chave para comprovar a identidade."
    }
  ],
  // Course 1, Module 6: Manual de Emergência
  "1_6": [
    {
      id: 1,
      question: "O que é o MED (Mecanismo Especial de Devolução) do Pix?",
      answer: "É um sistema do Banco Central que facilita a devolução de valores em fraudes ou golpes. O cliente entra em contato com o banco em até 80 dias para registrar a queixa e pedir o bloqueio temporário das contas recebedoras."
    },
    {
      id: 2,
      question: "Qual a diferença entre Boletim de Ocorrência online e presencial?",
      answer: "Têm o mesmo valor jurídico. O B.O. online é mais rápido e prático, ideal para fraudes digitais e furtos, enquanto o presencial é recomendado para crimes com violência física."
    },
    {
      id: 3,
      question: "Como mudo minhas senhas se roubarem o celular e dependo dele para receber códigos?",
      answer: "Acesse a conta do seu provedor de email (Gmail/Outlook) ou redes sociais por um computador confiável, vá em gerenciamento de conta e clique em \"Desconectar todos os aparelhos\" para invalidar o acesso antigo."
    }
  ]
};

const GENERIC_FAQ: FAQItem[] = [
  {
    id: 1,
    question: "Posso imprimir este conteúdo?",
    answer: "Sim! Toque no botão 🖨️ no topo."
  },
  {
    id: 2,
    question: "Como aumento a letra?",
    answer: "Use os botões A- A A+ no topo."
  },
  {
    id: 3,
    question: "Posso ouvir em vez de ler?",
    answer: "Sim! Toque em 🔊 Ouvir esta aula."
  },
  {
    id: 4,
    question: "Funciona sem internet?",
    answer: "Módulos já acessados ficam disponíveis offline."
  }
];

export const ModuleFAQ: React.FC<ModuleFAQProps> = ({ courseId, moduleId }) => {
  const fKey = `${courseId}_${moduleId}`;
  const faqs = FAQ_DATA[fKey] || GENERIC_FAQ;

  const [openId, setOpenId] = useState<number | null>(null);

  // Collapse whenever course/module changes
  useEffect(() => {
    setOpenId(null);
  }, [courseId, moduleId]);

  const toggleOpen = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="mt-8 bg-surface border border-outline-variant rounded-2xl p-5 shadow-xs transition-colors">
      <div className="flex items-center gap-2 pb-4 border-b border-outline-variant mb-4">
        <HelpCircle className="w-5 h-5 text-primary" />
        <h3 className="font-display font-black text-lg text-on-surface">❓ Dúvidas Frequentes</h3>
      </div>

      <div className="flex flex-col gap-3">
        {faqs.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div 
              key={faq.id} 
              className={`border border-outline-variant/60 rounded-xl overflow-hidden transition-all duration-200 ${
                isOpen ? 'bg-surface-container-low border-primary/20' : 'bg-surface hover:bg-surface-container-lowest'
              }`}
            >
              <button
                onClick={() => toggleOpen(faq.id)}
                className="w-full text-left p-4 flex justify-between items-center gap-4 focus:outline-none focus:ring-1 focus:ring-primary/45 select-none cursor-pointer"
              >
                <span className="font-sans font-bold text-sm sm:text-base text-on-surface leading-tight">
                  ❓ {faq.question}
                </span>
                <span className="shrink-0 text-on-surface-variant p-1 bg-surface-container rounded-full">
                  {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.18, ease: "easeInOut" }}
                  >
                    <div className="px-4 pb-4 pt-1 font-sans text-xs sm:text-sm text-on-surface-variant leading-relaxed text-left border-t border-outline-variant/30 flex gap-3">
                      <span className="text-primary text-base font-bold select-none shrink-0">→</span>
                      <span>{faq.answer}</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
};
