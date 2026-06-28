// COMPONENTS.JS - Renderizadores de componentes da interface (IHC/IHD)

/**
 * Cria a estrutura de um card do catálogo visual (US02)
 * @param {Object} item - Dados do resíduo do arquivo JSON
 * @returns {HTMLElement} - Elemento de card estruturado
 */
function createCatalogCard(item) {
  const card = document.createElement('div');
  card.className = 'catalog-card';
  card.setAttribute('tabindex', '0');
  card.setAttribute('role', 'button');
  card.setAttribute('aria-label', `Saber mais sobre reciclagem de ${item.nome}`);
  
  card.innerHTML = `
    <div class="catalog-icon">${item.icone}</div>
    <h3>${item.nome}</h3>
    <p>${item.descricao}</p>
    <div class="catalog-card-footer">
      <span>Ver riscos e impacto</span>
      <span>➔</span>
    </div>
  `;
  
  // Evento de clique para abrir detalhes
  card.addEventListener('click', () => openItemDetailModal(item));
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openItemDetailModal(item);
    }
  });
  
  return card;
}

/**
 * Abre o modal de detalhamento do resíduo eletrônico com foco em redução de carga cognitiva
 * @param {Object} item - Dados do resíduo
 */
function openItemDetailModal(item) {
  const modal = document.getElementById('detail-modal');
  const content = document.getElementById('detail-modal-body');
  
  if (!modal || !content) return;
  
  content.innerHTML = `
    <div class="detail-title-row">
      <span class="catalog-icon" style="margin-bottom: 0;">${item.icone}</span>
      <div>
        <h2 style="margin: 0; font-size: var(--text-xl);">${item.nome}</h2>
        <span style="font-size: var(--text-xs); color: var(--slate-400); font-weight: 600;">
          Nome técnico: ${item.nome_tecnico}
        </span>
      </div>
    </div>
    
    <div class="detail-section-title">⚠️ Riscos à Saúde e Meio Ambiente</div>
    <div class="detail-block danger">
      <p><strong>Por que não jogar no lixo comum:</strong> ${item.perigos}</p>
    </div>
    
    <div class="detail-section-title">🌿 Impacto Positivo da Reciclagem (IHD)</div>
    <div class="detail-block success">
      <p><strong>Seu impacto:</strong> ${item.analogia_impacto}</p>
    </div>

    <div class="detail-section-title">💡 Como preparar para descarte correto</div>
    <div class="detail-block">
      <p>${item.dica_descarte}</p>
    </div>

    <div class="detail-section-title">🔄 Plástico Comum vs. Eletrônico</div>
    <div class="detail-block" style="border-left-color: var(--blue-500);">
      <p>${item.comparativo_ciclo}</p>
    </div>
  `;
  
  modal.classList.add('active');
  document.body.style.overflow = 'hidden'; // impede scroll de fundo
  
  // Acessibilidade: mover foco para o botão de fechar modal
  const closeBtn = modal.querySelector('.detail-close');
  if (closeBtn) {
    closeBtn.focus();
  }
}

/**
 * Cria a estrutura de um card de ecoponto (US01, US03)
 * @param {Object} eco - Dados do ecoponto
 * @param {Boolean} isOpen - Indica se o local está aberto atualmente
 * @param {String} statusMessage - Mensagem descritiva de status (ex: "Aberto até 18:00")
 * @param {Array} allCategories - Lista de todos os resíduos recicláveis cadastrados para tradução
 * @returns {HTMLElement} - Elemento de card estruturado
 */
function createEcopointCard(eco, isOpen, statusMessage, allCategories) {
  const card = document.createElement('div');
  card.className = 'result-card';
  card.setAttribute('data-id', eco.id);
  
  const badgeClass = isOpen ? 'badge-open' : 'badge-closed';
  const badgeText = isOpen ? 'ABERTO AGORA' : 'FECHADO AGORA';
  
  // Traduzir os IDs de resíduos aceitos para nomes legíveis
  const acceptedNames = eco.residuos_aceitos.map(id => {
    const item = allCategories.find(c => c.id === id);
    return item ? `${item.icone} ${item.nome}` : id;
  }).join(', ');

  card.innerHTML = `
    <div class="result-title">
      <span>${eco.nome}</span>
      <span class="badge ${badgeClass}">${badgeText}</span>
    </div>
    <div class="result-address" role="text">
      ${eco.endereco}
    </div>
    <div class="result-meta">
      <span>⏱️ <strong>Horário:</strong> ${eco.funcionamento_texto} (${statusMessage})</span>
      <span>📞 <strong>Telefone:</strong> ${eco.telefone}</span>
      <span style="width: 100%;">📥 <strong>Aceita:</strong> ${acceptedNames}</span>
    </div>
    <div class="result-actions">
      <button class="btn-primary btn-sm btn-route" onclick="focusOnMap('${eco.id}', ${eco.coordenadas.lat}, ${eco.coordenadas.lng})">
        📍 Ver no Mapa
      </button>
      <button class="btn-secondary btn-sm btn-audio-address" aria-label="Ouvir endereço do ecoponto ${eco.nome}">
        🔊 Ouvir Endereço
      </button>
      <a href="tel:${eco.telefone.replace(/[^\d]/g, '')}" class="btn btn-outline btn-sm" style="display: inline-flex; align-items: center; justify-content: center; font-size: var(--text-sm); padding: 0.5rem 1rem; border-radius: var(--rounded-md); border: 2px solid var(--green-600); margin: 0;">
        📞 Ligar
      </a>
    </div>
  `;
  
  // Acessibilidade: Leitura por voz (Dona Lurdes)
  const audioBtn = card.querySelector('.btn-audio-address');
  audioBtn.addEventListener('click', () => {
    speakText(`Ecoponto: ${eco.nome}. Endereço: ${eco.endereco}. Funcionamento: ${eco.funcionamento_texto}`);
  });
  
  return card;
}

