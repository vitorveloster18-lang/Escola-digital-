import React, { useState } from 'react';
import { Shield, Lock, Smartphone, AlertTriangle, CheckCircle2, User, Key, Mail, Cpu, RefreshCw, ChevronRight } from 'lucide-react';

export const PrivacyIntro: React.FC = () => (
  <div id="privacy_intro" className="flex flex-col gap-6 leading-relaxed font-sans text-xs">
    <div className="p-6 bg-primary-container/10 border border-primary-container/30 rounded-2xl">
      <h2 className="font-display font-black text-lg text-primary mb-2 flex items-center gap-2 uppercase">
        <Shield className="w-6 h-6 text-primary" />
        🔐 Senhas, Celular e Privacidade: Blindagem Básica para Iniciantes
      </h2>
      <h3 className="font-bold text-sm text-primary mb-2">📌 INTRODUÇÃO</h3>
      <p className="text-on-surface-variant mb-4">
        Você usa a mesma senha em vários sites? Sua senha é "123456" ou sua data de nascimento? Você nunca ativou a verificação em duas etapas? Se respondeu "sim" a qualquer uma dessas perguntas, você está em risco.
      </p>
      
      <div className="flex flex-col gap-3">
        <div className="flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
            <p className="text-on-surface-variant">Um levantamento global revelou que mais de <strong>19 bilhões de senhas foram expostas em vazamentos apenas no último ano.</strong></p>
        </div>
        <div className="flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
            <p className="text-on-surface-variant">O uso contínuo de senhas fracas e repetidas, como "123456", "admin" e "password", seguem sendo incrivelmente populares e perigosas. Essas combinações podem ser quebradas em segundos por hackers com ferramentas automáticas, colocando milhões de contas em risco.</p>
        </div>
        <div className="flex items-start gap-2 border-t border-outline-variant/30 pt-3 mt-1">
            <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
            <p className="text-on-surface-variant">A realidade digital brasileira é alarmante: entre o último trimestre de 2024 e o primeiro semestre de 2025, <strong>416 milhões de contas foram expostas.</strong> Isso significa que, em média, cada brasileiro conectado tem quase duas contas comprometidas.</p>
        </div>
        <div className="flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
            <p className="text-on-surface-variant">Em abril de 2026, foi reportada a oferta, na dark web, de um banco de dados chamado "MORGUE" atribuído ao portal Gov.br, com 251.720.444 registros de CPFs, vendido por apenas US$ 500 (80 vezes menos que no começo).</p>
        </div>
      </div>
    </div>
    
    <p className="text-sm font-medium text-on-surface">Este guia foi feito para você aprender, passo a passo, a proteger suas senhas, seu celular e sua privacidade — mesmo que nunca tenha feito isso antes. Em 10 minutos, você estará muito mais seguro.</p>
    
    <div className="p-4 bg-error-container/10 border border-error/20 rounded-xl text-error-on-container flex gap-3 items-center">
      <div className="bg-error/10 p-2 rounded-full hidden sm:block">
         <Key className="w-6 h-6 text-error" />
      </div>
      <div>
        <p className="font-bold text-sm tracking-wide text-error">Regra de Ouro:</p>
        <p className="text-xs mt-1">Sua senha é a chave da sua vida digital. Trate-a como trata a chave da sua casa.</p>
      </div>
    </div>
  </div>
);

export const ChapterOnePrivacy: React.FC = () => (
  <div className="flex flex-col gap-6 text-xs">
    <div className="flex flex-col gap-2">
        <h3 className="font-display font-black text-xl text-primary leading-tight">📖 CAPÍTULO 1 <br/> COMO CRIAR UMA SENHA FORTE</h3>
        <div className="w-12 h-1 bg-primary rounded-full"></div>
    </div>
    
    <div className="space-y-4 text-on-surface-variant leading-relaxed">
        <h4 className="font-bold text-sm text-on-surface">O tamanho do problema:</h4>
        <p>Segundo o levantamento da NordPass, a senha mais usada no Brasil em 2025 foi "admin", seguida por sequências numéricas como "123456", "12345678" e "102030". A lista inclui ainda combinações como "password", "123mudar" e "gvt12345". A persistência de senhas como "123456" no topo das listas ano após ano demonstra que a comodidade ainda prevalece sobre a segurança para a maioria das pessoas.</p>
        
        <div className="bg-[#EFF6FF] border border-blue-200 p-4 rounded-xl mt-4">
            <h5 className="font-bold text-blue-800 mb-3 text-sm">🏆 As 20 senhas mais usadas no Brasil (TODAS são perigosas!):</h5>
            <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-xs">
                <div className="font-mono text-error">1. admin</div><div className="text-on-surface-variant">&lt; 1 seg</div>
                <div className="font-mono text-error">2. 123456</div><div className="text-on-surface-variant">&lt; 1 seg</div>
                <div className="font-mono text-error">3. 12345678</div><div className="text-on-surface-variant">&lt; 1 seg</div>
                <div className="font-mono text-error">4. 102030</div><div className="text-on-surface-variant">&lt; 1 seg</div>
                <div className="font-mono text-error">5. password</div><div className="text-on-surface-variant">&lt; 1 seg</div>
                <div className="font-mono text-error">6. 123mudar</div><div className="text-on-surface-variant">3 min</div>
                <div className="font-mono text-error">7. gvt12345</div><div className="text-on-surface-variant">5 min</div>
                <div className="font-mono text-error">8. abc123</div><div className="text-on-surface-variant">&lt; 1 seg</div>
                <div className="font-mono text-error">9. senha123</div><div className="text-on-surface-variant">2 min</div>
                <div className="font-mono text-error">10. 12345</div><div className="text-on-surface-variant">&lt; 1 seg</div>
                <div className="font-mono text-error">11. maria123</div><div className="text-on-surface-variant">3 min</div>
                <div className="font-mono text-error">12. 010203</div><div className="text-on-surface-variant">&lt; 1 seg</div>
                <div className="font-mono text-error">13. brasil</div><div className="text-on-surface-variant">&lt; 1 seg</div>
                <div className="font-mono text-error">14. 123456789</div><div className="text-on-surface-variant">&lt; 1 seg</div>
                <div className="font-mono text-error">15. flamengo</div><div className="text-on-surface-variant">2 seg</div>
                <div className="font-mono text-error">16. corinthians</div><div className="text-on-surface-variant">3 seg</div>
                <div className="font-mono text-error">17. 1234</div><div className="text-on-surface-variant">&lt; 1 seg</div>
                <div className="font-mono text-error">18. qwerty</div><div className="text-on-surface-variant">&lt; 1 seg</div>
                <div className="font-mono text-error">19. 111111</div><div className="text-on-surface-variant">&lt; 1 seg</div>
                <div className="font-mono text-error">20. amor</div><div className="text-on-surface-variant">&lt; 1 seg</div>
            </div>
            <p className="mt-3 text-error font-bold text-[11px] leading-tight flex gap-2">
                <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                Se a sua senha está nessa lista, PARE TUDO e troque agora. Ela pode ser descoberta em menos de 1 segundo.
            </p>
        </div>
        
        <div className="my-6 space-y-3">
            <h4 className="font-bold text-sm text-on-surface">Senha fraca vs. Senha forte — Quanto tempo leva para descobrir?</h4>
            <div className="overflow-x-auto border border-outline-variant rounded-xl">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-surface-container-low text-on-surface font-bold">
                        <tr>
                            <th className="p-2 border-b border-r border-outline-variant/50">Tipo de senha</th>
                            <th className="p-2 border-b border-r border-outline-variant/50">Exemplo</th>
                            <th className="p-2 border-b border-outline-variant/50">Tempo</th>
                        </tr>
                    </thead>
                    <tbody className="text-on-surface border-b border-outline-variant/30">
                        <tr className="border-b border-outline-variant/30"><td className="p-2 border-r border-outline-variant/30">Só números (6)</td><td className="p-2 border-r border-outline-variant/30 font-mono text-error">123456</td><td className="p-2">Instantâneo</td></tr>
                        <tr className="border-b border-outline-variant/30"><td className="p-2 border-r border-outline-variant/30">Palavra simples</td><td className="p-2 border-r border-outline-variant/30 font-mono text-error">flamengo</td><td className="p-2">2 segundos</td></tr>
                        <tr className="border-b border-outline-variant/30"><td className="p-2 border-r border-outline-variant/30">Nome + números</td><td className="p-2 border-r border-outline-variant/30 font-mono text-error">maria123</td><td className="p-2">3 minutos</td></tr>
                        <tr className="border-b border-outline-variant/30"><td className="p-2 border-r border-outline-variant/30">8 char misturados</td><td className="p-2 border-r border-outline-variant/30 font-mono text-amber-600">M@ri4#21</td><td className="p-2">8 horas</td></tr>
                        <tr className="border-b border-outline-variant/30"><td className="p-2 border-r border-outline-variant/30">12 char misturados</td><td className="p-2 border-r border-outline-variant/30 font-mono text-primary">G@t0.Esc#l4!</td><td className="p-2">34.000 anos</td></tr>
                        <tr><td className="p-2 border-r border-outline-variant/30 font-bold text-primary">Frase (16+ char)</td><td className="p-2 border-r border-outline-variant/30 font-mono text-primary font-bold">EuAdoro!Café2xDia</td><td className="p-2 font-bold text-primary">1 trilhão anos</td></tr>
                    </tbody>
                </table>
            </div>
        </div>

        <div className="bg-primary-container/10 border border-primary/20 p-5 rounded-2xl space-y-4">
            <span className="practice-marker">:::pratica</span>
            <h4 className="font-bold text-sm text-primary flex items-center gap-2"><CheckCircle2 className="w-5 h-5" /> Como criar uma senha FORTE em 3 passos:</h4>
            <p className="text-[11px]">Especialistas recomendam: usar combinações longas (mínimo de 12 caracteres); misturar letras maiúsculas, minúsculas, números e símbolos; evitar dados pessoais.</p>
            
            <div className="space-y-4 mt-4">
                <div>
                    <h5 className="font-bold text-on-surface">1️⃣ PASSO 1: Escolha uma frase que faça sentido para VOCÊ</h5>
                    <p className="text-[11px] mb-1">Pense em algo fácil de lembrar, mas que ninguém adivinharia:</p>
                    <ul className="list-disc pl-5 italic text-[11px]">
                        <li>"Eu tomo café às 7 da manhã"</li>
                        <li>"Meu gato tem 3 patas cinzas"</li>
                        <li>"Adoro pizza de calabresa com guaraná"</li>
                    </ul>
                </div>
                <div>
                    <h5 className="font-bold text-on-surface">2️⃣ PASSO 2: Transforme a frase em senha</h5>
                    <p className="text-[11px] mb-1">Pegue as iniciais de cada palavra e misture com números e símbolos:</p>
                    <div className="bg-white p-2 rounded border border-outline-variant font-mono text-[11px] space-y-1">
                        <div>"Eu tomo café às 7 da manhã" ➔ <strong className="text-primary">Etc@7dM!</strong></div>
                        <div>"Meu gato tem 3 patas cinzas" ➔ <strong className="text-primary">Mgt3Pc!#</strong></div>
                    </div>
                </div>
                <div>
                    <h5 className="font-bold text-on-surface">3️⃣ PASSO 3: Adapte para cada site</h5>
                    <p className="text-[11px] mb-1">Adicione letras do nome do serviço:</p>
                    <div className="bg-white p-2 rounded border border-outline-variant font-mono text-[11px] space-y-1">
                        <div>Gmail: Etc@7dM! + Gm ➔ <strong className="text-secondary">Etc@7dM!Gm</strong></div>
                        <div>Netflix: Etc@7dM! + Nflx ➔ <strong className="text-secondary">Etc@7dM!Nflx</strong></div>
                        <div>Banco: Etc@7dM! + Bc ➔ <strong className="text-secondary">Etc@7dM!Bc</strong></div>
                    </div>
                </div>
            </div>
            <span className="practice-marker">:::</span>
        </div>

        <div className="bg-surface-container p-5 rounded-2xl mt-4">
            <h4 className="font-bold text-sm text-on-surface flex items-center gap-2 mb-3">
                <Smartphone className="w-5 h-5 text-primary" />
                Gerenciadores de senhas (o cofre digital)
            </h4>
            <p className="text-[11px]">Uma das melhores decisões que você pode tomar hoje é instalar um gerenciador de senhas confiável. Eles armazenam e geram senhas fortes automaticamente, poupando você da tarefa de memorizar dezenas de códigos complexos.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-4 text-[11px]">
                <div className="bg-white p-2 rounded border border-outline-variant flex items-center justify-between"><span>Google Password Manager</span> <span className="bg-green-100 text-green-800 px-2 py-0.5 rounded font-bold">Gratuito</span></div>
                <div className="bg-white p-2 rounded border border-outline-variant flex items-center justify-between"><span>Chaves do iCloud (Apple)</span> <span className="bg-green-100 text-green-800 px-2 py-0.5 rounded font-bold">Gratuito</span></div>
                <div className="bg-white p-2 rounded border border-outline-variant flex items-center justify-between"><span>Bitwarden</span> <span className="bg-green-100 text-green-800 px-2 py-0.5 rounded font-bold">Gratuito</span></div>
                <div className="bg-white p-2 rounded border border-outline-variant flex items-center justify-between"><span>NordPass</span> <span className="bg-green-100 text-green-800 px-2 py-0.5 rounded font-bold">Versão Gratuita</span></div>
                <div className="bg-white p-2 rounded border border-outline-variant flex items-center justify-between opacity-70"><span>1Password</span> <span className="bg-gray-100 text-gray-800 px-2 py-0.5 rounded font-bold">Pago</span></div>
            </div>
            <div className="mt-4 flex gap-2 items-start bg-tertiary/10 p-3 rounded-lg border border-tertiary/20">
                <BrainIcon className="w-4 h-4 text-tertiary flex-shrink-0 mt-0.5" />
                <p className="text-[11px] text-tertiary-on-container"><strong className="text-tertiary">Em linguagem simples:</strong> Um gerenciador de senhas é como um cofre no seu celular. Você só precisa lembrar de UMA senha mestra, e ele guarda todas as outras para você, de forma criptografada e segura.</p>
            </div>
        </div>
    </div>
  </div>
);

