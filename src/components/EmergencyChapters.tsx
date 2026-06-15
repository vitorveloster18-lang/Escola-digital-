import React, { useState } from 'react';

export const EmergencyIntro: React.FC = () => (
    <div className="flex flex-col gap-6 text-xs mt-8">
      <div className="bg-error text-error-on-container p-6 rounded-3xl shadow-xl text-center">
          <div className="text-4xl mb-2">🚨</div>
          <h3 className="font-display font-black text-2xl mb-2 text-white">MANUAL DE EMERGÊNCIA</h3>
          <p className="text-sm font-bold text-white uppercase tracking-wide">O que fazer se você cair em um golpe</p>
          <div className="w-16 h-1 bg-white/30 rounded-full mx-auto mt-4"></div>
      </div>
      
      <div className="space-y-4 text-on-surface-variant leading-relaxed">
          <h4 className="font-bold text-lg text-on-surface">Você caiu em um golpe. E agora?</h4>
          <p>Respire. Este manual foi feito exatamente para este momento. Cada página é um passo claro e direto para você recuperar o controle da situação o mais rápido possível.</p>
          <div className="bg-error-container/30 p-4 rounded-xl border border-error/20 text-error-on-container font-medium text-sm text-center">
              A velocidade da sua reação é o que separa perder pouco de perder tudo.
          </div>
          <p>Segundo dados do Banco Central, o Mecanismo Especial de Devolução (MED) tem maior taxa de sucesso na recuperação do dinheiro quando acionado nos <strong>primeiros 30 minutos</strong> após a fraude. Após esse período, as chances de recuperação caem drasticamente, pois os golpistas costumam transferir o dinheiro para múltiplas contas dentro de minutos.</p>
          <ul className="list-disc pl-5 space-y-1">
              <li>Dados de 2025 mostram que apenas 9% dos valores perdidos em golpes via Pix foram recuperados.</li>
              <li>Porém, entre as vítimas que agiram nos primeiros 30 minutos, <strong>a taxa de recuperação subiu para cerca de 40%</strong>.</li>
          </ul>
          <p>Não importa qual golpe você sofreu — Pix falso, WhatsApp clonado, link malicioso, deepfake ou conta invadida — este manual cobre todos os cenários.</p>

          <div className="bg-error text-white p-5 rounded-2xl shadow-sm mt-6">
              <strong className="block text-sm uppercase mb-1">🔴 REGRA NÚMERO 1: NÃO SINTA VERGONHA.</strong>
              <p className="text-[12px] opacity-90">Golpistas são profissionais. Qualquer pessoa pode ser vítima. O que importa agora é AGIR.</p>
          </div>
      </div>
    </div>
);

export const EmergencyPanel: React.FC = () => (
    <div className="flex flex-col gap-6 text-xs mt-8">
      <div className="flex flex-col gap-2">
          <h3 className="font-display font-black text-xl text-error leading-tight uppercase flex items-center gap-2"><span className="text-2xl">⚡</span> Painel de Emergência</h3>
          <p className="text-sm font-medium text-on-surface-variant">Identifique seu caso e vá direto ao protocolo:</p>
      </div>
      
      <div className="bg-surface-container-low border border-outline-variant p-4 rounded-xl">
          <div className="grid grid-cols-1 gap-2">
              <div className="flex justify-between items-center bg-white p-3 rounded border border-outline-variant shadow-sm text-[11px]">
                  <div className="flex items-center gap-2"><span className="text-lg">💰</span> <strong>Fiz um Pix para golpista</strong></div>
                  <span className="bg-error/10 text-error font-bold px-2 py-1 rounded text-[10px]">PROTOCOLO A</span>
              </div>
              <div className="flex justify-between items-center bg-white/50 p-2 rounded border border-outline-variant/50 text-[11px] opacity-70">
                  <div className="flex items-center gap-2"><span className="text-lg">📱</span> <strong>Meu WhatsApp foi clonado/roubado</strong></div>
                  <span className="text-on-surface-variant font-bold px-2 py-1 rounded text-[10px]">PROTOCOLO B</span>
              </div>
              <div className="flex justify-between items-center bg-white/50 p-2 rounded border border-outline-variant/50 text-[11px] opacity-70">
                  <div className="flex items-center gap-2"><span className="text-lg">🔗</span> <strong>Cliquei em link falso / digitei dados em site falso</strong></div>
                  <span className="text-on-surface-variant font-bold px-2 py-1 rounded text-[10px]">PROTOCOLO C</span>
              </div>
              <div className="flex justify-between items-center bg-white/50 p-2 rounded border border-outline-variant/50 text-[11px] opacity-70">
                  <div className="flex items-center gap-2"><span className="text-lg">📧</span> <strong>Minha conta foi invadida (e-mail, redes sociais)</strong></div>
                  <span className="text-on-surface-variant font-bold px-2 py-1 rounded text-[10px]">PROTOCOLO D</span>
              </div>
              <div className="flex justify-between items-center bg-white/50 p-2 rounded border border-outline-variant/50 text-[11px] opacity-70">
                  <div className="flex items-center gap-2"><span className="text-lg">📲</span> <strong>Meu celular foi roubado/furtado</strong></div>
                  <span className="text-on-surface-variant font-bold px-2 py-1 rounded text-[10px]">PROTOCOLO E</span>
              </div>
              <div className="flex justify-between items-center bg-white/50 p-2 rounded border border-outline-variant/50 text-[11px] opacity-70">
                  <div className="flex items-center gap-2"><span className="text-lg">🎙️</span> <strong>Caí em golpe de deepfake/voz clonada</strong></div>
                  <span className="text-on-surface-variant font-bold px-2 py-1 rounded text-[10px]">PROTOCOLO F</span>
              </div>
              <div className="flex justify-between items-center bg-white/50 p-2 rounded border border-outline-variant/50 text-[11px] opacity-70">
                  <div className="flex items-center gap-2"><span className="text-lg">💳</span> <strong>Dados do meu cartão foram usados indevidamente</strong></div>
                  <span className="text-on-surface-variant font-bold px-2 py-1 rounded text-[10px]">PROTOCOLO G</span>
              </div>
          </div>
          <div className="mt-3 text-[10px] text-error font-medium text-center">
              📌 Se sofreu MAIS de um golpe ao mesmo tempo, siga os protocolos na ordem A → B → C → D.
          </div>
      </div>
    </div>
);

export const ProtocoloA: React.FC = () => (
    <div className="flex flex-col gap-6 text-xs mt-8 mb-12">
      <div className="flex flex-col gap-2">
          <div className="bg-error text-white inline-block px-3 py-1 rounded-full text-[10px] font-bold self-start w-auto tracking-wider mb-2">PROTOCOLO A</div>
          <h3 className="font-display font-black text-xl text-error-on-container leading-tight uppercase">💰 Fiz um Pix para um golpista</h3>
      </div>
      
      <div className="space-y-4 text-on-surface-variant leading-relaxed">
          <div className="bg-amber-100 p-4 rounded-xl border border-amber-300 shadow-sm flex items-start gap-3">
              <span className="text-xl">⏱️</span>
              <div>
                  <strong className="block text-amber-900 text-sm mb-1 uppercase">CRONÔMETRO: CADA MINUTO CONTA</strong>
                  <p className="text-amber-800 text-[11px] leading-tight">O MED (Mecanismo Especial de Devolução) permite bloquear o valor, mas a sua instituição precisa avisar o banco do golpista <strong>em até 30 minutos</strong>.</p>
              </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-outline-variant shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-[0.03]">
                  <span className="text-6xl text-on-surface">📱</span>
              </div>
              <h4 className="font-bold text-sm text-primary mb-2 flex items-center gap-2">
                  <span className="bg-primary text-white w-6 h-6 rounded flex items-center justify-center font-black">1</span> 
                  CONTESTE NO APP DO BANCO <br className="sm:hidden" />
                  <span className="text-error text-[10px] font-bold uppercase">(Faça AGORA — Tempo: 2 min)</span>
              </h4>
              <p className="text-[11px] mb-3">Abra o app do seu banco imediatamente.</p>
              <ol className="list-decimal pl-5 space-y-2 text-[11px] font-medium text-on-surface">
                  <li>Vá em <strong>Extrato</strong></li>
                  <li>Encontre a transação Pix fraudulenta e <strong>toque nela</strong></li>
                  <li>Selecione <strong>"Reportar problema"</strong> ou <strong>"Contestar esta transação"</strong></li>
                  <li>Selecione o motivo: <strong>"Fui vítima de golpe/fraude"</strong></li>
                  <li>Descreva brevemente o que aconteceu</li>
                  <li>Confirme e <strong>anote o número do protocolo</strong></li>
              </ol>
              <div className="mt-4 bg-surface-container-highest p-3 rounded text-[10px] italic">
                  Desde 2025, os bancos são obrigados a oferecer acesso visível para registro de golpes no extrato. Se não achar, vá direto ao PASSO 2.
              </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-outline-variant shadow-sm relative overflow-hidden mt-4">
              <h4 className="font-bold text-sm text-primary mb-2 flex items-center gap-2">
                  <span className="bg-primary text-white w-6 h-6 rounded flex items-center justify-center font-black">2</span> 
                  LIGUE PARA O BANCO <br className="sm:hidden" />
                  <span className="text-on-surface-variant text-[10px] font-bold uppercase">Tempo: 5 min</span>
              </h4>
              <p className="text-[11px] mb-3">Ligue AGORA para o seu banco. Diga exatamente:</p>
              <div className="bg-blue-50 border border-blue-200 text-blue-900 italic font-medium p-3 rounded-xl text-[11px] mb-4">
                  "Fui vítima de golpe via Pix. Quero acionar o Mecanismo Especial de Devolução — MED. A transação foi feita há [X] minutos. O protocolo da contestação no app é [número]. Preciso que bloqueiem o valor na conta do destinatário."
              </div>
              <strong className="block text-[11px] uppercase mb-2">Telefones de Emergência:</strong>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px]">
                  <div className="bg-gray-50 border border-gray-200 p-2 rounded"><strong>Nubank:</strong> 0800 608 6236</div>
                  <div className="bg-gray-50 border border-gray-200 p-2 rounded"><strong>Banco do Brasil:</strong> 4004-0001 / 0800 729 0001</div>
                  <div className="bg-gray-50 border border-gray-200 p-2 rounded"><strong>Itaú:</strong> 4004-4828 / 0800 970 4828</div>
                  <div className="bg-gray-50 border border-gray-200 p-2 rounded"><strong>Bradesco:</strong> 4002-0022 / 0800 570 0022</div>
                  <div className="bg-gray-50 border border-gray-200 p-2 rounded"><strong>Caixa:</strong> 0800 726 0101</div>
                  <div className="bg-gray-50 border border-gray-200 p-2 rounded"><strong>Santander:</strong> 4004-3535 / 0800 702 3535</div>
                  <div className="bg-gray-50 border border-gray-200 p-2 rounded"><strong>Inter:</strong> 3003-4070</div>
                  <div className="bg-gray-50 border border-gray-200 p-2 rounded"><strong>C6 Bank:</strong> 3003-6116</div>
                  <div className="bg-gray-50 border border-gray-200 p-2 rounded"><strong>PicPay:</strong> 0800 025 8000</div>
                  <div className="bg-gray-50 border border-gray-200 p-2 rounded"><strong>Mercado Pago:</strong> 0800 637 7246</div>
                  <div className="bg-gray-50 border border-gray-200 p-2 rounded col-span-1 sm:col-span-2"><strong>PagBank:</strong> 4003-1775 / 0800 728 2170</div>
              </div>
              <div className="mt-3 text-[10px] text-error font-medium flex gap-2 items-start">
                  <span>⚠️</span>
                  <span><strong>Não pesquise o telefone no Google.</strong> Golpistas compram anúncios falsos. Cheque atrás do seu cartão.</span>
              </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              <div className="bg-white p-5 rounded-2xl border border-outline-variant shadow-sm h-full">
                  <h4 className="font-bold text-sm text-primary mb-3 flex items-center gap-2">
                      <span className="bg-primary text-white w-5 h-5 text-[10px] rounded flex items-center justify-center font-black">3</span> 
                      ANOTE TUDO
                  </h4>
                  <ul className="space-y-2 text-[10px] bg-gray-50 p-3 rounded border border-gray-200">
                      <li className="flex justify-between border-b pb-1"><span>Data e hora exata:</span> <span>___________</span></li>
                      <li className="flex justify-between border-b pb-1 pt-1"><span>Valor transferido:</span> <span>R$ ________</span></li>
                      <li className="flex justify-between border-b pb-1 pt-1"><span>Chave Pix:</span> <span>___________</span></li>
                      <li className="flex justify-between border-b pb-1 pt-1"><span>Nome q/ apareceu:</span> <span>___________</span></li>
                      <li className="flex justify-between border-b pb-1 pt-1"><span>Banco destino:</span> <span>___________</span></li>
                      <li className="flex justify-between pt-1"><span>Protocolo:</span> <span>___________</span></li>
                  </ul>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-outline-variant shadow-sm h-full">
                  <h4 className="font-bold text-sm text-primary mb-3 flex items-center gap-2">
                      <span className="bg-primary text-white w-5 h-5 text-[10px] rounded flex items-center justify-center font-black">4</span> 
                      BOLETIM DE OCORRÊNCIA
                  </h4>
                  <p className="text-[10px] mb-2">Registre online (Demora 10-15 min).</p>
                  <ul className="space-y-1 text-[10px] text-on-surface-variant font-medium mb-3">
                      <li><strong>SP:</strong> delegaciaeletronica.policiacivil.sp.gov.br</li>
                      <li><strong>RJ:</strong> rfrj.pcivil.rj.gov.br</li>
                      <li><strong>MG:</strong> delegaciavirtual.sids.mg.gov.br</li>
                      <li><strong>Outros:</strong> Pesquise: "delegacia online [seu estado]"</li>
                  </ul>
                  <p className="text-[10px] text-green-700 bg-green-50 p-2 border border-green-200 rounded">
                      <strong>Por que é importante?</strong><br />
                      É essencial para investigação e exigido pelo banco em contestações do MED. O crime é Estelionato / Fraude.
                  </p>
              </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-outline-variant shadow-sm relative overflow-hidden mt-4">
              <h4 className="font-bold text-sm text-primary mb-2 flex items-center gap-2">
                  <span className="bg-primary text-white w-6 h-6 rounded flex items-center justify-center font-black">5</span> 
                  DENUNCIE NOS CANAIS OFICIAIS <br className="sm:hidden" />
                  <span className="text-on-surface-variant text-[10px] font-bold uppercase">Tempo: 10 min</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px] mt-3">
                  <div className="bg-gray-50 border border-gray-200 p-3 rounded">
                      <strong className="block text-primary">Banco Central (meubc.bcb.gov.br)</strong>
                      <span>Reclamação formal contra o banco (se não cooperar).</span>
                  </div>
                  <div className="bg-gray-50 border border-gray-200 p-3 rounded">
                      <strong className="block text-primary">consumidor.gov.br</strong>
                      <span>Reclamação pública e monitorada contra o banco.</span>
                  </div>
                  <div className="bg-gray-50 border border-gray-200 p-3 rounded">
                      <strong className="block text-primary">Procon do seu estado</strong>
                      <span>Defesa do consumidor em caso de falha de segurança bancária.</span>
                  </div>
              </div>
          </div>

          <div className="bg-surface-container-low p-5 rounded-2xl border border-outline-variant shadow-sm mt-6">
              <h4 className="font-bold text-sm text-on-surface mb-4 uppercase tracking-wide">📋 Prazos do MED — O que esperar</h4>
              <div className="space-y-2 text-[11px]">
                  <div className="flex bg-white p-2 rounded border border-outline-variant items-center">
                      <strong className="w-1/2">Você contesta no banco:</strong>
                      <span className="w-1/2 text-on-surface-variant">Imediato (banco registra a reclamação)</span>
                  </div>
                  <div className="flex bg-white p-2 rounded border border-outline-variant items-center">
                      <strong className="w-1/2">Seu banco notifica o destino:</strong>
                      <span className="w-1/2 text-error font-bold">Até 30 minutos</span>
                  </div>
                  <div className="flex bg-white p-2 rounded border border-outline-variant items-center">
                      <strong className="w-1/2">Banco destino bloqueia recursos:</strong>
                      <span className="w-1/2 text-error font-bold">Até 30 minutos</span>
                  </div>
                  <div className="flex bg-white p-2 rounded border border-outline-variant items-center">
                      <strong className="w-1/2">Análise do caso (2 bancos):</strong>
                      <span className="w-1/2 text-on-surface-variant">Até 7 dias</span>
                  </div>
                  <div className="flex bg-white p-2 rounded border border-outline-variant items-center">
                      <strong className="w-1/2">Devolução (se aprovada):</strong>
                      <span className="w-1/2 text-green-700 font-bold">Até 96 horas após a análise</span>
                  </div>
                  <div className="flex bg-gray-50 p-2 rounded border border-gray-200 items-center mt-2">
                      <strong className="w-1/2">Prazo máximo para contestar:</strong>
                      <span className="w-1/2 text-on-surface-variant">80 dias após a transação</span>
                  </div>
              </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 p-5 rounded-2xl mt-4">
              <h4 className="font-bold text-sm text-blue-900 mb-2">💡 O que mudou com o MED 2.0 (2025/2026)?</h4>
              <p className="text-[11px] text-blue-800 leading-relaxed mb-2">A versão original parava na primeira conta de destino. Se o golpista transferia de novo, o dinheiro sumia. O <strong>MED 2.0</strong> resolve esse problema.</p>
              <p className="text-[11px] text-blue-900 font-bold">Isso significa: Mesmo que o golpista transfira rápido, o banco agora pode seguir o rastro e bloquear os valores em até 5 contas diferentes subsequentes.</p>
          </div>

      </div>
    </div>
);