/**
 * Função de Text-to-Speech nativa para acessibilidade
 * @param {String} text - Texto a ser narrado
 */
function speakText(text) {
  if ('speechSynthesis' in window) {
    // Parar leituras anteriores em andamento
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'pt-BR';
    utterance.rate = 1.0;
    
    window.speechSynthesis.speak(utterance);
  } else {
    showToast('A leitura de tela não é suportada neste navegador.');
  }
}

/**
 * Gera um gráfico de barras SVG dinâmico e responsivo (US05 - IHD)
 * @param {String} containerId - ID do elemento onde o gráfico será renderizado
 * @param {Array} data - Lista de objetos com { label: String, value: Number }
 * @param {String} valueSuffix - Sufixo do valor (ex: "kg", "t")
 */
function renderSVGChart(containerId, data, valueSuffix = "kg") {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  container.innerHTML = '';
  
  const width = 500;
  const height = 250;
  const paddingLeft = 55;
  const paddingRight = 20;
  const paddingTop = 30;
  const paddingBottom = 40;
  
  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;
  
  const maxVal = Math.max(...data.map(d => d.value)) * 1.15 || 100;
  
  // Construir SVG
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
  svg.setAttribute('class', 'svg-chart');
  
  // Grid Lines horizontais e rótulos do eixo Y
  const gridCount = 4;
  for (let i = 0; i <= gridCount; i++) {
    const yVal = (maxVal / gridCount) * i;
    const yPos = chartHeight + paddingTop - (chartHeight * (yVal / maxVal));
    
    // Linha
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', paddingLeft);
    line.setAttribute('y1', yPos);
    line.setAttribute('x2', width - paddingRight);
    line.setAttribute('y2', yPos);
    line.setAttribute('class', i === 0 ? 'chart-axis-line' : 'chart-grid-line');
    svg.appendChild(line);
    
    // Rótulo Y
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('x', paddingLeft - 8);
    text.setAttribute('y', yPos + 4);
    text.setAttribute('text-anchor', 'end');
    text.setAttribute('class', 'chart-label-text');
    text.textContent = Math.round(yVal) + valueSuffix;
    svg.appendChild(text);
  }
  
  // Renderizar Barras
  const barSpacing = 20;
  const barWidth = (chartWidth - (barSpacing * (data.length - 1))) / data.length;
  
  data.forEach((d, index) => {
    const xPos = paddingLeft + (index * (barWidth + barSpacing));
    const barHeight = chartHeight * (d.value / maxVal);
    const yPos = chartHeight + paddingTop - barHeight;
    
    // Retângulo da barra
    const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    rect.setAttribute('x', xPos);
    rect.setAttribute('y', yPos);
    rect.setAttribute('width', barWidth);
    rect.setAttribute('height', barHeight);
    rect.setAttribute('class', 'bar-rect');
    rect.setAttribute('rx', '4'); // Arredondado suave
    
    // Efeito de animação ao carregar
    const animate = document.createElementNS('http://www.w3.org/2000/svg', 'animate');
    animate.setAttribute('attributeName', 'height');
    animate.setAttribute('from', '0');
    animate.setAttribute('to', barHeight);
    animate.setAttribute('dur', '0.6s');
    animate.setAttribute('fill', 'freeze');
    rect.appendChild(animate);
    
    const animateY = document.createElementNS('http://www.w3.org/2000/svg', 'animate');
    animateY.setAttribute('attributeName', 'y');
    animateY.setAttribute('from', chartHeight + paddingTop);
    animateY.setAttribute('to', yPos);
    animateY.setAttribute('dur', '0.6s');
    animateY.setAttribute('fill', 'freeze');
    rect.appendChild(animateY);
    
    svg.appendChild(rect);
    
    // Rótulo da Barra (Valor acima da barra)
    const valText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    valText.setAttribute('x', xPos + barWidth / 2);
    valText.setAttribute('y', yPos - 6);
    valText.setAttribute('text-anchor', 'middle');
    valText.setAttribute('class', 'chart-label-text');
    valText.setAttribute('style', 'font-weight: 700; fill: var(--green-800);');
    valText.textContent = d.value;
    svg.appendChild(valText);
    
    // Rótulo X (Nome/Mês abaixo da barra)
    const labelText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    labelText.setAttribute('x', xPos + barWidth / 2);
    labelText.setAttribute('y', chartHeight + paddingTop + 20);
    labelText.setAttribute('text-anchor', 'middle');
    labelText.setAttribute('class', 'chart-label-text');
    labelText.textContent = d.label;
    svg.appendChild(labelText);
  });
  
  // Linha do eixo X principal
  const xAxis = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  xAxis.setAttribute('x1', paddingLeft);
  xAxis.setAttribute('y1', chartHeight + paddingTop);
  xAxis.setAttribute('x2', width - paddingRight);
  xAxis.setAttribute('y2', chartHeight + paddingTop);
  xAxis.setAttribute('class', 'chart-axis-line');
  svg.appendChild(xAxis);
  
  container.appendChild(svg);
}