// Add BrainIcon if needed or replace with something else. Assuming BrainIcon is missing from lucide-react imports? Let's use Cpu for now.
export const BrainIcon = Cpu;

export const ChapterTwoPrivacy: React.FC = () => (
  <div className="flex flex-col gap-6 text-xs mt-8">
    <div className="flex flex-col gap-2">
        <h3 className="font-display font-black text-xl text-primary leading-tight">📖 CAPÍTULO 2 <br/> ERROS COMUNS QUE COLOCAM VOCÊ EM RISCO</h3>
        <div className="w-12 h-1 bg-primary rounded-full"></div>
    </div>
    
    <div className="space-y-4 text-on-surface-variant leading-relaxed">
        <h4 className="font-bold text-sm text-on-surface mb-3">❌ Os 10 erros que quase todo mundo comete:</h4>
        
        <div className="grid grid-cols-1 gap-3">
            <div className="bg-surface-container-low border border-outline-variant rounded-xl p-3">
                <div className="flex gap-2 items-center mb-1"><span className="text-error font-bold text-sm">1. 🔁 Usar a mesma senha em vários sites</span></div>
                <p className="text-[11px]"><strong className="text-error">Perigo:</strong> Esse comportamento facilita ataques automatizados (credential stuffing). Um único vazamento compromete várias contas.</p>
                <p className="text-[11px] text-primary mt-1"><strong>O que fazer:</strong> Use senhas únicas por serviço.</p>
            </div>
            <div className="bg-surface-container-low border border-outline-variant rounded-xl p-3">
                <div className="flex gap-2 items-center mb-1"><span className="text-error font-bold text-sm">2. 📅 Usar data de nascimento</span></div>
                <p className="text-[11px]"><strong className="text-error">Perigo:</strong> É a primeira coisa que um criminoso testa.</p>
                <p className="text-[11px] text-primary mt-1"><strong>O que fazer:</strong> Use frases-senha.</p>
            </div>
            <div className="bg-surface-container-low border border-outline-variant rounded-xl p-3">
                <div className="flex gap-2 items-center mb-1"><span className="text-error font-bold text-sm">3. 🐶 Usar nome do pet/filho</span></div>
                <p className="text-[11px]"><strong className="text-error">Perigo:</strong> Informações facilmente públicas nas suas redes sociais.</p>
                <p className="text-[11px] text-primary mt-1"><strong>O que fazer:</strong> Evite usar dados pessoais.</p>
            </div>
            <div className="bg-surface-container-low border border-outline-variant rounded-xl p-3">
                <div className="flex gap-2 items-center mb-1"><span className="text-error font-bold text-sm">4. 📝 Anotar senha em papel na carteira</span></div>
                <p className="text-[11px]"><strong className="text-error">Perigo:</strong> Se roubarem a carteira, roubam suas contas.</p>
                <p className="text-[11px] text-primary mt-1"><strong>O que fazer:</strong> Use gerenciador de senhas.</p>
            </div>
            <div className="bg-surface-container-low border border-outline-variant rounded-xl p-3">
                <div className="flex gap-2 items-center mb-1"><span className="text-error font-bold text-sm">5. 📱 Guardar senhas no bloco de notas</span></div>
                <p className="text-[11px]"><strong className="text-error">Perigo:</strong> Se roubarem o celular desbloqueado, terão acesso a tudo.</p>
                <p className="text-[11px] text-primary mt-1"><strong>O que fazer:</strong> Use gerenciador criptografado.</p>
            </div>
            <div className="bg-surface-container-low border border-outline-variant rounded-xl p-3">
                <div className="flex gap-2 items-center mb-1"><span className="text-error font-bold text-sm">6. 📸 Tirar foto da senha</span></div>
                <p className="text-[11px]"><strong className="text-error">Perigo:</strong> A foto pode ser acessada por qualquer app com permissão de galeria.</p>
                <p className="text-[11px] text-primary mt-1"><strong>O que fazer:</strong> Delete fotos de senhas.</p>
            </div>
            <div className="bg-surface-container-low border border-outline-variant rounded-xl p-3">
                <div className="flex gap-2 items-center mb-1"><span className="text-error font-bold text-sm">7. 💬 Mandar senha pelo WhatsApp</span></div>
                <p className="text-[11px]"><strong className="text-error">Perigo:</strong> Pode ser lido em caso de clonagem da conta.</p>
                <p className="text-[11px] text-primary mt-1"><strong>O que fazer:</strong> Nunca envie senhas por mensagem.</p>
            </div>
            <div className="bg-surface-container-low border border-outline-variant rounded-xl p-3">
                <div className="flex gap-2 items-center mb-1"><span className="text-error font-bold text-sm">8. 🔓 Nunca trocar a senha</span></div>
                <p className="text-[11px]"><strong className="text-error">Perigo:</strong> Se já vazou no passado, o criminoso tem acesso permanente.</p>
                <p className="text-[11px] text-primary mt-1"><strong>O que fazer:</strong> Troque a cada 6 meses.</p>
            </div>
            <div className="bg-surface-container-low border border-outline-variant rounded-xl p-3">
                <div className="flex gap-2 items-center mb-1"><span className="text-error font-bold text-sm">9. 🌐 Usar Wi-Fi público sem proteção</span></div>
                <p className="text-[11px]"><strong className="text-error">Perigo:</strong> Hackers interceptam dados em redes abertas (shoppings, aeroportos).</p>
                <p className="text-[11px] text-primary mt-1"><strong>O que fazer:</strong> Use apenas para navegação, nunca para banco.</p>
            </div>
            <div className="bg-surface-container-low border border-outline-variant rounded-xl p-3">
                <div className="flex gap-2 items-center mb-1"><span className="text-error font-bold text-sm">10. ⏭️ Ignorar a verificação em 2 etapas</span></div>
                <p className="text-[11px]"><strong className="text-error">Perigo:</strong> Sua senha sozinha não é suficiente para proteção total.</p>
                <p className="text-[11px] text-primary mt-1"><strong>O que fazer:</strong> Ative AGORA.</p>
            </div>
        </div>

        <div className="bg-tertiary/10 border border-tertiary/20 p-5 rounded-2xl mt-6">
            <h4 className="font-bold text-sm text-tertiary mb-2 flex items-center gap-2"><RefreshCw className="w-5 h-5" /> Como saber se sua senha já vazou:</h4>
            <p className="text-[11px] mb-3">Existe um site gratuito e confiável onde você pode verificar se seu e-mail ou senha já apareceu em algum vazamento:</p>
            <div className="bg-white p-3 rounded-lg border border-outline-variant flex items-center gap-2 font-mono text-xs text-blue-600 font-bold mb-3">
                🌐 haveibeenpwned.com
            </div>
            <h5 className="font-bold text-[11px] text-on-surface mt-2">Passo a passo:</h5>
            <ol className="list-decimal pl-5 text-[11px] space-y-1">
                <li>Acesse o site</li>
                <li>Digite seu e-mail</li>
                <li>Clique em pesquisar (pwned?)</li>
                <li>Se aparecer em <strong className="text-error">VERMELHO</strong>, sua senha já vazou — troque IMEDIATAMENTE</li>
                <li>Se aparecer em <strong className="text-green-600">VERDE</strong>, tudo limpo por enquanto.</li>
            </ol>
            <p className="text-[10px] italic mt-3 bg-white/50 p-2 rounded text-on-surface-variant flex gap-1 items-start">
               <AlertTriangle className="w-3 h-3 flex-shrink-0 mt-0.5" />
               O site apenas verifica se o e-mail apareceu em vazamentos públicos. Ele NÃO pede sua senha para verificar.
            </p>
        </div>
    </div>
  </div>
);