export const ProtocoloB: React.FC = () => (
    <div className="flex flex-col gap-6 text-xs mt-8 mb-12">
      <div className="flex flex-col gap-2">
          <div className="bg-gray-800 text-white inline-block px-3 py-1 rounded-full text-[10px] font-bold self-start w-auto tracking-wider mb-2">PROTOCOLO B</div>
          <h3 className="font-display font-black text-xl text-on-surface leading-tight uppercase">📱 Meu WhatsApp foi clonado/roubado</h3>
      </div>
      
      <div className="space-y-4 text-on-surface-variant leading-relaxed">
          
          <div className="bg-white p-5 rounded-2xl border border-outline-variant shadow-sm">
              <h4 className="font-bold text-sm text-primary mb-3 flex items-center gap-2">
                  <span className="bg-primary text-white w-5 h-5 text-[10px] rounded flex items-center justify-center font-black">1</span> 
                  RECUPERE O ACESSO <span className="text-[10px] font-bold uppercase text-on-surface-variant font-normal ml-2">(Tempo: 5 min)</span>
              </h4>
              <ol className="list-decimal pl-5 space-y-2 text-[11px] font-medium text-on-surface">
                  <li><strong>Desinstale</strong> o WhatsApp do seu celular.</li>
                  <li><strong>Reinstale</strong> pela loja oficial (Google Play ou App Store).</li>
                  <li>Abra o WhatsApp e coloque seu número com DDD.</li>
                  <li>Aguarde o código de 6 dígitos por SMS e digite-o.</li>
                  <li>Se pedir o PIN de verificação em duas etapas, digite.</li>
              </ol>
              <div className="mt-3 text-[10px] bg-green-50 text-green-800 p-3 rounded-lg border border-green-200">
                  Ao digitar o novo código no seu celular, a sessão ativa no aparelho do golpista será **derrubada e desconectada automaticamente**.
              </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-outline-variant shadow-sm">
              <h4 className="font-bold text-sm text-primary mb-3 flex items-center gap-2">
                  <span className="bg-primary text-white w-5 h-5 text-[10px] rounded flex items-center justify-center font-black">2</span> 
                  SE NÃO CONSEGUIR RECUPERAR
              </h4>
              <p className="text-[11px] mb-2 text-error font-bold">Envie um e-mail AGORA para o suporte oficial:</p>
              <div className="bg-gray-100 p-3 rounded-lg border border-gray-300 text-[10px] font-mono mb-2">
                  <strong>Para:</strong> support@whatsapp.com<br />
                  <strong>Assunto:</strong> Conta roubada — Solicito desativação urgente
              </div>
              <p className="text-[10px] font-bold mt-2">Modelo de e-mail (copie e cole):</p>
              <div className="bg-gray-50 p-3 rounded border border-gray-200 text-[10px] italic">
                  "Prezada equipe do WhatsApp,<br/><br/>
                  Minha conta foi roubada/clonada. Solicito a desativação urgente do meu número para impedir que golpistas continuem usando minha identidade.<br/><br/>
                  Número completo: +55 (XX) XXXXX-XXXX<br/>
                  Data que perdi o acesso: XX/XX/2026<br/>
                  Descrição: Fui vítima de engenharia social.<br/><br/>
                  Peço urgência pois estão aplicando golpes em meus contatos.<br/>
                  Atenciosamente, [Seu nome]"
              </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-outline-variant shadow-sm">
              <h4 className="font-bold text-sm text-primary mb-3 flex items-center gap-2">
                  <span className="bg-primary text-white w-5 h-5 text-[10px] rounded flex items-center justify-center font-black">3</span> 
                  AVISE SEUS CONTATOS IMEDIATAMENTE
              </h4>
              <p className="text-[11px] mb-2 text-on-surface">Use outro canal (ligação, SMS, Instagram) para avisar as pessoas críticas.</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
                  <div>
                      <strong className="block text-[10px] uppercase mb-2">Prioridade (Quem avisar):</strong>
                      <ul className="space-y-1 text-[10px]">
                          <li className="flex gap-1"><span className="text-error">🔴</span> Pais, filhos, cônjuge</li>
                          <li className="flex gap-1"><span className="text-error">🔴</span> Irmãos, avós, tios</li>
                          <li className="flex gap-1"><span className="text-amber-500">🟡</span> Amigos mais próximos</li>
                          <li className="flex gap-1"><span className="text-amber-500">🟡</span> Colegas de trabalho/chefe</li>
                          <li className="flex gap-1"><span className="text-green-600">🟢</span> Grupos (condomínio, etc)</li>
                      </ul>
                  </div>
                  <div>
                      <strong className="block text-[10px] uppercase mb-2">Mensagem (Copie):</strong>
                      <div className="bg-amber-50 p-2 rounded border border-amber-200 text-[10px] italic">
                          "🚨 ATENÇÃO: Meu WhatsApp foi clonado! NÃO sou eu mandando mensagem por lá. NÃO façam Pix, NÃO cliquem em links. Se alguém pedir dinheiro em meu nome, é GOLPE. Por favor, bloqueiem e denunciem o número lá."
                      </div>
                  </div>
              </div>
          </div>

          <div className="bg-surface-container p-5 rounded-2xl border border-outline-variant shadow-sm">
              <h4 className="font-bold text-sm text-primary mb-3 flex items-center gap-2">
                  <span className="bg-primary text-white w-5 h-5 text-[10px] rounded flex items-center justify-center font-black">4</span> 
                  APÓS RECUPERAR O ACESSO
              </h4>
              <ul className="space-y-3 text-[11px]">
                  <li className="flex justify-between border-b border-outline-variant pb-2">
                      <strong>✅ Ativar 2FA (PIN 6 dígitos)</strong>
                      <span className="text-on-surface-variant">Config. → Conta → Confirmação em duas etapas</span>
                  </li>
                  <li className="flex justify-between border-b border-outline-variant pb-2">
                      <strong>✅ Verificar aparelhos</strong>
                      <span className="text-on-surface-variant">Aparelhos Conectados → Desconectar TODOS</span>
                  </li>
                  <li className="flex justify-between border-b border-outline-variant pb-2">
                      <strong>✅ Ocultar foto via privacidade</strong>
                      <span className="text-on-surface-variant">Privacidade → Foto de Pefil → "Meus contatos"</span>
                  </li>
                  <li className="flex justify-between pb-1">
                      <strong>✅ Ativar bloqueio de biometria</strong>
                      <span className="text-on-surface-variant">Privacidade → Bloqueio do aplicativo</span>
                  </li>
              </ul>
          </div>
      </div>
    </div>
);