export const ChapterThreePrivacy: React.FC = () => (
    <div className="flex flex-col gap-6 text-xs mt-8">
      <div className="flex flex-col gap-2">
          <h3 className="font-display font-black text-xl text-primary leading-tight">📖 CAPÍTULO 3 <br/> AUTENTICAÇÃO EM DUAS ETAPAS (2FA)</h3>
          <div className="w-12 h-1 bg-primary rounded-full"></div>
      </div>
      
      <div className="space-y-4 text-on-surface-variant leading-relaxed">
          <div>
              <h4 className="font-bold text-sm text-on-surface">O que é?</h4>
              <p>A autenticação de dois fatores (2FA) é uma forma simples e eficaz de se proteger, adicionando uma etapa de verificação adicional sempre que inicia sessão.</p>
              <p className="mt-2 text-[11px] italic text-on-surface">Em linguagem simples: Imagine que sua conta é uma porta:</p>
              <ul className="list-disc pl-5 mt-1 space-y-1 text-[11px]">
                  <li><strong className="text-error">Sem 2FA:</strong> Quem tem a chave (senha) entra.</li>
                  <li><strong className="text-green-600">Com 2FA:</strong> Quem tem a chave (senha) ainda precisa de um código secreto que só você recebe no celular. Mesmo que roubem sua chave, não conseguem entrar.</li>
              </ul>
          </div>
          
          <div className="bg-[#EFF6FF] border border-blue-200 p-4 rounded-xl mt-4 text-[11px]">
             <h5 className="font-bold text-blue-800 mb-3 text-sm">📊 A diferença que o 2FA faz:</h5>
             <table className="w-full text-left border-collapse">
                 <thead className="bg-[#DBEAFE] text-blue-900 font-bold">
                     <tr>
                         <th className="p-2 border-b border-blue-200 rounded-tl-lg">Problema</th>
                         <th className="p-2 border-b border-blue-200">Sem 2FA ❌</th>
                         <th className="p-2 border-b border-blue-200 rounded-tr-lg">Com 2FA ✅</th>
                     </tr>
                 </thead>
                 <tbody className="text-on-surface">
                     <tr className="border-b border-blue-100">
                         <td className="p-2 border-r border-blue-100">Hacker descobre sua senha</td>
                         <td className="p-2 border-r border-blue-100 text-error">Entra na conta imediatamente</td>
                         <td className="p-2 text-green-600 font-bold">Não entra (precisa do código)</td>
                     </tr>
                     <tr className="border-b border-blue-100">
                         <td className="p-2 border-r border-blue-100">E-mail vaza na internet</td>
                         <td className="p-2 border-r border-blue-100 text-error">Todas as contas vulneráveis</td>
                         <td className="p-2 text-green-600 font-bold">Contas protegidas</td>
                     </tr>
                     <tr>
                         <td className="p-2 border-r border-blue-100">Golpista clona WhatsApp</td>
                         <td className="p-2 border-r border-blue-100 text-error">Assume total controle</td>
                         <td className="p-2 text-green-600 font-bold">Não registra sem o PIN</td>
                     </tr>
                 </tbody>
             </table>
          </div>
          
          <div className="mt-4">
              <h4 className="font-bold text-sm text-on-surface mb-2">Tipos de 2FA (do menos ao mais seguro):</h4>
              <div className="grid grid-cols-1 gap-2 text-[11px]">
                  <div className="bg-surface-container-low p-2 rounded border border-outline-variant flex items-center justify-between">
                      <div><strong className="text-secondary">📱 SMS:</strong> Código enviado por texto</div>
                      <div className="text-amber-500 font-bold">Básica ⭐⭐</div>
                  </div>
                  <div className="bg-surface-container-low p-2 rounded border border-outline-variant flex items-center justify-between">
                      <div><strong className="text-secondary">📧 E-mail:</strong> Código enviado no e-mail</div>
                      <div className="text-amber-500 font-bold">Básica ⭐⭐</div>
                  </div>
                  <div className="bg-surface-container-low p-2 rounded border border-outline-variant flex items-center justify-between border-green-200 bg-green-50">
                      <div><strong className="text-green-700">📲 App autenticador:</strong> Código em app (muda a cada 30s)</div>
                      <div className="text-green-700 font-bold">Muito Boa ⭐⭐⭐⭐</div>
                  </div>
              </div>
              <p className="text-[10px] mt-2 italic text-on-surface-variant flex gap-1">
                 <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5 text-primary" />
                 Especialistas recomendam usar aplicativos autenticadores em vez de SMS, pois SMS pode ser interceptado durante ataques de clonagem do chip (SIM swap).
              </p>
          </div>

          <div className="p-4 bg-tertiary/10 border border-tertiary/20 rounded-xl mt-4">
              <span className="practice-marker">:::pratica</span>
              <h4 className="font-bold text-sm text-tertiary mb-3 flex items-center gap-2">✅ Como ativar 2FA nos serviços:</h4>
              <div className="space-y-4 text-[11px]">
                  <div>
                      <h5 className="font-bold text-on-surface">1️⃣ WhatsApp:</h5>
                      <p>Configurações → Conta → "Confirmação em duas etapas" → Ative e crie um PIN.</p>
                  </div>
                  <div>
                      <h5 className="font-bold text-on-surface">2️⃣ Google / Gmail:</h5>
                      <p>myaccount.google.com → Segurança → "Verificação em duas etapas" → Ative e use um app autenticador.</p>
                  </div>
                  <div>
                      <h5 className="font-bold text-on-surface">3️⃣ Instagram:</h5>
                      <p>Configurações → Segurança → "Autenticação de dois fatores" → Ative e use um app autenticador.</p>
                  </div>
                  <div>
                      <h5 className="font-bold text-on-surface">4️⃣ Bancos digitais:</h5>
                      <p>Configurações → Segurança → Ative biometria e notificações de transações.</p>
                  </div>
              </div>
              <span className="practice-marker">:::</span>
          </div>
          
      </div>
    </div>
);

export const ChapterFourPrivacy: React.FC = () => (
    <div className="flex flex-col gap-6 text-xs mt-8">
      <div className="flex flex-col gap-2">
          <h3 className="font-display font-black text-xl text-primary leading-tight">📖 CAPÍTULO 4 <br/> COMO PROTEGER SEU WHATSAPP</h3>
          <div className="w-12 h-1 bg-primary rounded-full"></div>
      </div>
      
      <div className="space-y-4 text-on-surface-variant leading-relaxed">
         <h4 className="font-bold text-sm text-on-surface">Por que proteger o WhatsApp é tão importante?</h4>
         <p>O WhatsApp é o app mais usado no Brasil — e também o mais visado por golpistas. Se alguém assumir o controle do seu WhatsApp, pode: pedir dinheiro para seus contatos fingindo ser você, acessar conversas privadas, suas fotos e documentos, e aplicar golpes em nome da sua identidade.</p>

         <div className="bg-surface-container-low border border-outline-variant rounded-xl p-4 mt-4">
             <h4 className="font-bold text-sm text-on-surface mb-3 flex items-center gap-2">✅ Checklist de proteção do WhatsApp:</h4>
             <table className="w-full text-left text-[11px] border-collapse">
                 <thead>
                     <tr className="border-b border-outline-variant/30 text-on-surface">
                         <th className="p-2 w-8">#</th>
                         <th className="p-2">Ação</th>
                     </tr>
                 </thead>
                 <tbody className="font-medium">
                     <tr className="border-b border-outline-variant/30"><td className="p-2 text-primary font-bold">1</td><td className="p-2">Ativar verificação em duas etapas (PIN de 6 dígitos)</td></tr>
                     <tr className="border-b border-outline-variant/30"><td className="p-2 text-primary font-bold">2</td><td className="p-2">Cadastrar e-mail de recuperação</td></tr>
                     <tr className="border-b border-outline-variant/30"><td className="p-2 text-primary font-bold">3</td><td className="p-2">Foto do perfil visível apenas para "Meus contatos"</td></tr>
                     <tr className="border-b border-outline-variant/30"><td className="p-2 text-primary font-bold">4</td><td className="p-2">"Visto por último" visível apenas para "Meus contatos"</td></tr>
                     <tr className="border-b border-outline-variant/30"><td className="p-2 text-primary font-bold">5</td><td className="p-2">"Recado" (status) visível apenas para "Meus contatos"</td></tr>
                     <tr className="border-b border-outline-variant/30"><td className="p-2 text-primary font-bold">6</td><td className="p-2">Grupos: "Apenas meus contatos" podem adicionar</td></tr>
                     <tr className="border-b border-outline-variant/30"><td className="p-2 text-primary font-bold">7</td><td className="p-2">Bloqueio por biometria no WhatsApp</td></tr>
                     <tr className="border-b border-outline-variant/30"><td className="p-2 text-primary font-bold">8</td><td className="p-2">Verificar dispositivos conectados (desconectar desconhecidos)</td></tr>
                     <tr className="border-b border-outline-variant/30"><td className="p-2 text-primary font-bold">9</td><td className="p-2">Desativar download automático de mídia</td></tr>
                     <tr><td className="p-2 text-primary font-bold">10</td><td className="p-2">Ativar backup criptografado de ponta a ponta</td></tr>
                 </tbody>
             </table>
         </div>

         <div className="bg-primary-container/10 border border-primary/20 p-5 rounded-2xl mt-4 space-y-4">
             <h4 className="font-bold text-sm text-primary mb-2 flex items-center gap-2">📲 Passo a passo para cada configuração:</h4>
             
             <div className="space-y-3 text-[11px]">
                 <div>
                     <span className="font-bold text-on-surface">Verificação em duas etapas:</span>
                     <p className="mt-1 bg-white p-2 border border-outline-variant rounded">Configurações → Conta → Confirmação em duas etapas → Ativar → Criar PIN → Cadastrar e-mail</p>
                 </div>
                 <div>
                     <span className="font-bold text-on-surface">Privacidade da foto de perfil:</span>
                     <p className="mt-1 bg-white p-2 border border-outline-variant rounded">Configurações → Privacidade → Foto do perfil → Meus contatos</p>
                 </div>
                 <div>
                     <span className="font-bold text-on-surface">Bloqueio por biometria:</span>
                     <p className="mt-1 bg-white p-2 border border-outline-variant rounded">Configurações → Privacidade → Bloqueio do app → Ativar → Escolher biometria</p>
                 </div>
                 <div>
                     <span className="font-bold text-on-surface">Verificar dispositivos conectados:</span>
                     <p className="mt-1 bg-white p-2 border border-outline-variant rounded">Configurações → Dispositivos conectados → Verificar e desconectar sessões desconhecidas</p>
                 </div>
                 <div>
                     <span className="font-bold text-on-surface">Backup criptografado:</span>
                     <p className="mt-1 bg-white p-2 border border-outline-variant rounded">Configurações → Conversas → Backup de conversas → Backup criptografado de ponta a ponta → Ativar</p>
                 </div>
             </div>
         </div>
      </div>
    </div>
);

export const ChapterFivePrivacy: React.FC = () => (
    <div className="flex flex-col gap-6 text-xs mt-8">
      <div className="flex flex-col gap-2">
          <h3 className="font-display font-black text-xl text-primary leading-tight">📖 CAPÍTULO 5 <br/> COMO BLOQUEAR APLICATIVOS</h3>
          <div className="w-12 h-1 bg-primary rounded-full"></div>
      </div>
      
      <div className="space-y-4 text-on-surface-variant leading-relaxed">
         <h4 className="font-bold text-sm text-on-surface">Por que bloquear apps individualmente?</h4>
         <p>Se alguém pegar seu celular desbloqueado (empréstimo, roubo ou distração), pode acessar seus apps de banco, e-mail, fotos e WhatsApp. Bloquear apps individualmente cria uma segunda barreira de proteção.</p>

         <div className="bg-green-50 border border-green-200 p-4 rounded-xl mt-4">
             <h4 className="font-bold text-sm text-green-800 mb-3">📲 No Android:</h4>
             <div className="space-y-3 text-[11px] text-green-900">
                 <div>
                     <strong className="block mb-1">Opção 1: Recurso nativo (Samsung, Xiaomi, Motorola)</strong>
                     <ul className="list-disc pl-5 mt-1 space-y-1">
                         <li><strong>Samsung:</strong> Configurações → Biometria e Segurança → Pasta Segura (cria espaço protegido por senha/biometria)</li>
                         <li><strong>Xiaomi:</strong> Configurações → Aplicativos → Bloqueio de Apps → Escolher quais apps proteger</li>
                         <li><strong>Motorola:</strong> Configurações → Segurança → Bloqueio de App</li>
                     </ul>
                 </div>
                 <div className="pt-2 border-t border-green-200">
                     <strong className="block mb-1">Opção 2: Google (Android nativo)</strong>
                     <p>Em alguns dispositivos: Configurações → Segurança → Fixação de tela</p>
                 </div>
             </div>
         </div>

         <div className="bg-gray-100 border border-gray-300 p-4 rounded-xl mt-4">
             <h4 className="font-bold text-sm text-gray-900 mb-3">📲 No iPhone:</h4>
             <div className="space-y-3 text-[11px] text-gray-800">
                 <p className="italic mb-2">O iPhone (iOS 18+) tem funcionalidades para ocultar e trancar apps com Face ID.</p>
                 <div>
                     <strong className="block mb-1">Como trancar apps com Face ID:</strong>
                     <ul className="list-decimal pl-5 mt-1 space-y-1">
                         <li>Toque e segure no ícone do app na tela inicial</li>
                         <li>Selecione "Exigir Face ID"</li>
                         <li>Confirme com o Face ID</li>
                     </ul>
                 </div>
                 <div className="pt-2 border-t border-gray-300">
                     <strong className="block mb-1">Como ocultar apps completamente:</strong>
                     <ul className="list-decimal pl-5 mt-1 space-y-1">
                         <li>Toque e segure no ícone do app</li>
                         <li>Selecione "Ocultar e exigir Face ID"</li>
                         <li>O app some da tela e vai para a pasta "Ocultos" na Biblioteca de Apps</li>
                     </ul>
                 </div>
             </div>
         </div>

         <div className="bg-surface-container-low border border-outline-variant p-4 rounded-xl mt-4">
             <h4 className="font-bold text-sm text-on-surface mb-3 flex items-center gap-2">✅ Apps que DEVEM ter bloqueio individual:</h4>
             <table className="w-full text-left text-[11px] border-collapse">
                 <thead>
                     <tr className="border-b border-outline-variant/30 text-on-surface">
                         <th className="p-2">Prioridade</th>
                         <th className="p-2">App</th>
                         <th className="p-2">Por quê</th>
                     </tr>
                 </thead>
                 <tbody className="font-medium">
                     <tr className="border-b border-outline-variant/30">
                         <td className="p-2 text-error font-bold flex items-center gap-1"><AlertTriangle className="w-3 h-3"/> Alta</td>
                         <td className="p-2">Apps de banco</td>
                         <td className="p-2">Acesso ao seu dinheiro</td>
                     </tr>
                     <tr className="border-b border-outline-variant/30">
                         <td className="p-2 text-error font-bold flex items-center gap-1"><AlertTriangle className="w-3 h-3"/> Alta</td>
                         <td className="p-2">WhatsApp</td>
                         <td className="p-2">Golpes com sua identidade</td>
                     </tr>
                     <tr className="border-b border-outline-variant/30">
                         <td className="p-2 text-error font-bold flex items-center gap-1"><AlertTriangle className="w-3 h-3"/> Alta</td>
                         <td className="p-2">E-mail (Gmail)</td>
                         <td className="p-2">Porta de recuperar contas</td>
                     </tr>
                     <tr className="border-b border-outline-variant/30">
                         <td className="p-2 text-amber-500 font-bold">Média</td>
                         <td className="p-2">Redes Sociais</td>
                         <td className="p-2">Exposição de dados</td>
                     </tr>
                     <tr className="border-b border-outline-variant/30">
                         <td className="p-2 text-amber-500 font-bold">Média</td>
                         <td className="p-2">Galeria de fotos</td>
                         <td className="p-2">Fotos e documentos</td>
                     </tr>
                     <tr className="border-b border-outline-variant/30">
                         <td className="p-2 text-amber-500 font-bold">Média</td>
                         <td className="p-2">Notas</td>
                         <td className="p-2">Pode ter senhas</td>
                     </tr>
                     <tr>
                         <td className="p-2 text-green-600 font-bold">Básica</td>
                         <td className="p-2">Configurações</td>
                         <td className="p-2">Impede de desativar proteções</td>
                     </tr>
                 </tbody>
             </table>
         </div>
      </div>
    </div>
);