export const ProtocoloC: React.FC = () => (
    <div className="flex flex-col gap-6 text-xs mt-8 mb-12">
      <div className="flex flex-col gap-2">
          <div className="bg-gray-800 text-white inline-block px-3 py-1 rounded-full text-[10px] font-bold self-start w-auto tracking-wider mb-2">PROTOCOLO C</div>
          <h3 className="font-display font-black text-xl text-on-surface leading-tight uppercase">🔗 Cliquei num link falso <br/> (ou digitei dados)</h3>
      </div>
      
      <div className="space-y-4 text-on-surface-variant leading-relaxed">
          <div className="bg-white p-5 rounded-2xl border border-outline-variant shadow-sm">
              <h4 className="font-bold text-sm text-primary mb-3 flex items-center gap-2">
                  <span className="bg-primary text-white w-5 h-5 text-[10px] rounded flex items-center justify-center font-black">1</span> 
                  CONTENHA O DANO <span className="text-[10px] font-bold uppercase text-error ml-2">(Faça AGORA)</span>
              </h4>
              <ul className="space-y-2 text-[11px] bg-error/5 p-4 rounded-xl border border-error/20">
                  <li className="flex gap-2"><span>1️⃣</span> <span><strong>Ative o modo avião:</strong> Impede comunicação de possíveis malwares com o servidor do criminoso.</span></li>
                  <li className="flex gap-2"><span>2️⃣</span> <span><strong>Desconecte o Wi-Fi:</strong> Corta a conexão base do dispositivo.</span></li>
                  <li className="flex gap-2"><span>3️⃣</span> <span><strong>NÃO feche o navegador ainda:</strong> Você vai precisar do endereço do site falso como prova.</span></li>
                  <li className="flex gap-2"><span>4️⃣</span> <span><strong>Tire print da tela:</strong> Capture o link, a página e tudo que aparece.</span></li>
              </ul>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-outline-variant shadow-sm">
              <h4 className="font-bold text-sm text-primary mb-3 flex items-center gap-2">
                  <span className="bg-primary text-white w-5 h-5 text-[10px] rounded flex items-center justify-center font-black">2</span> 
                  O QUE VOCÊ FORNECEU?
              </h4>
              <p className="text-[11px] mb-3">Identifique seu erro para saber o remédio específico:</p>
              <div className="space-y-2 text-[11px]">
                  <div className="flex bg-gray-50 p-2 rounded border border-gray-200">
                      <strong className="w-[40%] text-primary">CPF / Dados Pessoais:</strong>
                      <span className="w-[60%]">Monitore pelo Registrato (BC) e Serasa nos próximos meses.</span>
                  </div>
                  <div className="flex bg-gray-50 p-2 rounded border border-gray-200">
                      <strong className="w-[40%] text-primary">Senha de Banco:</strong>
                      <span className="w-[60%] text-error font-bold">Troque AGORA pelo app. Se não der, ligue para o banco.</span>
                  </div>
                  <div className="flex bg-gray-50 p-2 rounded border border-gray-200">
                      <strong className="w-[40%] text-primary">Cartão + CVV:</strong>
                      <span className="w-[60%] text-error font-bold">Ligue para o banco e cancele/bloqueie o cartão.</span>
                  </div>
                  <div className="flex bg-gray-50 p-2 rounded border border-gray-200">
                      <strong className="w-[40%] text-primary">Senha de E-mail:</strong>
                      <span className="w-[60%]">Troque imediatamente e ative a verificação em duas etapas.</span>
                  </div>
                  <div className="flex bg-gray-50 p-2 rounded border border-gray-200">
                      <strong className="w-[40%] text-primary">Token (6 dígitos SMS):</strong>
                      <span className="w-[60%]">Recupere a conta imediatamente (Siga o Protocolo B).</span>
                  </div>
              </div>
          </div>

          <div className="bg-surface-container-low p-5 rounded-2xl border border-outline-variant shadow-sm">
              <h4 className="font-bold text-sm text-primary mb-3 flex items-center gap-2">
                  <span className="bg-primary text-white w-5 h-5 text-[10px] rounded flex items-center justify-center font-black">3</span> 
                  E SE EU INSTALEI UM APP?
              </h4>
              <p className="text-[11px] mb-3 text-on-surface-variant font-medium">Baixou um arquivo ou instalou um APK desconhecido?</p>
              <ol className="list-decimal pl-5 space-y-2 text-[11px] font-bold text-error-on-container">
                  <li>Mantenha offline. Desinstale o aplicativo imediatamente (Configurações → Apps).</li>
                  <li>Faça uma varredura com antivírus (Kaspersky, Norton, Avast) - se tiver instalado.</li>
                  <li>Troque TODAS as senhas de banco usando OUTRO CELULAR (ou computador seguro).</li>
                  <li>Revogue permissões suspeitas em (Configurações → Privacidade → Gerenciar).</li>
                  <li>Em caso grave (vírus stalker/bancário que não sai): Restaure o celular de fábrica (apaga tudo).</li>
              </ol>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-outline-variant shadow-sm">
              <h4 className="font-bold text-sm text-primary mb-3 flex items-center gap-2">
                  <span className="bg-primary text-white w-5 h-5 text-[10px] rounded flex items-center justify-center font-black">4</span> 
                  A ORDEM DE TROCA DE SENHAS
              </h4>
              <p className="text-[11px] mb-3">Se a senha vazada for a mesma que usa em outros lugares, troque nesta ordem de prioridade:</p>
              <ul className="space-y-2 text-[11px]">
                  <li className="flex gap-2 items-center"><span className="text-error font-bold">1º — E-mail principal</span> <span className="text-on-surface-variant">(Ele é a chave de recuperação de todo o resto)</span></li>
                  <li className="flex gap-2 items-center"><span className="text-error font-bold">2º — Apps de banco</span> <span className="text-on-surface-variant">(Seu dinheiro)</span></li>
                  <li className="flex gap-2 items-center"><span className="text-primary font-bold">3º — WhatsApp / Redes Sociais</span> <span className="text-on-surface-variant">(Sua imagem)</span></li>
                  <li className="flex gap-2 items-center"><span className="text-amber-600 font-bold">4º — Sites de compras</span> <span className="text-on-surface-variant">(Com cartões salvos - Mercado Livre, Shopee)</span></li>
              </ul>
              <div className="mt-4 text-[10px] font-medium bg-gray-50 border border-gray-200 p-3 rounded">
                  ⚠️ <strong>DICA FINAL:</strong> Em cada conta que alterar a senha, marque a opção "Desconectar de todos os outros dispositivos".
              </div>
          </div>

      </div>
    </div>
);

export const ProtocoloD: React.FC = () => (
    <div className="flex flex-col gap-6 text-xs mt-8 mb-12">
      <div className="flex flex-col gap-2">
          <div className="bg-gray-800 text-white inline-block px-3 py-1 rounded-full text-[10px] font-bold self-start w-auto tracking-wider mb-2">PROTOCOLO D</div>
          <h3 className="font-display font-black text-xl text-on-surface leading-tight uppercase">📧 Minha conta foi invadida <br/> (E-mail, Rede Social)</h3>
      </div>
      
      <div className="space-y-4 text-on-surface-variant leading-relaxed">
          <div className="bg-white p-5 rounded-2xl border border-outline-variant shadow-sm">
              <h4 className="font-bold text-sm text-primary mb-3 flex items-center gap-2">
                  <span className="bg-primary text-white w-5 h-5 text-[10px] rounded flex items-center justify-center font-black">1</span> 
                  TENTE RECUPERAR O ACESSO
              </h4>
              <div className="space-y-4">
                  <div>
                      <strong className="block text-[11px] text-gray-800 mb-1">Gmail / Google:</strong>
                      <ol className="list-decimal pl-5 space-y-1 text-[11px]">
                          <li>Acesse <strong>accounts.google.com/signin/recovery</strong></li>
                          <li>Siga passos de recuperação (telefone/e-mail alternativo)</li>
                          <li>Se não for, selecione "Tentar de outra forma"</li>
                          <li>Após recuperar: troque a senha + ative 2FA + revise dispositivos</li>
                      </ol>
                  </div>
                  <div>
                      <strong className="block text-[11px] text-gray-800 mb-1">Instagram:</strong>
                      <ol className="list-decimal pl-5 space-y-1 text-[11px]">
                          <li>Na tela de login: "Obter ajuda para entrar"</li>
                          <li>Use e-mail ou telefone vinculado</li>
                          <li>Se golpista mudou e-mail, procure e-mail original para reverter</li>
                          <li>Se nada, toque "Preciso de mais ajuda" e faça o selfie-vídeo</li>
                      </ol>
                  </div>
                  <div>
                      <strong className="block text-[11px] text-gray-800 mb-1">Facebook:</strong>
                      <ol className="list-decimal pl-5 space-y-1 text-[11px]">
                          <li>Acesse <strong>facebook.com/hacked</strong> e clique em Minha conta foi comprometida</li>
                          <li>Siga passos de verificação</li>
                      </ol>
                  </div>
              </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-outline-variant shadow-sm">
              <h4 className="font-bold text-sm text-primary mb-3 flex items-center gap-2">
                  <span className="bg-primary text-white w-5 h-5 text-[10px] rounded flex items-center justify-center font-black">2</span> 
                  SE NÃO CONSEGUIR RECUPERAR
              </h4>
              <ul className="space-y-2 text-[11px]">
                  <li className="flex gap-2"><span>📸</span> <span><strong>Tire print de tudo:</strong> perfil, posts alterados e falsas mensagens.</span></li>
                  <li className="flex gap-2"><span>📢</span> <span><strong>Avise contatos:</strong> por outros canais urgentes (SMS, chamadas).</span></li>
                  <li className="flex gap-2"><span>🚔</span> <span><strong>Registre B.O.:</strong> delegacia online (Art. 154-A do Código Penal).</span></li>
                  <li className="flex gap-2"><span>📧</span> <span><strong>Contate suporte:</strong> enviando documentos caso a plataforma exija.</span></li>
              </ul>
          </div>

          <div className="bg-surface-container-low p-5 rounded-2xl border border-outline-variant shadow-sm">
              <h4 className="font-bold text-sm text-primary mb-3 flex items-center gap-2">
                  <span className="bg-primary text-white w-5 h-5 text-[10px] rounded flex items-center justify-center font-black">3</span> 
                  APÓS RECUPERAR QUALQUER CONTA
              </h4>
              <p className="text-[11px] font-bold mb-2 uppercase">Checklist Pós-recuperação:</p>
              <ul className="space-y-1 text-[11px] font-medium text-on-surface">
                  <li><input type="checkbox" className="mr-2" defaultChecked disabled />Trocar a senha para uma forte e única</li>
                  <li><input type="checkbox" className="mr-2" defaultChecked disabled />Ativar verificação em duas etapas (2FA)</li>
                  <li><input type="checkbox" className="mr-2" defaultChecked disabled />Desconectar TODAS as sessões ativas</li>
                  <li><input type="checkbox" className="mr-2" defaultChecked disabled />Verificar/remover apps e sites terceiros conectados</li>
                  <li><input type="checkbox" className="mr-2" defaultChecked disabled />Atualizar e-mail e telefone de recuperação</li>
                  <li><input type="checkbox" className="mr-2" defaultChecked disabled />Revisar mensagens enviadas pelo invasor</li>
                  <li><input type="checkbox" className="mr-2" defaultChecked disabled />Avisar contatos que a conta foi comprometida</li>
              </ul>
          </div>
      </div>
    </div>
);

export const ProtocoloE: React.FC = () => (
    <div className="flex flex-col gap-6 text-xs mt-8 mb-12">
      <div className="flex flex-col gap-2">
          <div className="bg-gray-800 text-white inline-block px-3 py-1 rounded-full text-[10px] font-bold self-start w-auto tracking-wider mb-2">PROTOCOLO E</div>
          <h3 className="font-display font-black text-xl text-on-surface leading-tight uppercase">📲 Meu celular foi <br/> roubado/furtado</h3>
          <div className="bg-error/10 text-error p-3 rounded-lg border border-error/20 font-medium text-[11px]">
              🔴 <strong>Cada segundo conta.</strong> Golpistas acessam apps bancários em minutos se a tela estiver desbloqueada.
          </div>
      </div>
      
      <div className="space-y-4 text-on-surface-variant leading-relaxed">
          <div className="bg-white p-5 rounded-2xl border border-outline-variant shadow-sm relative overflow-hidden">
              <h4 className="font-bold text-sm text-primary mb-3 flex items-center gap-2">
                  <span className="bg-primary text-white w-5 h-5 text-[10px] rounded flex items-center justify-center font-black">1</span> 
                  BLOQUEIE O CELULAR REMOTAMENTE
              </h4>
              <div className="space-y-4 text-[11px]">
                  <div>
                      <strong className="block text-gray-800">Android:</strong>
                      <ol className="list-decimal pl-5">
                          <li>Acesse <strong>android.com/find</strong> de outro dispositivo</li>
                          <li>Faça login (conta Google)</li>
                          <li>"Bloquear dispositivo" ou "Limpar dispositivo" (apaga tudo)</li>
                      </ol>
                  </div>
                  <div>
                      <strong className="block text-gray-800">iPhone:</strong>
                      <ol className="list-decimal pl-5">
                          <li>Acesse <strong>icloud.com/find</strong> de outro dispositivo</li>
                          <li>Faça login (Apple ID)</li>
                          <li>Ative <strong>Modo Perdido</strong> ou "Apagar iPhone"</li>
                      </ol>
                      <p className="mt-1 italic text-[10px] text-gray-600">iPhones recentes continuam rastreáveis mesmo após apagados.</p>
                  </div>
              </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-outline-variant shadow-sm">
              <h4 className="font-bold text-sm text-primary mb-3 flex items-center gap-2">
                  <span className="bg-primary text-white w-5 h-5 text-[10px] rounded flex items-center justify-center font-black">2</span> 
                  USE O APP CELULAR SEGURO
              </h4>
              <p className="text-[11px] mb-2">O app <strong>Celular Seguro (Gov.br)</strong> notifica operadoras e bancos parceiros de uma vez.</p>
              <ol className="list-decimal pl-5 space-y-1 text-[11px]">
                  <li>Acesse <strong>celularseguro.mj.gov.br</strong> de outro dispositivo.</li>
                  <li>Login com conta Gov.br (ou peça pra "pessoa de confiança" que você já cadastrou).</li>
                  <li>Registre ocorrência de roubo/furto.</li>
              </ol>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-outline-variant shadow-sm">
              <h4 className="font-bold text-sm text-primary mb-3 flex items-center gap-2">
                  <span className="bg-primary text-white w-5 h-5 text-[10px] rounded flex items-center justify-center font-black">3</span> 
                  LIGUE PARA A OPERADORA
              </h4>
              <p className="text-[11px] mb-2">Peça o bloqueio do <strong>Chip (SIM) e IMEI</strong>.</p>
              <div className="grid grid-cols-2 gap-2 text-[11px] mb-3">
                  <div className="bg-gray-50 border border-gray-200 p-2 rounded text-center"><strong>Vivo:</strong> *8486 ou 1058</div>
                  <div className="bg-gray-50 border border-gray-200 p-2 rounded text-center"><strong>Claro:</strong> *525 ou 1052</div>
                  <div className="bg-gray-50 border border-gray-200 p-2 rounded text-center"><strong>TIM:</strong> *144 ou 1056</div>
                  <div className="bg-gray-50 border border-gray-200 p-2 rounded text-center"><strong>Oi:</strong> *880 ou 1057</div>
              </div>
              <p className="text-[10px] italic">Bloquear o IMEI torna o aparelho inútil para ligações no Brasil.</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-outline-variant shadow-sm">
              <h4 className="font-bold text-sm text-primary mb-3 flex items-center gap-2">
                  <span className="bg-primary text-white w-5 h-5 text-[10px] rounded flex items-center justify-center font-black">4</span> 
                  LIGUE PARA TODOS OS BANCOS
              </h4>
              <p className="text-[11px] text-error mb-2 font-bold">Faça isso MESMO que o app use biometria. Os golpistas podem contornar.</p>
              <ul className="list-disc pl-5 space-y-1 text-[11px]">
                  <li>Bloqueio temporário da conta e cartões</li>
                  <li>Alteração de senha remota</li>
                  <li>Verificação de transações do último momento</li>
              </ul>
          </div>

          <div className="bg-surface-container-low p-5 rounded-2xl border border-outline-variant shadow-sm">
              <h4 className="font-bold text-sm text-primary mb-3 flex items-center gap-2">
                  <span className="bg-primary text-white w-5 h-5 text-[10px] rounded flex items-center justify-center font-black">5</span> 
                  REGISTRE B.O. E DEMAIS AÇÕES
              </h4>
              <ul className="space-y-2 text-[11px]">
                  <li>🚔 <strong>Registre B.O.:</strong> Delegacia online ou física.</li>
                  <li>📱 <strong>Troque senhas:</strong> Tudo que estava logado.</li>
                  <li>💬 <strong>Avise amigos:</strong> O golpista usa seu WhatsApp.</li>
                  <li>🔐 <strong>Desconecte:</strong> Sessões ativas do Google e iCloud.</li>
              </ul>
          </div>

      </div>
    </div>
);