export const ChapterSixPrivacy: React.FC = () => (
    <div className="flex flex-col gap-6 text-xs mt-8">
      <div className="flex flex-col gap-2">
          <h3 className="font-display font-black text-xl text-primary leading-tight">📖 CAPÍTULO 6 <br/> COMO PROTEGER SUAS FOTOS</h3>
          <div className="w-12 h-1 bg-primary rounded-full"></div>
      </div>
      
      <div className="space-y-4 text-on-surface-variant leading-relaxed">
         <h4 className="font-bold text-sm text-on-surface">Por que suas fotos são valiosas para golpistas?</h4>
         <p>Suas fotos podem conter: documentos (RG, CPF, CNH, cartão de crédito), fotos íntimas que podem ser usadas para extorsão, comprovantes de residência, prints com informações sensíveis, e QR Codes que dão acesso a contas.</p>

         <div className="grid grid-cols-1 gap-2 mt-4 text-[11px]">
             <div className="bg-surface-container-low p-3 rounded-xl border border-outline-variant flex items-start gap-2">
                 <span className="text-error font-bold mt-0.5">🚫</span>
                 <div>
                     <strong className="text-on-surface">Não fotografe documentos</strong>
                     <p>Se precisar, guarde em pasta protegida e delete da galeria principal.</p>
                 </div>
             </div>
             <div className="bg-surface-container-low p-3 rounded-xl border border-outline-variant flex items-start gap-2">
                 <span className="text-error font-bold mt-0.5">🚫</span>
                 <div>
                     <strong className="text-on-surface">Não tire foto de senhas ou cartões</strong>
                     <p>Use um gerenciador de senhas em vez de tirar fotos.</p>
                 </div>
             </div>
             <div className="bg-surface-container-low p-3 rounded-xl border border-outline-variant flex items-start gap-2">
                 <span className="text-primary font-bold mt-0.5">🔒</span>
                 <div>
                     <strong className="text-on-surface">Proteja a galeria com biometria</strong>
                     <p>Android: Pasta Segura / iPhone: Ocultar fotos com Face ID.</p>
                 </div>
             </div>
             <div className="bg-surface-container-low p-3 rounded-xl border border-outline-variant flex items-start gap-2">
                 <span className="text-blue-500 font-bold mt-0.5">☁️</span>
                 <div>
                     <strong className="text-on-surface">Ative backup na nuvem</strong>
                     <p>Google Fotos (Android) ou iCloud (iPhone).</p>
                 </div>
             </div>
             <div className="bg-surface-container-low p-3 rounded-xl border border-outline-variant flex items-start gap-2">
                 <span className="text-amber-600 font-bold mt-0.5">🗑️</span>
                 <div>
                     <strong className="text-on-surface">Limpe a lixeira regularmente</strong>
                     <p>Fotos deletadas ficam na lixeira por 30 dias se não esvaziá-la.</p>
                 </div>
             </div>
         </div>

         <div className="bg-[#EFF6FF] border border-blue-200 p-5 rounded-2xl mt-4">
             <h4 className="font-bold text-sm text-blue-800 mb-4 flex items-center gap-2">📲 Como proteger no celular:</h4>
             
             <div className="space-y-4">
                 <div>
                     <h5 className="font-bold text-on-surface text-xs">No Android (Samsung e Google)</h5>
                     <div className="mt-2 text-[11px] space-y-2">
                         <p><strong>Pasta Segura (Samsung):</strong> Configurações → Biometria e Segurança → Pasta Segura. Mova as fotos pra lá.</p>
                         <p><strong>Pasta Trancada (Google Fotos):</strong> Abra o Fotos → Biblioteca → Utilitários → Pasta Trancada.</p>
                     </div>
                 </div>
                 <div className="pt-3 border-t border-blue-200">
                     <h5 className="font-bold text-on-surface text-xs">No iPhone (iOS 16+)</h5>
                     <div className="mt-2 text-[11px]">
                         <p>Abra a foto → Toque nos 3 pontinhos (⋯) → Ocultar. Vá em <strong>Ajustes → Fotos</strong> e ative "Usar Face ID" para o Álbum Oculto.</p>
                     </div>
                 </div>
             </div>
         </div>
         
      </div>
    </div>
);

export const ChapterSevenPrivacy: React.FC = () => (
    <div className="flex flex-col gap-6 text-xs mt-8">
      <div className="flex flex-col gap-2">
          <h3 className="font-display font-black text-xl text-primary leading-tight">📖 CAPÍTULO 7 <br/> COMO EVITAR ROUBO DE CONTA</h3>
          <div className="w-12 h-1 bg-primary rounded-full"></div>
      </div>
      
      <div className="space-y-4 text-on-surface-variant leading-relaxed">
         <h4 className="font-bold text-sm text-on-surface mb-2">As 5 formas mais comuns de roubo de conta:</h4>
         
         <div className="grid grid-cols-1 gap-2 text-[11px]">
             <div className="bg-surface-container-low p-3 rounded-xl border border-outline-variant">
                 <div className="flex justify-between items-center mb-1">
                     <span className="font-bold text-error">🎣 Phishing</span>
                 </div>
                 <p className="mb-1"><strong>Como funciona:</strong> Links falsos que pedem login e senha.</p>
                 <p className="text-primary font-bold">Como proteger: Nunca clique em links. Digite o site oficial.</p>
             </div>
             
             <div className="bg-surface-container-low p-3 rounded-xl border border-outline-variant">
                 <div className="flex justify-between items-center mb-1">
                     <span className="font-bold text-amber-600">🔑 Senha vazada</span>
                 </div>
                 <p className="mb-1"><strong>Como funciona:</strong> Sua senha apareceu em vazamentos na internet.</p>
                 <p className="text-primary font-bold">Como proteger: Use senhas únicas + gerenciador.</p>
             </div>
             
             <div className="bg-surface-container-low p-3 rounded-xl border border-outline-variant">
                 <div className="flex justify-between items-center mb-1">
                     <span className="font-bold text-blue-600">📱 SIM Swap</span>
                 </div>
                 <p className="mb-1"><strong>Como funciona:</strong> Criminoso clona seu chip (número de telefone).</p>
                 <p className="text-primary font-bold">Como proteger: Ative PIN do chip + use app autenticador.</p>
             </div>
             
             <div className="bg-surface-container-low p-3 rounded-xl border border-outline-variant">
                 <div className="flex justify-between items-center mb-1">
                     <span className="font-bold text-secondary">🧠 Engenharia social</span>
                 </div>
                 <p className="mb-1"><strong>Como funciona:</strong> Golpista liga/manda mensagem e convence você a passar dados.</p>
                 <p className="text-primary font-bold">Como proteger: Desconfie de ligações pedindo códigos.</p>
             </div>
             
             <div className="bg-surface-container-low p-3 rounded-xl border border-outline-variant">
                 <div className="flex justify-between items-center mb-1">
                     <span className="font-bold text-error">🦠 Malware</span>
                 </div>
                 <p className="mb-1"><strong>Como funciona:</strong> Vírus no celular captura tudo que você digita.</p>
                 <p className="text-primary font-bold">Como proteger: Não instale apps fora da loja oficial.</p>
             </div>
         </div>

         <div className="bg-[#EFF6FF] border border-blue-200 p-4 rounded-xl mt-4">
             <h4 className="font-bold text-sm text-blue-800 mb-3 flex items-center gap-2">✅ Kit anti-roubo de conta:</h4>
             <table className="w-full text-left text-[11px] border-collapse">
                 <thead>
                     <tr className="border-b border-blue-200 text-blue-900">
                         <th className="p-2 w-8">#</th>
                         <th className="p-2">Proteção Essencial</th>
                     </tr>
                 </thead>
                 <tbody className="font-medium">
                     <tr className="border-b border-blue-100"><td className="p-2 text-primary font-bold">1</td><td className="p-2">Senha forte e única para cada conta</td></tr>
                     <tr className="border-b border-blue-100"><td className="p-2 text-primary font-bold">2</td><td className="p-2">2FA ativado em todas as contas importantes</td></tr>
                     <tr className="border-b border-blue-100"><td className="p-2 text-primary font-bold">3</td><td className="p-2">App autenticador (em vez de SMS)</td></tr>
                     <tr className="border-b border-blue-100"><td className="p-2 text-primary font-bold">4</td><td className="p-2">E-mail de recuperação atualizado</td></tr>
                     <tr className="border-b border-blue-100"><td className="p-2 text-primary font-bold">5</td><td className="p-2">Número de telefone de recuperação atualizado</td></tr>
                     <tr className="border-b border-blue-100"><td className="p-2 text-primary font-bold">6</td><td className="p-2">PIN do chip ativado</td></tr>
                     <tr><td className="p-2 text-primary font-bold">7</td><td className="p-2">Verificar se e-mail vazou (haveibeenpwned.com)</td></tr>
                 </tbody>
             </table>
         </div>

         <div className="bg-error-container/10 border border-error/20 p-5 rounded-2xl mt-4 space-y-4">
             <h4 className="font-bold text-sm text-error mb-2 flex items-center gap-2">🚨 O que fazer se sua conta for roubada:</h4>
             
             <div className="space-y-3 text-[11px]">
                 <div>
                     <span className="font-bold text-on-surface">Gmail/Google:</span>
                     <ul className="list-decimal pl-5 mt-1 space-y-1">
                         <li>Acesse accounts.google.com/signin/recovery</li>
                         <li>Siga os passos de recuperação com telefone ou e-mail alternativo</li>
                         <li>Após recuperar, troque a senha e ative 2FA</li>
                     </ul>
                 </div>
                 <div>
                     <span className="font-bold text-on-surface">Instagram:</span>
                     <ul className="list-decimal pl-5 mt-1 space-y-1">
                         <li>Na tela de login → "Obter ajuda para entrar"</li>
                         <li>Use o e-mail ou telefone vinculado</li>
                         <li>Se não funcionar: Mais opções → "Preciso de mais ajuda" → Siga as instruções</li>
                     </ul>
                 </div>
                 <div>
                     <span className="font-bold text-on-surface">WhatsApp:</span>
                     <ul className="list-decimal pl-5 mt-1 space-y-1">
                         <li>Reinstale o app e verifique com SMS</li>
                         <li>Digite o PIN de duas etapas</li>
                         <li>Se não conseguir: envie e-mail para <strong className="text-primary">support@whatsapp.com</strong></li>
                     </ul>
                 </div>
                 <div>
                     <span className="font-bold text-on-surface">Facebook:</span>
                     <ul className="list-decimal pl-5 mt-1 space-y-1">
                         <li>Acesse facebook.com/hacked</li>
                         <li>Siga os passos de identificação</li>
                         <li>Troque a senha e revise dispositivos logados</li>
                     </ul>
                 </div>
             </div>
         </div>

      </div>
    </div>
);

export const ChapterEightPrivacy: React.FC = () => (
    <div className="flex flex-col gap-6 text-xs mt-8">
      <div className="flex flex-col gap-2">
          <h3 className="font-display font-black text-xl text-primary leading-tight">📖 CAPÍTULO 8 <br/> CONFIGURAÇÕES IMPORTANTES: ANDROID</h3>
          <div className="w-12 h-1 bg-primary rounded-full"></div>
      </div>
      
      <div className="space-y-4 text-on-surface-variant leading-relaxed">
         <div className="bg-primary-container/10 border border-primary/20 p-4 rounded-xl flex items-start gap-3">
             <Smartphone className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
             <div>
                 <p className="text-[11px] mb-2">A partir de dezembro de 2025, a ferramenta "Proteção contra roubo" passa a ser um recurso padrão nos novos Androids.</p>
                 <p className="text-[11px]">Para celular com Android 10+, ative manualmente. Inclui: Bloqueio de Detecção de Roubo (IA analisa movimentos), Bloqueio Remoto e Bloqueio Off-line.</p>
             </div>
         </div>

         <div className="bg-surface-container-low border border-outline-variant p-4 rounded-xl mt-4">
             <h4 className="font-bold text-sm text-on-surface mb-3 flex items-center gap-2">🤖 Checklist de segurança do Android</h4>
             <table className="w-full text-left text-[11px] border-collapse">
                 <thead>
                     <tr className="border-b border-outline-variant/30 text-on-surface">
                         <th className="p-2 w-8">#</th>
                         <th className="p-2">Configuração</th>
                     </tr>
                 </thead>
                 <tbody className="font-medium">
                     <tr className="border-b border-outline-variant/30">
                         <td className="p-2 text-primary font-bold">1</td>
                         <td className="p-2"><strong>🔒 Bloqueio de tela:</strong> <br/><span className="text-on-surface-variant font-normal">Configurações → Tela de bloqueio → PIN/Senha + Biometria</span></td>
                     </tr>
                     <tr className="border-b border-outline-variant/30">
                         <td className="p-2 text-primary font-bold">2</td>
                         <td className="p-2"><strong>🔍 Encontre Meu Dispositivo:</strong> <br/><span className="text-on-surface-variant font-normal">Configurações → Google → Encontre Meu Dispositivo → Ativar</span></td>
                     </tr>
                     <tr className="border-b border-outline-variant/30">
                         <td className="p-2 text-primary font-bold">3</td>
                         <td className="p-2 text-error"><strong>🛡️ Proteção contra roubo:</strong> <br/><span className="text-on-surface-variant font-normal">Configurações → Google → Segurança do dispositivo</span></td>
                     </tr>
                     <tr className="border-b border-outline-variant/30">
                         <td className="p-2 text-primary font-bold">4</td>
                         <td className="p-2"><strong>🔐 2FA (Google):</strong> <br/><span className="text-on-surface-variant font-normal">Configurações → Google → Conta Google → Segurança → 2FA</span></td>
                     </tr>
                     <tr className="border-b border-outline-variant/30">
                         <td className="p-2 text-primary font-bold">5</td>
                         <td className="p-2 text-error"><strong>📌 PIN do chip (SIM):</strong> <br/><span className="text-on-surface-variant font-normal">Segurança e privacidade → Bloqueio do chip</span></td>
                     </tr>
                     <tr className="border-b border-outline-variant/30">
                         <td className="p-2 text-primary font-bold">6</td>
                         <td className="p-2"><strong>🔄 Atualização automática:</strong> <br/><span className="text-on-surface-variant font-normal">Sistema → Atualização de software → Automática</span></td>
                     </tr>
                     <tr className="border-b border-outline-variant/30">
                         <td className="p-2 text-primary font-bold">7</td>
                         <td className="p-2"><strong>🚫 Fontes desconhecidas:</strong> <br/><span className="text-on-surface-variant font-normal">Segurança → Fontes desconhecidas → Desativar</span></td>
                     </tr>
                     <tr className="border-b border-outline-variant/30">
                         <td className="p-2 text-primary font-bold">8</td>
                         <td className="p-2"><strong>🔐 Criptografia:</strong> <br/><span className="text-on-surface-variant font-normal">Segurança → "Criptografar telefone" (Geralmente ativo por padrão)</span></td>
                     </tr>
                     <tr className="border-b border-outline-variant/30">
                         <td className="p-2 text-primary font-bold">9</td>
                         <td className="p-2"><strong>☁️ Backup automático:</strong> <br/><span className="text-on-surface-variant font-normal">Configure backup na nuvem (Google Drive)</span></td>
                     </tr>
                     <tr>
                         <td className="p-2 text-primary font-bold">10</td>
                         <td className="p-2"><strong>🔢 IMEI anotado:</strong> <br/><span className="text-on-surface-variant font-normal">Digite *#06# no discador e guarde o número seguro fora do celular</span></td>
                     </tr>
                 </tbody>
             </table>
         </div>

         <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl mt-4">
             <h4 className="font-bold text-sm text-blue-900 mb-3">📲 Proteção contra roubo — Modos:</h4>
             <ul className="list-disc pl-5 mt-1 space-y-2 text-[11px] text-blue-900">
                 <li><strong>Detecção de Roubo:</strong> Usa IA para detectar se arrancaram da sua mão. Bloqueia a tela na hora.</li>
                 <li><strong>Bloqueio Remoto:</strong> Bloqueie à distância pelo site android.com/lock usando só seu telefone.</li>
                 <li><strong>Bloqueio Off-line:</strong> Se desconectada a internet ou errar a senha muitas vezes, bloqueia sozinho.</li>
             </ul>
         </div>
         
         <div className="bg-green-50 border border-green-200 p-4 rounded-xl mt-4 flex flex-col gap-2 text-green-900 text-[11px]">
             <h4 className="font-bold text-sm text-green-900 flex items-center gap-2"><Smartphone className="w-5 h-5"/> App Celular Seguro (Governo)</h4>
             <p>Notifica operadoras e bancos (Nubank, BB, Itaú etc.) simultaneamente para bloqueio imediato.</p>
             <ol className="list-decimal pl-5 mt-1 space-y-1">
                 <li>Baixe "Celular Seguro" na Play Store</li>
                 <li>Faça login via Gov.br e cadastre o celular</li>
                 <li>Cadastre pessoa de confiança para bloquear por você</li>
             </ol>
         </div>

      </div>
    </div>
);