export const ProtocoloF: React.FC = () => (
    <div className="flex flex-col gap-6 text-xs mt-8 mb-12">
      <div className="flex flex-col gap-2">
          <div className="bg-gray-800 text-white inline-block px-3 py-1 rounded-full text-[10px] font-bold self-start w-auto tracking-wider mb-2">PROTOCOLO F</div>
          <h3 className="font-display font-black text-xl text-on-surface leading-tight uppercase">🎙️ Caí em Golpe com IA <br/> (Deepfake/Voz Clonada)</h3>
      </div>
      
      <div className="space-y-4 text-on-surface-variant leading-relaxed">
          <div className="bg-white p-5 rounded-2xl border border-outline-variant shadow-sm">
              <h4 className="font-bold text-sm text-primary mb-3 flex items-center gap-2">
                  <span className="bg-primary text-white w-5 h-5 text-[10px] rounded flex items-center justify-center font-black">1</span> 
                  SE FEZ PIX: VÁ PRO PROTOCOLO A
              </h4>
              <p className="text-[11px]">Foi uma clonagem IA que te fez perder dinheiro pelo Pix? Use o <strong>Mecanismo Especial de Devolução (MED) de imediato</strong> usando o app do banco (conforme ensinado no Protocolo A).</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-outline-variant shadow-sm">
              <h4 className="font-bold text-sm text-primary mb-3 flex items-center gap-2">
                  <span className="bg-primary text-white w-5 h-5 text-[10px] rounded flex items-center justify-center font-black">2</span> 
                  CONFIRME ONDE O FAMILIAR ESTÁ
              </h4>
              <p className="text-[11px]">Ligue diretamente no número original (telefônico normal, não por zap-áudio) que você já tem do seu parente e confirme que ele está seguro e que a voz do áudio não era dele.</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-outline-variant shadow-sm">
              <h4 className="font-bold text-sm text-primary mb-3 flex items-center gap-2">
                  <span className="bg-primary text-white w-5 h-5 text-[10px] rounded flex items-center justify-center font-black">3</span> 
                  REÚNA PROVAS EXTRAS
              </h4>
              <ul className="text-[11px] bg-gray-50 p-3 rounded border border-gray-200 space-y-2">
                  <li className="flex justify-between border-b pb-1"><strong>📞 O número que ligou/mandou áudio</strong></li>
                  <li className="flex justify-between border-b pb-1"><strong>🎙️ A gravação (não delete os áudios!)</strong></li>
                  <li className="flex justify-between border-b pb-1"><strong>💬 Mensagens, links ou prints</strong></li>
                  <li className="flex justify-between border-b pb-1"><strong>💰 Comprovante de qualquerPix</strong></li>
              </ul>
          </div>

          <div className="bg-surface-container-low p-5 rounded-2xl border border-outline-variant shadow-sm">
              <h4 className="font-bold text-sm text-primary mb-3 flex items-center gap-2">
                  <span className="bg-primary text-white w-5 h-5 text-[10px] rounded flex items-center justify-center font-black">4</span> 
                  DENUNCIE EXPLICITAMENTE COMO GOLPE DE IA
              </h4>
              <p className="text-[11px] mb-2">Ao registrar <strong>B.O.</strong> ou ligar para o <strong>Banco</strong>, DEIXE CLARO:</p>
              <ul className="list-disc pl-5 text-[11px] text-error font-medium">
                  <li>"A voz do meu filho foi clonada por Inteligência Artificial."</li>
                  <li>"Usaram Deepfake/Deepvoice para fraudar minha confiança."</li>
              </ul>
              <p className="text-[10px] mt-2 italic text-gray-500">Isto é vital para que a autoridade entenda que não foi um dolo simples, e sim Fraude Hi-Tech de 2026, fortalecendo a chance de reembolso do banco.</p>
          </div>
      </div>
    </div>
);

export const ProtocoloG: React.FC = () => (
    <div className="flex flex-col gap-6 text-xs mt-8 mb-12">
      <div className="flex flex-col gap-2">
          <div className="bg-gray-800 text-white inline-block px-3 py-1 rounded-full text-[10px] font-bold self-start w-auto tracking-wider mb-2">PROTOCOLO G</div>
          <h3 className="font-display font-black text-xl text-on-surface leading-tight uppercase">💳 Dados do cartão foram <br/> usados indevidamente</h3>
      </div>
      
      <div className="space-y-4 text-on-surface-variant leading-relaxed">
          <div className="bg-white p-5 rounded-2xl border border-outline-variant shadow-sm relative overflow-hidden">
              <h4 className="font-bold text-sm text-primary mb-3 flex items-center gap-2">
                  <span className="bg-primary text-white w-5 h-5 text-[10px] rounded flex items-center justify-center font-black">1</span> 
                  BLOQUEIE O CARTÃO AGORA
              </h4>
              <ol className="list-decimal pl-5 space-y-1 text-[11px] text-on-surface font-medium">
                  <li>Vá ao <strong>App do Banco</strong> → Cartões.</li>
                  <li>Selecione o cartão violado (físico ou virtual).</li>
                  <li>Clique em <strong>Bloquear ou Congelar</strong>.</li>
                  <li className="text-error font-bold mt-2">Peça EMISSÃO DE NOVO cartão (com outra numeração).</li>
              </ol>
              <div className="mt-3 bg-amber-50 p-2 rounded-lg border border-amber-200 text-[10px] text-amber-900">
                  Descongelar depois não serve. O número já foi vazado para os data-brokers do crime organizado (Dark Web). Troque o número todo.
              </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-outline-variant shadow-sm relative overflow-hidden">
              <h4 className="font-bold text-sm text-primary mb-3 flex items-center gap-2">
                  <span className="bg-primary text-white w-5 h-5 text-[10px] rounded flex items-center justify-center font-black">2</span> 
                  CONTESTE TRANSAÇÕES (CHARGEBACK)
              </h4>
              <p className="text-[11px] mb-2">Ligue no banco ou conteste no APP:</p>
              <ul className="list-disc pl-5 space-y-1 text-[11px] text-on-surface">
                  <li>Marque cada compra indevida como <strong>"Não reconheço"</strong>.</li>
                  <li>Peça contestação formal por fraude.</li>
                  <li>Anote o nº de Protocolo.</li>
              </ul>
              <div className="mt-3 text-[10px] bg-green-50 text-green-800 p-2 border border-green-200 rounded">
                  Transações no crédito de plásticos (cartões) costumam ter 100% de Chargeback, protegidos pelas bandeiras Visa/Mastercard, ao contrário do Pix.
              </div>
          </div>

          <div className="bg-surface-container-low p-5 rounded-2xl border border-outline-variant shadow-sm relative overflow-hidden">
              <h4 className="font-bold text-sm text-primary mb-3 flex items-center gap-2">
                  <span className="bg-primary text-white w-5 h-5 text-[10px] rounded flex items-center justify-center font-black">3</span> 
                  REMOVA O CARTÃO ANTIGO DE APPS
              </h4>
              <p className="text-[11px] mb-2">Antes da nova via chegar, tire o plástico violado do cache:</p>
              <ul className="text-[11px] space-y-2">
                  <li className="flex justify-between border-b pb-1"><strong>Google/Apple Pay:</strong> <span>Remova da carteira</span></li>
                  <li className="flex justify-between border-b pb-1"><strong>Shopee/Mercado Livre/Uber:</strong> <span>Vá nos apps e remova</span></li>
                  <li className="flex justify-between pb-1"><strong>Netflix/Spotify:</strong> <span>Insira lá só quando o novo número chegar</span></li>
              </ul>
          </div>
      </div>
    </div>
);

export const ReunirProvas: React.FC = () => {
  return (
    <div className="flex flex-col gap-6 text-xs mt-8 mb-12">
      <div className="flex flex-col gap-2">
          <div className="bg-gray-800 text-white inline-block px-3 py-1 rounded-full text-[10px] font-bold self-start w-auto tracking-wider mb-2">PROVAS</div>
          <h3 className="font-display font-black text-xl text-on-surface leading-tight uppercase flex items-center gap-2">
              <span>📸</span> COMO REUNIR PROVAS CORRETAMENTE
          </h3>
          <p className="text-sm text-on-surface-variant leading-relaxed">
              Provas bem organizadas aumentam significativamente as chances de recuperar o dinheiro e de responsabilizar o criminoso.
          </p>
      </div>

      <div className="bg-white p-5 rounded-2xl border border-outline-variant shadow-sm overflow-x-auto">
          <h4 className="font-bold text-sm text-primary mb-3 uppercase tracking-wider">Guia de Coleta de Provas Digitais</h4>
          <table className="w-full text-left border-collapse text-[11px]">
              <thead>
                  <tr className="border-b border-outline-variant text-on-surface-variant font-bold text-[10px] uppercase">
                      <th className="py-2 pr-3">Tipo de Prova</th>
                      <th className="py-2 px-3">O que capturar</th>
                      <th className="py-2 pl-3">Como capturar</th>
                  </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/50 text-on-surface font-medium">
                  <tr className="hover:bg-slate-50 transition-colors">
                      <td className="py-3 pr-3 font-semibold text-primary">💬 Conversas</td>
                      <td className="py-3 px-3 text-on-surface-variant">Toda a conversa com o golpista, do início ao fim.</td>
                      <td className="py-3 pl-3">Print de tela completo + exportar conversa pelo WhatsApp.</td>
                  </tr>
                  <tr className="hover:bg-slate-50 transition-colors">
                      <td className="py-3 pr-3 font-semibold text-primary">📱 Números</td>
                      <td className="py-3 px-3 text-on-surface-variant">Número de telefone do golpista.</td>
                      <td className="py-3 pl-3">Print das informações de contato e do registro de chamadas.</td>
                  </tr>
                  <tr className="hover:bg-slate-50 transition-colors">
                      <td className="py-3 pr-3 font-semibold text-primary">💰 Transações</td>
                      <td className="py-3 px-3 text-on-surface-variant">Comprovantes de Pix, transferências, boletos.</td>
                      <td className="py-3 pl-3">Print do comprovante e do extrato direto no app do banco.</td>
                  </tr>
                  <tr className="hover:bg-slate-50 transition-colors">
                      <td className="py-3 pr-3 font-semibold text-primary">🔗 Links</td>
                      <td className="py-3 px-3 text-on-surface-variant">URL do site falso (link completo).</td>
                      <td className="py-3 pl-3">Print da barra de endereço contendo o link absoluto.</td>
                  </tr>
                  <tr className="hover:bg-slate-50 transition-colors">
                      <td className="py-3 pr-3 font-semibold text-primary">📧 E-mails</td>
                      <td className="py-3 px-3 text-on-surface-variant">E-mail falso recebido (remetente spoofado).</td>
                      <td className="py-3 pl-3">Print mostrando o endereço real do remetente (não apenas o nome de exibição).</td>
                  </tr>
                  <tr className="hover:bg-slate-50 transition-colors">
                      <td className="py-3 pr-3 font-semibold text-primary">📞 Ligações</td>
                      <td className="py-3 px-3 text-on-surface-variant">Registro detalhado de chamadas recebidas.</td>
                      <td className="py-3 pl-3">Print do histórico de ligações com horários exatos.</td>
                  </tr>
                  <tr className="hover:bg-slate-50 transition-colors">
                      <td className="py-3 pr-3 font-semibold text-primary">🎙️ Áudios / Vídeos</td>
                      <td className="py-3 px-3 text-on-surface-variant">Áudios e vídeos deepfake fraudulentos recebidos.</td>
                      <td className="py-3 pl-3">Salve o arquivo original (não encaminhe, pois perde metadados importantes).</td>
                  </tr>
              </tbody>
          </table>
      </div>

      <div className="bg-amber-50 border border-amber-200 p-5 rounded-2xl">
          <h4 className="font-bold text-sm text-amber-900 mb-3 flex items-center gap-2">
              <span className="text-lg">⚠️</span> REGRAS IMPORTANTES PARA PROVAS
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[11px] text-amber-850">
              <div className="bg-white/60 p-3 rounded-lg border border-amber-200 shadow-sm">
                  <strong>✅ NÃO delete nada:</strong>
                  <p className="mt-1 opacity-90">Mensagens apagadas perdem as assinaturas criptográficas e não podem ser mais recuperadas legalmente.</p>
              </div>
              <div className="bg-white/60 p-3 rounded-lg border border-amber-200 shadow-sm">
                  <strong>✅ Capture antes de bloquear:</strong>
                  <p className="mt-1 opacity-90">Sempre tire os prints ou exporte a conversa ANTES de bloquear ou denunciar o golpista no aplicativo.</p>
              </div>
              <div className="bg-white/60 p-3 rounded-lg border border-amber-200 shadow-sm">
                  <strong>✅ Mostre data, hora e número:</strong>
                  <p className="mt-1 opacity-90">Sempre garanta que a hora, o fuso/dia e o número de telefone com o código de área (+55...) apareçam impressos nos prints.</p>
              </div>
              <div className="bg-white/60 p-3 rounded-lg border border-amber-200 shadow-sm">
                  <strong>✅ Exporte conversas do WhatsApp:</strong>
                  <p className="mt-1 opacity-90">Vá no menu da conversa → Mais → Exportar conversa → Com mídia (salva áudios e mídias).</p>
              </div>
              <div className="bg-white/60 p-3 rounded-lg border border-amber-200 shadow-sm">
                  <strong>✅ Guarde em dois locais:</strong>
                  <p className="mt-1 opacity-90">Salve os arquivos na galeria padrão e também faça o upload em uma pasta na nuvem segura (Google Drive ou iCloud).</p>
              </div>
              <div className="bg-white/60 p-3 rounded-lg border border-amber-200 shadow-sm">
                  <strong>✅ NÃO edite os prints:</strong>
                  <p className="mt-1 opacity-90">Não corte as bordas, não rabisque por cima e não use filtros. Prints alterados podem ter a validade policial contestada.</p>
              </div>
          </div>
      </div>
    </div>
  );
};