export const ChapterNinePrivacy: React.FC = () => (
    <div className="flex flex-col gap-6 text-xs mt-8">
      <div className="flex flex-col gap-2">
          <h3 className="font-display font-black text-xl text-primary leading-tight">📖 CAPÍTULO 9 <br/> CONFIGURAÇÕES IMPORTANTES: IPHONE</h3>
          <div className="w-12 h-1 bg-primary rounded-full"></div>
      </div>
      
      <div className="space-y-4 text-on-surface-variant leading-relaxed">
         

         <div className="bg-surface-container-low border border-outline-variant p-4 rounded-xl mt-4">
             <h4 className="font-bold text-sm text-on-surface mb-3 flex items-center gap-2">🍎 Checklist de segurança do iPhone</h4>
             <table className="w-full text-left text-[11px] border-collapse">
                 <thead>
                     <tr className="border-b border-outline-variant/30 text-on-surface">
                         <th className="p-2 w-8">#</th>
                         <th className="p-2">Configuração</th>
                     </tr>
                 </thead>
                 <tbody className="font-medium">
                     <tr className="border-b border-outline-variant/30">
                         <td className="p-2 text-primary font-bold">1</td>
                         <td className="p-2"><strong>🔒 Face ID + Código forte:</strong> <br/><span className="text-on-surface-variant font-normal">Ajustes → Face ID e Código (Altere para alfanumérico)</span></td>
                     </tr>
                     <tr className="border-b border-outline-variant/30">
                         <td className="p-2 text-primary font-bold">2</td>
                         <td className="p-2 text-error"><strong>🛡️ Proteção do Dispositivo Roubado:</strong> <br/><span className="text-on-surface-variant font-normal">Ajustes → Face ID e Código → "Proteção de Dispositivo Roubado" (ativar)</span></td>
                     </tr>
                     <tr className="border-b border-outline-variant/30">
                         <td className="p-2 text-primary font-bold">3</td>
                         <td className="p-2"><strong>🔍 Buscar iPhone:</strong> <br/><span className="text-on-surface-variant font-normal">Ajustes → [seu nome] → Buscar → "Buscar iPhone"</span></td>
                     </tr>
                     <tr className="border-b border-outline-variant/30">
                         <td className="p-2 text-primary font-bold">4</td>
                         <td className="p-2"><strong>🔐 2FA (Apple ID):</strong> <br/><span className="text-on-surface-variant font-normal">Ajustes → [seu nome] → Início de sessão e segurança</span></td>
                     </tr>
                     <tr className="border-b border-outline-variant/30">
                         <td className="p-2 text-primary font-bold">5</td>
                         <td className="p-2 text-error"><strong>📌 PIN do chip (SIM):</strong> <br/><span className="text-on-surface-variant font-normal">Ajustes → Celular → PIN do SIM</span></td>
                     </tr>
                     <tr className="border-b border-outline-variant/30">
                         <td className="p-2 text-primary font-bold">6</td>
                         <td className="p-2"><strong>🔄 Atualização automática:</strong> <br/><span className="text-on-surface-variant font-normal">Ajustes → Geral → Atualização de Software</span></td>
                     </tr>
                     <tr className="border-b border-outline-variant/30">
                         <td className="p-2 text-primary font-bold">7</td>
                         <td className="p-2"><strong>👁️ Tempo de Uso (proteção extra):</strong> <br/><span className="text-on-surface-variant font-normal">Ajustes → Tempo de Uso → Definir senha separada</span></td>
                     </tr>
                     <tr className="border-b border-outline-variant/30">
                         <td className="p-2 text-primary font-bold">8</td>
                         <td className="p-2"><strong>🔒 Apps trancados:</strong> <br/><span className="text-on-surface-variant font-normal">Toque e segure no ícone → "Exigir Face ID"</span></td>
                     </tr>
                     <tr className="border-b border-outline-variant/30">
                         <td className="p-2 text-primary font-bold">9</td>
                         <td className="p-2"><strong>☁️ Backup iCloud:</strong> <br/><span className="text-on-surface-variant font-normal">Ajustes → [seu nome] → iCloud → Backup</span></td>
                     </tr>
                     <tr>
                         <td className="p-2 text-primary font-bold">10</td>
                         <td className="p-2"><strong>🔢 IMEI anotado:</strong> <br/><span className="text-on-surface-variant font-normal">Ajustes → Geral → Sobre → IMEI (guarde o número fora)</span></td>
                     </tr>
                 </tbody>
             </table>
         </div>

         <div className="bg-primary-container/10 border border-primary/20 p-4 rounded-xl mt-4">
             <h4 className="font-bold text-sm text-primary mb-2">📲 Proteção de Dispositivo Roubado:</h4>
             <p className="text-[11px]">Cria requisitos extra quando o iPhone está longe de locais conhecidos (casa/trabalho). Ações sensíveis como acessar senhas e cartões passam a exigir obrigatoriamente Face ID, sem opção de digitar senha.</p>
         </div>
         
         <div className="bg-error-container/10 border border-error/20 p-5 rounded-xl mt-4 text-[11px]">
             <h4 className="font-bold text-sm text-error flex items-center gap-2 mb-3"><AlertTriangle className="w-5 h-5"/> 🚨 Se o iPhone for roubado — Ordem de ação:</h4>
             <p className="mb-2 italic">O apagamento pode ser feito em icloud.com/find em qualquer navegador. (iOS 15+ rastreia até desligado).</p>
             <ol className="space-y-2 mt-3 list-none">
                 <li className="flex gap-2"><span className="font-bold">1️⃣</span> Acesse icloud.com/find e ative o "Modo Perdido"</li>
                 <li className="flex gap-2"><span className="font-bold">2️⃣</span> Se não houver chance, clique em "Apagar iPhone"</li>
                 <li className="flex gap-2"><span className="font-bold">3️⃣</span> Ligue para operadora e bloqueie chip e IMEI</li>
                 <li className="flex gap-2"><span className="font-bold">4️⃣</span> Use app Celular Seguro (via amigo) para bloquear contas</li>
                 <li className="flex gap-2"><span className="font-bold">5️⃣</span> Faça B.O. online</li>
                 <li className="flex gap-2"><span className="font-bold">6️⃣</span> Troque senha do e-mail principal, banco e Apple ID</li>
             </ol>
         </div>

      </div>
    </div>
);

export const MegaChecklistPrivacy: React.FC = () => {
    return (
        <div className="flex flex-col gap-6 text-xs mt-12 bg-surface-container-lowest border border-outline-variant p-6 rounded-3xl shadow-sm">
            <div className="flex flex-col gap-2 items-center text-center mb-4">
                <CheckCircle2 className="w-12 h-12 text-primary mb-2" />
                <h3 className="font-display font-black text-2xl text-primary leading-tight uppercase tracking-tight">Mega Checklist</h3>
                <p className="text-sm text-on-surface-variant font-medium">Blindagem Completa: 25 passos</p>
                <div className="w-16 h-1 mt-2 bg-gradient-to-r from-primary to-tertiary rounded-full"></div>
            </div>
            
            <div className="space-y-8">
                {/* Section 1 */}
                <div>
                   <h4 className="font-bold text-sm bg-primary/10 text-primary px-3 py-1 rounded inline-block mb-3 uppercase tracking-wider">✅ Senhas</h4>
                   <div className="space-y-4">
                       {[
                           "Trocar todas as senhas fracas (123456, datas, nomes)",
                           "Criar senhas com 12+ caracteres (letras, números, símbolos)",
                           "Usar senha diferente para cada serviço",
                           "Instalar gerenciador de senhas (Bitwarden, Google, Apple)",
                           "Verificar vazamentos em haveibeenpwned.com"
                       ].map((item, i) => (
                           <label key={i} className="flex gap-3 items-start p-3 bg-white rounded-xl border border-outline-variant/60 cursor-pointer hover:border-primary/50 transition-colors">
                               <input type="checkbox" className="mt-1 w-4 h-4 rounded text-primary focus:ring-primary border-outline" />
                               <span className="text-on-surface leading-snug">{1 + i}. {item}</span>
                           </label>
                       ))}
                   </div>
                </div>

                {/* Section 2 */}
                <div>
                   <h4 className="font-bold text-sm bg-primary/10 text-primary px-3 py-1 rounded inline-block mb-3 uppercase tracking-wider">✅ 2FA (Duas Etapas)</h4>
                   <div className="space-y-4">
                       {[
                           "Ativar 2FA no WhatsApp",
                           "Ativar 2FA no Gmail/Google",
                           "Ativar 2FA no Instagram e Redes Sociais",
                           "Ativar biometria obrigatória nos apps de banco",
                           "Instalar app autenticador (Google Authenticator ou Authy) no lugar de SMS"
                       ].map((item, i) => (
                           <label key={i} className="flex gap-3 items-start p-3 bg-white rounded-xl border border-outline-variant/60 cursor-pointer hover:border-primary/50 transition-colors">
                               <input type="checkbox" className="mt-1 w-4 h-4 rounded text-primary focus:ring-primary border-outline" />
                               <span className="text-on-surface leading-snug">{6 + i}. {item}</span>
                           </label>
                       ))}
                   </div>
                </div>

                {/* Section 3 */}
                <div>
                   <h4 className="font-bold text-sm bg-primary/10 text-primary px-3 py-1 rounded inline-block mb-3 uppercase tracking-wider">✅ Proteção do Celular</h4>
                   <div className="space-y-4">
                       {[
                           "Ativar bloqueio de tela com biometria + senha forte",
                           "Ativar Proteção contra roubo / Dispositivo Roubado",
                           "Ativar Encontre Meu Dispositivo / Buscar iPhone",
                           "Ativar PIN do chip (SIM)",
                           "Anotar o IMEI e guardar em local seguro na casa",
                           "Baixar e configurar o app Celular Seguro (Gov.br)",
                           "Ativar backup automático na nuvem",
                           "Manter sistema e apps sempre atualizados"
                       ].map((item, i) => (
                           <label key={i} className="flex gap-3 items-start p-3 bg-white rounded-xl border border-outline-variant/60 cursor-pointer hover:border-primary/50 transition-colors">
                               <input type="checkbox" className="mt-1 w-4 h-4 rounded text-primary focus:ring-primary border-outline" />
                               <span className="text-on-surface leading-snug">{11 + i}. {item}</span>
                           </label>
                       ))}
                   </div>
                </div>

                {/* Section 4 */}
                <div>
                   <h4 className="font-bold text-sm bg-primary/10 text-primary px-3 py-1 rounded inline-block mb-3 uppercase tracking-wider">✅ Privacidade</h4>
                   <div className="space-y-4">
                       {[
                           "Bloquear apps de banco, e-mail e mensageria com biometria",
                           "Proteger fotos sensíveis em Pasta Segura / Álbum Oculto",
                           "Deletar fotos de documentos e cartões da galeria",
                           "Desativar localização nas fotos tiradas pela câmera",
                           "Ajustar privacidade do WhatsApp (foto de perfil e visto por último só para contatos limitados)"
                       ].map((item, i) => (
                           <label key={i} className="flex gap-3 items-start p-3 bg-white rounded-xl border border-outline-variant/60 cursor-pointer hover:border-primary/50 transition-colors">
                               <input type="checkbox" className="mt-1 w-4 h-4 rounded text-primary focus:ring-primary border-outline" />
                               <span className="text-on-surface leading-snug">{19 + i}. {item}</span>
                           </label>
                       ))}
                   </div>
                </div>
            </div>

            <div className="bg-primary text-white p-5 rounded-2xl mt-4 text-center">
                <p className="font-bold">📌 Meta: Marque pelo menos 20 dos 25 itens para considerar seu celular e sua privacidade "blindados"!</p>
            </div>
        </div>
    );
};

export const MegaConclusionPrivacy: React.FC = () => (
    <div className="flex flex-col gap-6 text-xs mt-12 mb-12">
      <div className="bg-gradient-to-br from-error to-error-container text-white p-6 rounded-3xl shadow-lg relative overflow-hidden">
          <div className="absolute -top-10 -right-10 opacity-10">
              <BrainIcon className="w-48 h-48" />
          </div>
          
          <div className="relative z-10 flex flex-col gap-4">
              <h3 className="font-display font-black text-xl md:text-2xl leading-tight uppercase tracking-tight">🚨 GANCHO FINAL <br/> Os novos golpes usam IA para imitar pessoas</h3>
              <p className="text-sm font-medium">Se você fez tudo que ensinamos até aqui, parabéns — você está muito mais protegido. Mas prepare-se: os golpes estão evoluindo rapidamente com inteligência artificial.</p>
              
              <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-sm border border-white/20">
                  <h4 className="font-bold text-sm mb-3">O que a IA muda no jogo:</h4>
                  <table className="w-full text-left text-[11px] border-collapse">
                      <thead>
                          <tr className="border-b border-white/20">
                              <th className="p-2 w-1/2">Antes (Golpe Tradicional)</th>
                              <th className="p-2 w-1/2">Agora (Golpe com IA)</th>
                          </tr>
                      </thead>
                      <tbody>
                          <tr className="border-b border-white/10"><td className="p-2 opacity-80">Mensagem genérica c/ erro de pt</td><td className="p-2 font-bold">Mensagem e contexto perfeitos</td></tr>
                          <tr className="border-b border-white/10"><td className="p-2 opacity-80">Voz desconhecida/robótica</td><td className="p-2 font-bold">Sua voz clonada em segundos</td></tr>
                          <tr className="border-b border-white/10"><td className="p-2 opacity-80">Site clone malfeito</td><td className="p-2 font-bold">Site clone 100% idêntico</td></tr>
                          <tr className="border-b border-white/10"><td className="p-2 opacity-80">Comprovante de Paint</td><td className="p-2 font-bold">Comprovante falso gerado por IA real</td></tr>
                      </tbody>
                  </table>
              </div>

              <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-sm border border-white/20 mt-2">
                  <h4 className="font-bold text-sm mb-2">O futuro: Chaves de acesso (Passkeys)</h4>
                  <p className="text-[11px] mb-2 leading-relaxed">Passkeys substituem senhas por biometria (digital/rosto) usando criptografia no dispositivo. Não podem ser roubadas por phishing e você não precisa memorizá-las.</p>
                  <p className="text-[11px] font-bold">Google, Apple, Microsoft, e outras já adotaram.</p>
              </div>

              <div className="mt-2 space-y-2 text-[11px]">
                  <p><strong>✅ Como se proteger no mundo da IA:</strong></p>
                  <ul className="list-disc pl-5 space-y-1">
                      <li>Ative 2FA em TUDO.</li>
                      <li>Passe a adotar Passkeys.</li>
                      <li>Use palavra de segurança com família (IA não saberá responder).</li>
                      <li>Limite exposição online de voz/fotos.</li>
                  </ul>
                  <p className="font-bold text-lg text-center mt-4 italic bg-white/20 p-3 rounded-xl border border-white/30 backdrop-blur-md">"Em 2026, sua maior proteção não é a tecnologia. É a desconfiança saudável."</p>
              </div>
          </div>
      </div>
    </div>
);

export const FinalSummaryPrivacy: React.FC = () => (
    <div className="flex flex-col gap-6 text-xs mt-8 mb-12">
        <div className="bg-surface border-4 border-primary p-6 md:p-8 rounded-[2rem] text-center shadow-xl">
            <h3 className="font-display font-black text-2xl text-primary leading-tight uppercase tracking-widest mb-6">As 7 Regras de Ouro</h3>
            <div className="flex flex-col gap-4 text-left md:text-center text-sm md:text-base font-bold text-on-surface">
                <p>🔐 1. Crie senhas fortes e únicas para cada conta.</p>
                <p>🔑 2. Ative a verificação em duas etapas em TUDO.</p>
                <p>📱 3. Proteja seu celular como protege sua carteira.</p>
                <p>🚫 4. Nunca compartilhe senhas, códigos ou PINs com ninguém.</p>
                <p>🔒 5. Bloqueie apps sensíveis com biometria.</p>
                <p>☁️ 6. Faça backup. Sempre.</p>
                <p>🧠 7. Desconfie. Verifique. Só depois aja.</p>
            </div>
            
            <div className="mt-8 bg-surface-container-low p-5 rounded-2xl border border-outline-variant">
                <p className="font-bold text-lg text-primary italic mb-2">"Segurança digital não é sobre ser paranoico. É sobre não ser o alvo mais fácil."</p>
                <p className="text-on-surface-variant font-medium text-sm mt-4">Este material pode salvar alguém de perder suas contas, seu dinheiro e sua privacidade. Compartilhe com quem você ama.</p>
            </div>
        </div>
    </div>
);