export const ModelosAvisos: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const templates = [
    {
      id: "template_1",
      title: "📝 Modelo 1 — WhatsApp foi clonado",
      text: "🚨 ALERTA URGENTE: Meu WhatsApp foi CLONADO. Se receberem mensagem do meu número pedindo dinheiro ou dados, NÃO RESPONDAM. É GOLPE. Bloqueiem e denunciem meu número. Estou resolvendo. Avisem quem puderem!"
    },
    {
      id: "template_2",
      title: "📝 Modelo 2 — Redes sociais foram invadidas",
      text: "🚨 ATENÇÃO: Meu [Instagram/Facebook] foi HACKEADO. Se aparecerem posts estranhos, links ou pedidos de dinheiro, NÃO é minha pessoa. NÃO cliquem em nada. Denunciem o perfil e me avisem por outro canal. Estou tomando providências."
    },
    {
      id: "template_3",
      title: "📝 Modelo 3 — Aviso geral para a família",
      text: "🚨 Família, sofri um golpe digital. Quero avisar todos: se receberem QUALQUER mensagem em meu nome pedindo dinheiro, dados ou com links, NÃO façam nada. Liguem pra mim neste número [número alternativo] para confirmar. Já estou tomando providências com banco e polícia."
    },
    {
      id: "template_4",
      title: "📝 Modelo 4 — Para postar em redes sociais",
      text: "⚠️ AVISO IMPORTANTE: Fui vítima de um golpe digital. Criminosos podem estar usando meus dados ou meu número para aplicar golpes. Se receberem QUALQUER contato suspeito em meu nome, NÃO respondam. Me liguem para confirmar. Compartilhem este aviso. Obrigado(a)!"
    },
    {
      id: "template_5",
      title: "📝 Modelo 5 — Para grupos de WhatsApp (condomínio, trabalho, igreja)",
      text: "🚨 Prezados, informo que fui vítima de golpe e meu [WhatsApp/celular/conta] foi comprometido(a). Caso recebam qualquer mensagem ou ligação em meu nome pedindo dinheiro ou informações, desconsiderem — é fraude. Estou tomando as medidas cabíveis. Agradeço a compreensão."
    }
  ];

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="flex flex-col gap-6 text-xs mt-8 mb-12">
      <div className="flex flex-col gap-2">
          <div className="bg-gray-800 text-white inline-block px-3 py-1 rounded-full text-[10px] font-bold self-start w-auto tracking-wider mb-2">MODELOS</div>
          <h3 className="font-display font-black text-xl text-on-surface leading-tight uppercase flex items-center gap-2">
              <span>📋</span> COMO AVISAR FAMÍLIA E AMIGOS — MODELOS PRONTOS
          </h3>
          <p className="text-sm text-on-surface-variant leading-relaxed">
              Copie o texto correspondente à sua emergência abaixo e envie-o para alertar seus contatos rapidamente.
          </p>
      </div>

      <div className="space-y-4">
          {templates.map((tpl) => (
              <div key={tpl.id} className="bg-white p-5 rounded-2xl border border-outline-variant shadow-sm relative overflow-hidden">
                  <div className="flex justify-between items-center mb-3">
                      <strong className="text-[12px] text-gray-800">{tpl.title}</strong>
                      <button
                          onClick={() => handleCopy(tpl.id, tpl.text)}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[11px] font-bold transition-all active:scale-95 cursor-pointer ${
                              copiedId === tpl.id 
                              ? "bg-green-50 border-green-300 text-green-700" 
                              : "bg-surface-container-low border-outline hover:bg-surface text-on-surface"
                          }`}
                      >
                          {copiedId === tpl.id ? (
                              <>
                                  <span className="text-xs">✔</span> Copiado!
                              </>
                          ) : (
                              <>
                                  <span className="text-xs">📋</span> Copiar Text
                              </>
                          )}
                      </button>
                  </div>
                  <div className="bg-amber-50/50 p-4 rounded-xl border border-dashed border-amber-200 text-[11px] text-on-surface leading-relaxed whitespace-pre-line font-medium">
                      {tpl.text}
                  </div>
              </div>
          ))}
      </div>
    </div>
  );
};

export const ContatosUteis: React.FC = () => {
  return (
    <div className="flex flex-col gap-6 text-xs mt-8 mb-12">
      <div className="flex flex-col gap-2">
          <div className="bg-gray-800 text-white inline-block px-3 py-1 rounded-full text-[10px] font-bold self-start w-auto tracking-wider mb-2">CONTATOS</div>
          <h3 className="font-display font-black text-xl text-on-surface leading-tight uppercase flex items-center gap-2">
              <span>📞</span> CONTATOS ÚTEIS — PÁGINA DE REFERÊNCIA
          </h3>
          <p className="text-sm text-on-surface-variant leading-relaxed">
              Guarde esta página nos favoritos ou compreenda as linhas diretas para agir sem hesitação.
          </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Bancos */}
          <div className="bg-white p-5 rounded-2xl border border-outline-variant shadow-sm flex flex-col justify-between">
              <div>
                  <h4 className="font-bold text-sm text-primary mb-3 flex items-center gap-2">🏦 Bancos — Emergência</h4>
                  <p className="text-[10px] text-on-surface-variant mb-3">Ligue para o seu banco IMEDIATAMENTE para bloquear contas e pedir o MED.</p>
                  <div className="space-y-2 text-[10px]">
                      <div className="flex justify-between items-center bg-gray-50 p-2 rounded">
                          <strong>Nubank:</strong>
                          <span>0800 608 6236</span>
                      </div>
                      <div className="flex justify-between items-center bg-gray-50 p-2 rounded">
                          <strong>Banco do Brasil:</strong>
                          <span>4004-0001 / 0800 729 0001</span>
                      </div>
                      <div className="flex justify-between items-center bg-gray-50 p-2 rounded">
                          <strong>Itaú:</strong>
                          <span>4004-4828 / 0800 970 4828</span>
                      </div>
                      <div className="flex justify-between items-center bg-gray-50 p-2 rounded">
                          <strong>Bradesco:</strong>
                          <span>4002-0022 / 0800 570 0022</span>
                      </div>
                      <div className="flex justify-between items-center bg-gray-50 p-2 rounded">
                          <strong>Caixa:</strong>
                          <span>0800 726 0101</span>
                      </div>
                      <div className="flex justify-between items-center bg-gray-50 p-2 rounded">
                          <strong>Santander:</strong>
                          <span>4004-3535 / 0800 702 3535</span>
                      </div>
                      <div className="flex justify-between items-center bg-gray-50 p-2 rounded">
                          <strong>Inter:</strong>
                          <span>3003-4070</span>
                      </div>
                      <div className="flex justify-between items-center bg-gray-50 p-2 rounded">
                          <strong>C6 Bank:</strong>
                          <span>3003-6116</span>
                      </div>
                  </div>
              </div>
              <div className="mt-3 bg-amber-50 p-2 rounded border border-amber-150 text-[9px] text-amber-800">
                  ⚠️ Confirme os telefones sempre no site oficial ou no verso do cartão físico.
              </div>
          </div>

          {/* Operadoras & Policia */}
          <div className="space-y-4">
              <div className="bg-white p-5 rounded-2xl border border-outline-variant shadow-sm">
                  <h4 className="font-bold text-sm text-primary mb-3 flex items-center gap-2">📱 Operadoras — Chip e IMEI</h4>
                  <div className="grid grid-cols-2 gap-2 text-[10px]">
                      <div className="bg-gray-50 p-2 rounded border border-gray-100 flex flex-col"><strong>Vivo:</strong> <span>*8486 / 1058</span></div>
                      <div className="bg-gray-50 p-2 rounded border border-gray-100 flex flex-col"><strong>Claro:</strong> <span>*525 / 1052</span></div>
                      <div className="bg-gray-50 p-2 rounded border border-gray-100 flex flex-col"><strong>TIM:</strong> <span>*144 / 1056</span></div>
                      <div className="bg-gray-50 p-2 rounded border border-gray-100 flex flex-col"><strong>Oi:</strong> <span>*880 / 1057</span></div>
                  </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-outline-variant shadow-sm">
                  <h4 className="font-bold text-sm text-primary mb-3 flex items-center gap-2">🚔 Polícia e Denúncias</h4>
                  <div className="space-y-2 text-[10px]">
                      <div className="flex justify-between items-center bg-gray-50 p-2 rounded">
                          <strong>Polícia Militar:</strong>
                          <span>📞 190</span>
                      </div>
                      <div className="flex justify-between items-center bg-gray-50 p-2 rounded">
                          <strong>Disque-Denúncia:</strong>
                          <span>📞 181</span>
                      </div>
                      <div className="flex justify-between items-center bg-gray-50 p-2 rounded">
                          <strong>Delegacia Virtual nacional:</strong>
                          <span className="text-[9px] text-on-surface-variant font-bold">Pesquise delegacia online [estado]</span>
                      </div>
                  </div>
              </div>
          </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Órgãos de Defesa */}
          <div className="bg-white p-5 rounded-2xl border border-outline-variant shadow-sm">
              <h4 className="font-bold text-sm text-primary mb-3 flex items-center gap-2">🏛️ Órgãos de Defesa e Reclamação</h4>
              <div className="space-y-2 text-[10px]">
                  <div className="flex justify-between items-center bg-gray-50 p-2 rounded">
                      <div>
                          <strong>Banco Central:</strong>
                          <span className="block text-[8px] text-on-surface-variant">Reclamação formal reguladora</span>
                      </div>
                      <a href="https://www.bcb.gov.br/meubc" target="_blank" rel="noopener noreferrer" className="bg-primary/10 text-primary px-2.5 py-1 rounded font-bold hover:bg-primary/20 flex items-center gap-1">bcb.gov.br ↗</a>
                  </div>
                  <div className="flex justify-between items-center bg-gray-50 p-2 rounded">
                      <div>
                          <strong>consumidor.gov.br:</strong>
                          <span className="block text-[8px] text-on-surface-variant">Reclamação monitorada</span>
                      </div>
                      <a href="https://www.consumidor.gov.br" target="_blank" rel="noopener noreferrer" className="bg-primary/10 text-primary px-2.5 py-1 rounded font-bold hover:bg-primary/20 flex items-center gap-1">consumidor.gov.br ↗</a>
                  </div>
                  <div className="flex justify-between items-center bg-gray-50 p-2 rounded">
                      <div>
                          <strong>Anatel:</strong>
                          <span className="block text-[8px] text-on-surface-variant">Problemas com operadoras</span>
                      </div>
                      <a href="https://www.anatel.gov.br" target="_blank" rel="noopener noreferrer" className="bg-primary/10 text-primary px-4 py-1 rounded font-bold hover:bg-primary/20 flex items-center gap-1">1331 ↗</a>
                  </div>
              </div>
          </div>

          {/* Recuperação de contas */}
          <div className="bg-white p-5 rounded-2xl border border-outline-variant shadow-sm">
              <h4 className="font-bold text-sm text-primary mb-3 flex items-center gap-2">🔐 Recuperação de Contas</h4>
              <div className="space-y-2 text-[10px]">
                  <div className="flex justify-between items-center bg-gray-50 p-2 rounded">
                      <strong>Google/Gmail:</strong>
                      <a href="https://accounts.google.com/signin/recovery" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">Sign Recovery ↗</a>
                  </div>
                  <div className="flex justify-between items-center bg-gray-50 p-2 rounded">
                      <strong>WhatsApp:</strong>
                      <span className="text-[9px] text-on-surface-variant font-medium">E-mail: support@whatsapp.com</span>
                  </div>
                  <div className="flex justify-between items-center bg-gray-50 p-2 rounded">
                      <strong>Facebook:</strong>
                      <a href="https://www.facebook.com/hacked" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">facebook.com/hacked ↗</a>
                  </div>
                  <div className="flex justify-between items-center bg-gray-50 p-2 rounded">
                      <strong>Apple ID / iCloud:</strong>
                      <a href="https://iforgot.apple.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">iforgot.apple.com ↗</a>
                  </div>
              </div>
          </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Monitoramento */}
          <div className="bg-white p-5 rounded-2xl border border-outline-variant shadow-sm">
              <h4 className="font-bold text-sm text-primary mb-3 flex items-center gap-2">🔍 Monitoramento e Alertas</h4>
              <div className="space-y-2 text-[10px]">
                  <div className="flex justify-between items-center bg-gray-50 p-2 rounded">
                      <div>
                          <strong>Have I Been Pwned:</strong>
                          <span className="block text-[8px] text-on-surface-variant">Checar vazamento de e-mails/senhas</span>
                      </div>
                      <a href="https://haveibeenpwned.com" target="_blank" rel="noopener noreferrer" className="bg-primary/10 text-primary px-3 py-1 rounded font-bold hover:bg-primary/20">Acessar ↗</a>
                  </div>
                  <div className="flex justify-between items-center bg-gray-50 p-2 rounded">
                      <div>
                          <strong>Registrato (Banco Central):</strong>
                          <span className="block text-[8px] text-on-surface-variant">Verificar empréstimos/contas no CPF</span>
                      </div>
                      <a href="https://registrato.bcb.gov.br" target="_blank" rel="noopener noreferrer" className="bg-primary/10 text-primary px-3 py-1 rounded font-bold hover:bg-primary/20">registrato.bcb.gov.br ↗</a>
                  </div>
                  <div className="flex justify-between items-center bg-gray-50 p-2 rounded">
                      <div>
                          <strong>Serasa Score:</strong>
                          <span className="block text-[8px] text-on-surface-variant">Registros bancários/débitos</span>
                      </div>
                      <a href="https://www.serasa.com.br" target="_blank" rel="noopener noreferrer" className="bg-primary/10 text-primary px-3 py-1 rounded font-bold hover:bg-primary/20">serasa.com.br ↗</a>
                  </div>
              </div>
          </div>

          {/* Apps de Segurança */}
          <div className="bg-white p-5 rounded-2xl border border-outline-variant shadow-sm">
              <h4 className="font-bold text-sm text-primary mb-3 flex items-center gap-2">📱 Apps Oficiais de Segurança</h4>
              <div className="space-y-2 text-[10px]">
                  <div className="flex justify-between items-center bg-gray-50 p-2 rounded">
                      <div>
                          <strong>Celular Seguro:</strong>
                          <span className="block text-[8px] text-on-surface-variant">Bloqueio coordenado pós-roubo (Gov.br)</span>
                      </div>
                      <a href="https://celularseguro.mj.gov.br" target="_blank" rel="noopener noreferrer" className="bg-primary/10 text-primary px-3 py-1 rounded font-bold hover:bg-primary/20">celularseguro.mj.gov.br ↗</a>
                  </div>
                  <div className="flex justify-between items-center bg-gray-50 p-2 rounded">
                      <div>
                          <strong>Encontre Meu Dispositivo:</strong>
                          <span className="block text-[8px] text-on-surface-variant">Localizar/bloquear Android</span>
                      </div>
                      <a href="https://android.com/find" target="_blank" rel="noopener noreferrer" className="bg-primary/10 text-primary px-3 py-1 rounded font-bold hover:bg-primary/20">android.com/find ↗</a>
                  </div>
                  <div className="flex justify-between items-center bg-gray-50 p-2 rounded">
                      <div>
                          <strong>Buscar iPhone:</strong>
                          <span className="block text-[8px] text-on-surface-variant">Localizar/bloquear (Apple ID)</span>
                      </div>
                      <a href="https://www.icloud.com/find" target="_blank" rel="noopener noreferrer" className="bg-primary/10 text-primary px-3 py-1 rounded font-bold hover:bg-primary/20">icloud.com/find ↗</a>
                  </div>
              </div>
          </div>
      </div>
    </div>
  );
};

export const MegaChecklist: React.FC = () => {
  const [checklist, setChecklist] = useState({
    pix_1: false, pix_2: false, pix_3: false, pix_4: false, pix_5: false, pix_6: false,
    wa_1: false, wa_2: false, wa_3: false, wa_4: false,
    link_1: false, link_2: false, link_3: false, link_4: false, link_5: false, link_6: false,
    cell_1: false, cell_2: false, cell_3: false, cell_4: false, cell_5: false, cell_6: false, cell_7: false,
  });

  const toggleCheck = (id: keyof typeof checklist) => {
    setChecklist(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-col gap-6 text-xs mt-8 mb-12 print:mt-0 print:mb-0 print:p-0">
      <div className="flex flex-col gap-2 print:hidden">
          <div className="bg-gray-800 text-white inline-block px-3 py-1 rounded-full text-[10px] font-bold self-start w-auto tracking-wider mb-2">MEGA CHECKLIST</div>
          <div className="flex justify-between items-center">
              <h3 className="font-display font-black text-xl text-on-surface leading-tight uppercase flex items-center gap-2">
                  <span>📋</span> MEGA CHECKLIST DE EMERGÊNCIA — IMPRIMA E COLE NA GELADEIRA
              </h3>
              <button 
                  onClick={handlePrint}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-primary text-white rounded-lg border border-primary text-[11px] font-bold transition-all hover:bg-primary/95 active:scale-95 cursor-pointer"
              >
                  <span>🖨️</span> Imprimir / Salvar PDF
              </button>
          </div>
          <p className="text-sm text-on-surface-variant leading-relaxed">
              Formato de pôster emergencial A4. Marque os passos na geladeira do celular de forma interativa.
          </p>
      </div>

      <div className="bg-white p-6 rounded-3xl border-2 border-dashed border-outline-variant shadow-lg print:border-0 print:shadow-none print:p-0">
          <div className="text-center border-b pb-4 mb-6">
              <div className="text-3xl mb-1">🚨</div>
              <h2 className="font-display font-black text-2xl text-error uppercase leading-tight">MEGA CHECKLIST DE EMERGÊNCIA</h2>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mt-1">GELADEIRA DIGITAL — RESPOSTAS RÁPIDAS</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 print:grid-cols-2">
              {/* SE FIZ PIX PARA GOLPISTA */}
              <div className="bg-red-50/30 p-4 rounded-2xl border border-red-100 flex flex-col gap-3">
                  <h4 className="font-bold text-xs text-red-900 border-b border-red-200 pb-1.5 flex items-center gap-1.5">
                      <span>💰</span> SE FIZ PIX PARA GOLPISTA:
                  </h4>
                  <div className="space-y-2">
                      <label className="flex items-start gap-2.5 cursor-pointer hover:opacity-90 select-none">
                          <input 
                              type="checkbox" 
                              checked={checklist.pix_1} 
                              onChange={() => toggleCheck("pix_1")}
                              className="mt-0.5 rounded border-gray-300 text-red-600 focus:ring-red-500 w-4 h-4 cursor-pointer" 
                          />
                          <span className={`text-[11px] leading-tight ${checklist.pix_1 ? "line-through text-gray-400 font-normal" : "text-on-surface font-semibold"}`}>
                              1. 📱 Contestar no app do banco (Extrato → Transação → Reportar)
                          </span>
                      </label>
                      <label className="flex items-start gap-2.5 cursor-pointer hover:opacity-90 select-none">
                          <input 
                              type="checkbox" 
                              checked={checklist.pix_2} 
                              onChange={() => toggleCheck("pix_2")}
                              className="mt-0.5 rounded border-gray-300 text-red-600 focus:ring-red-500 w-4 h-4 cursor-pointer" 
                          />
                          <span className={`text-[11px] leading-tight ${checklist.pix_2 ? "line-through text-gray-400 font-normal" : "text-on-surface font-semibold"}`}>
                              2. 📞 Ligar para o banco e pedir MED
                          </span>
                      </label>
                      <label className="flex items-start gap-2.5 cursor-pointer hover:opacity-90 select-none">
                          <input 
                              type="checkbox" 
                              checked={checklist.pix_3} 
                              onChange={() => toggleCheck("pix_3")}
                              className="mt-0.5 rounded border-gray-300 text-red-600 focus:ring-red-500 w-4 h-4 cursor-pointer" 
                          />
                          <span className={`text-[11px] leading-tight ${checklist.pix_3 ? "line-through text-gray-400 font-normal" : "text-on-surface font-semibold"}`}>
                              3. 📝 Anotar todos os dados (valor, chave, nome, horário)
                          </span>
                      </label>
                      <label className="flex items-start gap-2.5 cursor-pointer hover:opacity-90 select-none">
                          <input 
                              type="checkbox" 
                              checked={checklist.pix_4} 
                              onChange={() => toggleCheck("pix_4")}
                              className="mt-0.5 rounded border-gray-300 text-red-600 focus:ring-red-500 w-4 h-4 cursor-pointer" 
                          />
                          <span className={`text-[11px] leading-tight ${checklist.pix_4 ? "line-through text-gray-400 font-normal" : "text-on-surface font-semibold"}`}>
                              4. 🚔 Registrar B.O. online
                          </span>
                      </label>
                      <label className="flex items-start gap-2.5 cursor-pointer hover:opacity-90 select-none">
                          <input 
                              type="checkbox" 
                              checked={checklist.pix_5} 
                              onChange={() => toggleCheck("pix_5")}
                              className="mt-0.5 rounded border-gray-300 text-red-600 focus:ring-red-500 w-4 h-4 cursor-pointer" 
                          />
                          <span className={`text-[11px] leading-tight ${checklist.pix_5 ? "line-through text-gray-400 font-normal" : "text-on-surface font-semibold"}`}>
                              5. 📸 Guardar todos os prints e provas
                          </span>
                      </label>
                      <label className="flex items-start gap-2.5 cursor-pointer hover:opacity-90 select-none">
                          <input 
                              type="checkbox" 
                              checked={checklist.pix_6} 
                              onChange={() => toggleCheck("pix_6")}
                              className="mt-0.5 rounded border-gray-300 text-red-600 focus:ring-red-500 w-4 h-4 cursor-pointer" 
                          />
                          <span className={`text-[11px] leading-tight ${checklist.pix_6 ? "line-through text-gray-400 font-normal" : "text-on-surface font-semibold"}`}>
                              6. 📢 Denunciar no consumidor.gov.br e BC
                          </span>
                      </label>
                  </div>
              </div>

              {/* SE MEU WHATSAPP COLOULADO */}
              <div className="bg-green-50/20 p-4 rounded-2xl border border-green-100 flex flex-col gap-3">
                  <h4 className="font-bold text-xs text-green-900 border-b border-green-200 pb-1.5 flex items-center gap-1.5">
                      <span>📱</span> SE MEU WHATSAPP FOI CLONADO:
                  </h4>
                  <div className="space-y-2">
                      <label className="flex items-start gap-2.5 cursor-pointer hover:opacity-90 select-none">
                          <input 
                              type="checkbox" 
                              checked={checklist.wa_1} 
                              onChange={() => toggleCheck("wa_1")}
                              className="mt-0.5 rounded border-gray-300 text-green-650 focus:ring-green-500 w-4 h-4 cursor-pointer" 
                          />
                          <span className={`text-[11px] leading-tight ${checklist.wa_1 ? "line-through text-gray-400 font-normal" : "text-on-surface font-semibold"}`}>
                              1. 📱 Reinstalar WhatsApp e verificar com SMS
                          </span>
                      </label>
                      <label className="flex items-start gap-2.5 cursor-pointer hover:opacity-90 select-none">
                          <input 
                              type="checkbox" 
                              checked={checklist.wa_2} 
                              onChange={() => toggleCheck("wa_2")}
                              className="mt-0.5 rounded border-gray-300 text-green-650 focus:ring-green-500 w-4 h-4 cursor-pointer" 
                          />
                          <span className={`text-[11px] leading-tight ${checklist.wa_2 ? "line-through text-gray-400 font-normal" : "text-on-surface font-semibold"}`}>
                              2. 📧 Se não conseguir: e-mail para support@whatsapp.com
                          </span>
                      </label>
                      <label className="flex items-start gap-2.5 cursor-pointer hover:opacity-90 select-none">
                          <input 
                              type="checkbox" 
                              checked={checklist.wa_3} 
                              onChange={() => toggleCheck("wa_3")}
                              className="mt-0.5 rounded border-gray-300 text-green-650 focus:ring-green-500 w-4 h-4 cursor-pointer" 
                          />
                          <span className={`text-[11px] leading-tight ${checklist.wa_3 ? "line-through text-gray-400 font-normal" : "text-on-surface font-semibold"}`}>
                              3. 📢 Avisar família e amigos por OUTRO canal
                          </span>
                      </label>
                      <label className="flex items-start gap-2.5 cursor-pointer hover:opacity-90 select-none">
                          <input 
                              type="checkbox" 
                              checked={checklist.wa_4} 
                              onChange={() => toggleCheck("wa_4")}
                              className="mt-0.5 rounded border-gray-300 text-green-650 focus:ring-green-500 w-4 h-4 cursor-pointer" 
                          />
                          <span className={`text-[11px] leading-tight ${checklist.wa_4 ? "line-through text-gray-400 font-normal" : "text-on-surface font-semibold"}`}>
                              4. 🔒 Após recuperar: ativar 2FA e desconectar dispositivos
                          </span>
                      </label>
                  </div>
              </div>

              {/* SE CLIQUEI EM LINK FALSO */}
              <div className="bg-amber-50/25 p-4 rounded-2xl border border-amber-100 flex flex-col gap-3">
                  <h4 className="font-bold text-xs text-amber-900 border-b border-amber-200 pb-1.5 flex items-center gap-1.5">
                      <span>🔗</span> SE CLIQUEI EM LINK FALSO:
                  </h4>
                  <div className="space-y-2">
                      <label className="flex items-start gap-2.5 cursor-pointer hover:opacity-90 select-none">
                          <input 
                              type="checkbox" 
                              checked={checklist.link_1} 
                              onChange={() => toggleCheck("link_1")}
                              className="mt-0.5 rounded border-gray-300 text-amber-600 focus:ring-amber-500 w-4 h-4 cursor-pointer" 
                          />
                          <span className={`text-[11px] leading-tight ${checklist.link_1 ? "line-through text-gray-400 font-normal" : "text-on-surface font-semibold"}`}>
                              1. 📴 Ativar modo avião
                          </span>
                      </label>
                      <label className="flex items-start gap-2.5 cursor-pointer hover:opacity-90 select-none">
                          <input 
                              type="checkbox" 
                              checked={checklist.link_2} 
                              onChange={() => toggleCheck("link_2")}
                              className="mt-0.5 rounded border-gray-300 text-amber-600 focus:ring-amber-500 w-4 h-4 cursor-pointer" 
                          />
                          <span className={`text-[11px] leading-tight ${checklist.link_2 ? "line-through text-gray-400 font-normal" : "text-on-surface font-semibold"}`}>
                              2. 📸 Tirar print de tudo
                          </span>
                      </label>
                      <label className="flex items-start gap-2.5 cursor-pointer hover:opacity-90 select-none">
                          <input 
                              type="checkbox" 
                              checked={checklist.link_3} 
                              onChange={() => toggleCheck("link_3")}
                              className="mt-0.5 rounded border-gray-300 text-amber-600 focus:ring-amber-500 w-4 h-4 cursor-pointer" 
                          />
                          <span className={`text-[11px] leading-tight ${checklist.link_3 ? "line-through text-gray-400 font-normal" : "text-on-surface font-semibold"}`}>
                              3. 🗑️ Desinstalar app suspeito (se instalou)
                          </span>
                      </label>
                      <label className="flex items-start gap-2.5 cursor-pointer hover:opacity-90 select-none">
                          <input 
                              type="checkbox" 
                              checked={checklist.link_4} 
                              onChange={() => toggleCheck("link_4")}
                              className="mt-0.5 rounded border-gray-300 text-amber-600 focus:ring-amber-500 w-4 h-4 cursor-pointer" 
                          />
                          <span className={`text-[11px] leading-tight ${checklist.link_4 ? "line-through text-gray-400 font-normal" : "text-on-surface font-semibold"}`}>
                              4. 🔐 Trocar TODAS as senhas (e-mail primeiro!)
                          </span>
                      </label>
                      <label className="flex items-start gap-2.5 cursor-pointer hover:opacity-90 select-none">
                          <input 
                              type="checkbox" 
                              checked={checklist.link_5} 
                              onChange={() => toggleCheck("link_5")}
                              className="mt-0.5 rounded border-gray-300 text-amber-600 focus:ring-amber-500 w-4 h-4 cursor-pointer" 
                          />
                          <span className={`text-[11px] leading-tight ${checklist.link_5 ? "line-through text-gray-400 font-normal" : "text-on-surface font-semibold"}`}>
                              5. 🔍 Fazer varredura com antivírus
                          </span>
                      </label>
                      <label className="flex items-start gap-2.5 cursor-pointer hover:opacity-90 select-none">
                          <input 
                              type="checkbox" 
                              checked={checklist.link_6} 
                              onChange={() => toggleCheck("link_6")}
                              className="mt-0.5 rounded border-gray-300 text-amber-600 focus:ring-amber-500 w-4 h-4 cursor-pointer" 
                          />
                          <span className={`text-[11px] leading-tight ${checklist.link_6 ? "line-through text-gray-400 font-normal" : "text-on-surface font-semibold"}`}>
                              6. ✅ Ativar 2FA em todas as contas
                          </span>
                      </label>
                  </div>
              </div>

              {/* SE CELLULAR ROUBADO */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex flex-col gap-3">
                  <h4 className="font-bold text-xs text-slate-900 border-b border-slate-300 pb-1.5 flex items-center gap-1.5">
                      <span>📲</span> SE MEU CELULAR FOI ROUBADO:
                  </h4>
                  <div className="space-y-2">
                      <label className="flex items-start gap-2.5 cursor-pointer hover:opacity-90 select-none">
                          <input 
                              type="checkbox" 
                              checked={checklist.cell_1} 
                              onChange={() => toggleCheck("cell_1")}
                              className="mt-0.5 rounded border-gray-300 text-slate-700 focus:ring-slate-500 w-4 h-4 cursor-pointer" 
                          />
                          <span className={`text-[11px] leading-tight ${checklist.cell_1 ? "line-through text-gray-400 font-normal" : "text-on-surface font-semibold"}`}>
                              1. 🔒 Bloquear remotamente (android.com/find ou icloud.com/find)
                          </span>
                      </label>
                      <label className="flex items-start gap-2.5 cursor-pointer hover:opacity-90 select-none">
                          <input 
                              type="checkbox" 
                              checked={checklist.cell_2} 
                              onChange={() => toggleCheck("cell_2")}
                              className="mt-0.5 rounded border-gray-300 text-slate-700 focus:ring-slate-500 w-4 h-4 cursor-pointer" 
                          />
                          <span className={`text-[11px] leading-tight ${checklist.cell_2 ? "line-through text-gray-400 font-normal" : "text-on-surface font-semibold"}`}>
                              2. 📱 Usar app Celular Seguro (celularseguro.mj.gov.br)
                          </span>
                      </label>
                      <label className="flex items-start gap-2.5 cursor-pointer hover:opacity-90 select-none">
                          <input 
                              type="checkbox" 
                              checked={checklist.cell_3} 
                              onChange={() => toggleCheck("cell_3")}
                              className="mt-0.5 rounded border-gray-300 text-slate-700 focus:ring-slate-500 w-4 h-4 cursor-pointer" 
                          />
                          <span className={`text-[11px] leading-tight ${checklist.cell_3 ? "line-through text-gray-400 font-normal" : "text-on-surface font-semibold"}`}>
                              3. 📞 Ligar para operadora e bloquear chip + IMEI
                          </span>
                      </label>
                      <label className="flex items-start gap-2.5 cursor-pointer hover:opacity-90 select-none">
                          <input 
                              type="checkbox" 
                              checked={checklist.cell_4} 
                              onChange={() => toggleCheck("cell_4")}
                              className="mt-0.5 rounded border-gray-300 text-slate-700 focus:ring-slate-500 w-4 h-4 cursor-pointer" 
                          />
                          <span className={`text-[11px] leading-tight ${checklist.cell_4 ? "line-through text-gray-400 font-normal" : "text-on-surface font-semibold"}`}>
                              4. 🏦 Ligar para TODOS os bancos e bloquear contas
                          </span>
                      </label>
                      <label className="flex items-start gap-2.5 cursor-pointer hover:opacity-90 select-none">
                          <input 
                              type="checkbox" 
                              checked={checklist.cell_5} 
                              onChange={() => toggleCheck("cell_5")}
                              className="mt-0.5 rounded border-gray-300 text-slate-700 focus:ring-slate-500 w-4 h-4 cursor-pointer" 
                          />
                          <span className={`text-[11px] leading-tight ${checklist.cell_5 ? "line-through text-gray-400 font-normal" : "text-on-surface font-semibold"}`}>
                              5. 🚔 Registrar B.O. online
                          </span>
                      </label>
                      <label className="flex items-start gap-2.5 cursor-pointer hover:opacity-90 select-none">
                          <input 
                              type="checkbox" 
                              checked={checklist.cell_6} 
                              onChange={() => toggleCheck("cell_6")}
                              className="mt-0.5 rounded border-gray-300 text-slate-700 focus:ring-slate-500 w-4 h-4 cursor-pointer" 
                          />
                          <span className={`text-[11px] leading-tight ${checklist.cell_6 ? "line-through text-gray-400 font-normal" : "text-on-surface font-semibold"}`}>
                              6. 🔐 Trocar senhas de todas as contas
                          </span>
                      </label>
                      <label className="flex items-start gap-2.5 cursor-pointer hover:opacity-90 select-none">
                          <input 
                              type="checkbox" 
                              checked={checklist.cell_7} 
                              onChange={() => toggleCheck("cell_7")}
                              className="mt-0.5 rounded border-gray-300 text-slate-700 focus:ring-slate-500 w-4 h-4 cursor-pointer" 
                          />
                          <span className={`text-[11px] leading-tight ${checklist.cell_7 ? "line-through text-gray-400 font-normal" : "text-on-surface font-semibold"}`}>
                              7. 📢 Avisar família e amigos
                          </span>
                      </label>
                  </div>
              </div>
          </div>
      </div>
    </div>
  );
};

export const SeusDireitos: React.FC = () => (
    <div className="flex flex-col gap-6 text-xs mt-8 mb-12">
      <div className="flex flex-col gap-2">
          <div className="bg-gray-800 text-white inline-block px-3 py-1 rounded-full text-[10px] font-bold self-start w-auto tracking-wider mb-2">DIREITOS</div>
          <h3 className="font-display font-black text-xl text-on-surface leading-tight uppercase flex items-center gap-2">
              <span>⚖️</span> SEUS DIREITOS COMO VÍTIMA DE GOLPE
          </h3>
      </div>
      
      <div className="space-y-4 text-on-surface-variant leading-relaxed">
          <div className="bg-white p-5 rounded-2xl border border-outline-variant shadow-sm">
              <strong className="block text-sm text-primary mb-2">O QUE A LEI DIZ:</strong>
              <p className="text-[11px] text-on-surface-variant">
                  O CDC (Código de Defesa do Consumidor) e a jurisprudência consolidada do STJ (Súmula 479) estabelecem que os bancos têm <strong>responsabilidade objetiva</strong> por fraudes e delitos praticados por terceiros no âmbito de operações bancárias (fortuito interno). Se o banco cooperou por omissão, demorou para acionar o MED, não ativou o bloqueio preventivo a tempo ou falhou em seus mecanismos de segurança cibernética, ele pode ser condenado a devolver o valor integral, além de poder ser obrigado a pagar indenizações decorrentes de danos morais.
              </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-outline-variant shadow-sm overflow-x-auto">
              <h4 className="font-bold text-xs text-primary mb-3 uppercase tracking-wider">Quando o banco é obrigado a devolver</h4>
              <table className="w-full text-left border-collapse text-[11px]">
                  <thead>
                      <tr className="border-b border-outline-variant text-on-surface-variant font-bold text-[10px] uppercase">
                          <th className="py-2 pr-3">Situação</th>
                          <th className="py-2 pl-3">Responsabilidade do Banco</th>
                      </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/50 text-on-surface font-medium">
                      <tr className="hover:bg-slate-50 transition-colors">
                          <td className="py-2.5 pr-3 text-red-750 font-bold">Banco demorou para acionar o MED</td>
                          <td className="py-2.5 pl-3">Banco pode ser responsabilizado por negligência na retenção do saldo fraudulento.</td>
                      </tr>
                      <tr className="hover:bg-slate-50 transition-colors">
                          <td className="py-2.5 pr-3 text-red-750 font-bold">Falha no sistema de segurança do banco</td>
                          <td className="py-2.5 pl-3">Banco deve devolver o valor quando autoriza transações completamente fora do perfil ou limites do cliente.</td>
                      </tr>
                      <tr className="hover:bg-slate-50 transition-colors">
                          <td className="py-2.5 pr-3 text-red-755 font-bold">Cartão clonado sem culpa do cliente</td>
                          <td className="py-2.5 pl-3">Banco deve estornar integralmente as compras contestadas e as respectivas taxas.</td>
                      </tr>
                      <tr className="hover:bg-slate-50 transition-colors">
                          <td className="py-2.5 pr-3 text-red-755 font-bold">Transação não reconhecida no cartão</td>
                          <td className="py-2.5 pl-3">Banco deve contestar junto à bandeira de pagamentos de forma transparente e célere.</td>
                      </tr>
                      <tr className="hover:bg-slate-50 transition-colors">
                          <td className="py-2.5 pr-3 text-red-755 font-bold">Golpe sofisticado com engenharia social</td>
                          <td className="py-2.5 pl-3">Depende do caso — jurisprudência nacional vem evoluindo de forma constante a favor do consumidor sob a tese de fortuito interno.</td>
                      </tr>
                  </tbody>
              </table>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-outline-variant shadow-sm overflow-x-auto">
              <h4 className="font-bold text-xs text-primary mb-3 uppercase tracking-wider">Se o banco negar a devolução, faça nesta ordem:</h4>
              <table className="w-full text-left border-collapse text-[11px]">
                  <thead>
                      <tr className="border-b border-outline-variant text-[10px] text-on-surface-variant font-bold uppercase">
                          <th className="py-2 pr-2 w-16">Passo</th>
                          <th className="py-2 px-3">Ação Esperada</th>
                          <th className="py-2 pl-2">Prazo de Resposta</th>
                      </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/50 text-on-surface font-medium text-[11px]">
                      <tr>
                          <td className="py-3 pr-2 text-center font-bold">1️⃣</td>
                          <td className="py-3 px-3"><strong>Registre reclamação no consumidor.gov.br</strong><br/><span className="text-on-surface-variant text-[10px]">Intermediação direta e rápida monitorada pelo Governo Federal.</span></td>
                          <td className="py-3 pl-2 font-bold text-red-755">Banco tem 10 dias para responder</td>
                      </tr>
                      <tr>
                          <td className="py-3 pr-2 text-center font-bold">2️⃣</td>
                          <td className="py-3 px-3"><strong>Registre reclamação no Banco Central (bcb.gov.br)</strong><br/><span className="text-on-surface-variant text-[10px]">Formaliza a queixa regulatória, criando pressão no compliance da instituição.</span></td>
                          <td className="py-3 pl-2 font-bold text-slate-800">Formaliza a queixa regulatória</td>
                      </tr>
                      <tr>
                          <td className="py-3 pr-2 text-center font-bold">3️⃣</td>
                          <td className="py-3 px-3"><strong>Procure o Procon do seu estado</strong><br/><span className="text-on-surface-variant text-[10px]">Conciliação prévia administrativa e mediação gratuita das queixas.</span></td>
                          <td className="py-3 pl-2 font-bold text-slate-800">Mediação gratuita</td>
                      </tr>
                      <tr>
                          <td className="py-3 pr-2 text-center font-bold">4️⃣</td>
                          <td className="py-3 px-3"><strong>Juizado Especial (pequenas causas)</strong><br/><span className="text-on-surface-variant text-[10px]">Rito sumaríssimo gratuito para prejuízos de até 20 salários mínimos, onde não se precisa de contratatante de advocacia.</span></td>
                          <td className="py-3 pl-2 font-bold text-slate-800">Até 20 salários mínimos, não precisa de advogado</td>
                      </tr>
                      <tr>
                          <td className="py-3 pr-2 text-center font-bold">5️⃣</td>
                          <td className="py-3 px-3"><strong>Consulte um advogado especializado em direito digital</strong><br/><span className="text-on-surface-variant text-[10px]">Mecanismo ideal para valores substanciais, permitindo maior aprofundamento técnico.</span></td>
                          <td className="py-3 pl-2 font-bold text-slate-800">Para valores maiores</td>
                      </tr>
                  </tbody>
              </table>
          </div>

          <div className="bg-[#FAF9F6] p-5 rounded-2xl border border-outline-variant shadow-sm">
              <h4 className="font-bold text-sm text-primary mb-3 flex items-center gap-2">
                  <span>📌</span> DOCUMENTOS QUE VOCÊ VAI PRECISAR:
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[11px]">
                  <div className="bg-white p-3 rounded-xl border border-gray-150">
                      <strong>B.O. registrado:</strong>
                      <p className="text-on-surface-variant text-[10px] mt-1">Prova peremptória e formal do crime cometido.</p>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-gray-150">
                      <strong>Protocolo de contestação no banco:</strong>
                      <p className="text-on-surface-variant text-[10px] mt-1">Prova incondicional de que você tentou resolver de boa-fé administrativamente.</p>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-gray-150">
                      <strong>Prints das conversas com o golpista:</strong>
                      <p className="text-on-surface-variant text-[10px] mt-1">Histórico completo demonstrando o engodo e o artifício para ludibriar.</p>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-gray-150">
                      <strong>Comprovantes das transações:</strong>
                      <p className="text-on-surface-variant text-[10px] mt-1">Documentos em PDF que atestam a materialidade e a extensão do desfalque.</p>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-gray-150 col-span-1 md:col-span-2">
                      <strong>Protocolos de reclamação (consumidor.gov.br, BC, Procon):</strong>
                      <p className="text-on-surface-variant text-[10px] mt-1">Evidências complementares de que foram dadas chances para a instituição de crédito resolver extrajudicialmente.</p>
                  </div>
              </div>
          </div>
      </div>
    </div>
);

export const SecaoEmocional: React.FC = () => (
    <div className="flex flex-col gap-6 text-xs mt-8 mb-12">
      <div className="flex flex-col gap-2">
          <div className="bg-red-100 text-red-800 inline-block px-3 py-1 rounded-full text-[10px] font-bold self-start w-auto tracking-wider mb-2">APOIO EMOCIONAL</div>
          <h3 className="font-display font-black text-xl text-on-surface leading-tight uppercase flex items-center gap-2">
              <span>❤️</span> SEÇÃO EMOCIONAL — DEPOIS DO GOLPE
          </h3>
          <p className="text-sm text-on-surface-variant leading-relaxed">
              Cuide de você também. Ser vítima de golpe não é apenas perder dinheiro. É uma experiência emocionalmente devastadora. Pesquisas mostram que vítimas de fraude digital podem apresentar sentimentos semelhantes aos de vítimas de outros crimes: vergonha, raiva, medo, ansiedade e perda de confiança.
          </p>
      </div>

      <div className="space-y-4 text-on-surface-variant leading-relaxed">
         <div className="bg-white p-5 rounded-2xl border border-outline-variant shadow-sm">
              <h4 className="font-bold text-xs text-primary mb-3 uppercase tracking-wider">O que muitas vítimas sentem e o que saber sobre isso:</h4>
              <div className="space-y-3">
                  <div className="flex gap-3 items-start border-b pb-2.5 border-gray-100">
                      <span className="text-lg">😔</span>
                      <div>
                          <strong className="text-[11px] text-red-950 block">Vergonha</strong>
                          <p className="text-[10px] text-on-surface-variant">Golpistas são profissionais. Eles enganam milhares de pessoas todos os dias. Não é sua culpa caírem em técnicas aplicadas sob tanta pressão e velocidade.</p>
                      </div>
                  </div>
                  <div className="flex gap-3 items-start border-b pb-2.5 border-gray-100">
                      <span className="text-lg">😡</span>
                      <div>
                          <strong className="text-[11px] text-red-950 block">Raiva</strong>
                          <p className="text-[10px] text-on-surface-variant">É normal. Canalize essa energia de forma focada para tomar as providências administrativas e protetivas corretas no seu tempo.</p>
                      </div>
                  </div>
                  <div className="flex gap-3 items-start border-b pb-2.5 border-gray-100">
                      <span className="text-lg">😰</span>
                      <div>
                          <strong className="text-[11px] text-red-950 block">Ansiedade</strong>
                          <p className="text-[10px] text-on-surface-variant">Depois de cair em golpe, é comum ficar com sobressalto ou sob desconfiança crônica. Com o tempo isso passa. Siga os protocolos de segurança deste manual.</p>
                      </div>
                  </div>
                  <div className="flex gap-3 items-start border-b pb-2.5 border-gray-100">
                      <span className="text-lg">😢</span>
                      <div>
                          <strong className="text-[11px] text-red-950 block">Culpa</strong>
                          <p className="text-[10px] text-on-surface-variant">Você não é o criminoso. Você é a vítima. A culpa é exclusiva e inquestionável de quem aplica a má-fé e a fraude.</p>
                      </div>
                  </div>
                  <div className="flex gap-3 items-start">
                      <span className="text-lg">🤐</span>
                      <div>
                          <strong className="text-[11px] text-red-950 block">Medo de contar</strong>
                          <p className="text-[10px] text-on-surface-variant">Esconder o golpe das pessoas mais próximas só prolonga e piora o fardo. Falar de modo sóbrio é o primeiro passo terapêutico para se proteger e proteger outros em seu redor.</p>
                      </div>
                  </div>
              </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-outline-variant shadow-sm overflow-x-auto">
              <h4 className="font-bold text-xs text-primary mb-3 uppercase tracking-wider">O que NÃO fazer após cair em um golpe para preservar suas garantias:</h4>
              <table className="w-full text-left border-collapse text-[11px]">
                  <thead>
                      <tr className="border-b border-outline-variant text-[10px] text-on-surface-variant font-bold uppercase">
                          <th className="py-2 pr-3 text-red-700">❌ NÃO faça</th>
                          <th className="py-2 pl-3 text-green-700">✅ Faça em vez disso</th>
                      </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/50 text-on-surface font-medium">
                      <tr>
                          <td className="py-3 pr-3 text-on-surface-variant">Esconder o ocorrido da família mais próxima por puro vexame.</td>
                          <td className="py-3 pl-3 font-semibold text-slate-800">Conte imediatamente — eles também podem virar alvos secundários dos mesmos agentes criminosos.</td>
                      </tr>
                      <tr>
                          <td className="py-3 pr-3 text-on-surface-variant">Ficar paralisado ou abster-se de denunciar o crime por vergonha.</td>
                          <td className="py-3 pl-3 font-semibold text-slate-800">Denuncie — seu Boletim de Ocorrência oficial ajuda a registrar padrões para desarticular os meliantes.</td>
                      </tr>
                      <tr>
                          <td className="py-3 pr-3 text-on-surface-variant">Desistir da contestação alegando que foi "um montante insignificante".</td>
                          <td className="py-3 pl-3 font-semibold text-slate-800">Registre mesmo assim — os dados das contas laranjas ajudam a salvar outras dezenas de cidadãos.</td>
                      </tr>
                      <tr>
                          <td className="py-3 pr-3 text-on-surface-variant">Ficar batendo boca ou insistindo em "resolver sozinho" com o golpista.</td>
                          <td className="py-3 pl-3 font-semibold text-slate-800">Corte TODO o contato com o criminoso, as conversas após o golpe consumado servem apenas para angariar mais desculpas.</td>
                      </tr>
                      <tr>
                          <td className="py-3 pr-3 text-on-surface-variant">Ficar remoendo o erro ou autopunindo-se severamente de forma incessante.</td>
                          <td className="py-3 pl-3 font-semibold text-slate-800">Lembre-se: milhões de brasileiros altamente qualificados caem em armadilhas de engenharia social anualmente.</td>
                      </tr>
                  </tbody>
              </table>
          </div>

          <div className="bg-amber-50/50 border border-dashed border-amber-200 p-6 rounded-2xl my-6">
              <h4 className="font-bold text-sm text-amber-900 mb-3 flex items-center gap-2">💬 Uma mensagem para você:</h4>
              <blockquote className="text-[11.5px] italic text-slate-800 leading-relaxed font-semibold whitespace-pre-line">
                  "Se você está lendo isto porque caiu em um golpe, saiba:

                  Você não é tolo. Você não é ingênuo. Você é humano.

                  Golpistas estudam exaustivamente o comportamento humano sob pressão. Eles usam tecnologia de ponta, manipulação psicológica deliberada e gatilhos de emoção pura para enganar em segundos. Seus golpes são cruéis e funcionam de forma sistemática contra médicos, engenheiros, professores, advogados, jovens e idosos de todo o país. Ninguém de fato está imune.

                  O que importa agora é a sua reação imediata. Você reagiu de verdade. Você está lendo esses caminhos protetivos. Você está tomando as providências lógicas, acionando barreiras e protegendo quem você mais ama.

                  Não se isole. Conte de forma humilde o que ocorreu. Cada pessoa do seu círculo que ouve a sua história é uma pessoa a menos a cair nas garras do mesmo golpista.

                  A vergonha silenciosa é o maior escudo e a arma final do golpista. Não conceda esse troféu a ele."
              </blockquote>
          </div>
      </div>
    </div>
);

export const PaginaFinal: React.FC = () => {
  return (
    <div className="flex flex-col gap-6 text-xs mt-8 mb-12">
      <div className="flex flex-col gap-2">
          <div className="bg-gray-800 text-white inline-block px-3 py-1 rounded-full text-[10px] font-bold self-start w-auto tracking-wider mb-2">RESUMO & CTA</div>
          <h3 className="font-display font-black text-xl text-on-surface leading-tight uppercase flex items-center gap-2">
              <span>📋</span> PÁGINA FINAL — RESUMO & CTA
          </h3>
      </div>

      <div className="bg-white p-6 rounded-3xl border border-outline-variant shadow-lg relative overflow-hidden flex flex-col gap-5">
          <h4 className="font-bold text-sm text-primary uppercase tracking-wider">As 7 Regras de Emergência:</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-205 flex items-start gap-2.5">
                  <span className="text-sm font-bold text-primary">⚡</span>
                  <p className="text-[11px] text-slate-900">
                      <strong>1. MED imediato:</strong> Nos primeiros 30 minutos pós-pix, conteste na transação pelo app e ligue para seu banco exigindo o MED.
                  </p>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-205 flex items-start gap-2.5">
                  <span className="text-sm font-bold text-primary">⚡</span>
                  <p className="text-[11px] text-slate-900">
                      <strong>2. Provas frias:</strong> Congele a cena recolhendo e arquivando TODAS as evidências antes de bloquear ou denunciar.
                  </p>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-205 flex items-start gap-2.5">
                  <span className="text-sm font-bold text-primary">⚡</span>
                  <p className="text-[11px] text-slate-900">
                      <strong>3. Registre B.O.:</strong> Faça o boletim de ocorrência eletrônico — sempre, independente da quantia de prejuízo.
                  </p>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-205 flex items-start gap-2.5">
                  <span className="text-sm font-bold text-primary">⚡</span>
                  <p className="text-[11px] text-slate-900">
                      <strong>4. Redes sociais:</strong> Divulgue um comunicado sóbrio de imediato para sua família, redes e grupos do WhatsApp.
                  </p>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-205 flex items-start gap-2.5">
                  <span className="text-sm font-bold text-primary">⚡</span>
                  <p className="text-[11px] text-slate-900">
                      <strong>5. Resete logins:</strong> Troque as senhas mestre e remova conexões ativas nas suas contas principais de imediato.
                  </p>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-205 flex items-start gap-2.5">
                  <span className="text-sm font-bold text-primary">⚡</span>
                  <p className="text-[11px] text-slate-900">
                      <strong>6. Dupla camada:</strong> Ative autenticação 2FA por chaves ou geradores de código em todos os seus serviços principais.
                  </p>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-205 flex items-start gap-2.5 col-span-1 md:col-span-2">
                  <span className="text-sm font-bold text-primary">⚡</span>
                  <p className="text-[11px] text-slate-900">
                      <strong>7. Autoacolhimento:</strong> Não alimente vergonhas nem constrangimento infundados. Você é o verdadeiro lesado, não o articulador.
                  </p>
              </div>
          </div>

          <div className="bg-red-50 text-red-900 border border-red-200 p-4 rounded-xl text-center font-bold text-[11px] uppercase tracking-wide">
              🔴 "Os primeiros 30 minutos podem ser a diferença entre perder tudo e recuperar tudo."
          </div>

          <div className="text-center font-medium mt-2 border-t border-slate-100 pt-5 flex flex-col items-center gap-2.5 text-slate-700">
              <span className="text-2xl">🤝</span>
              <p className="max-w-md text-[11.5px] italic text-gray-800">
                  "Se este manual ajudou você ou desarmou um golpe em curso, imagine de fato quantas vidas e economias ele pode orientar e salvar. Compartilhe com quem você ama."
              </p>
          </div>
      </div>
    </div>
  );
};
