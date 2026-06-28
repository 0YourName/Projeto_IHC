// MAIN.JS - Lógica principal e interatividade (IHC/IHD)

// Variáveis Globais de Estado
let reciclavelsData = [];
let ecopontosData = [];
let mapInstance = null;
let mapMarkers = {};
let activeFilters = {
  searchQuery: '',
  abertoAgora: false,
  abertoApos16h: false
};

// Carga Inicial
document.addEventListener('DOMContentLoaded', async () => {
  try {
    // Carregar dados
    const [reciclavelsRes, ecopontosRes] = await Promise.all([
      fetch('./data/reciclavels.json'),
      fetch('./data/ecopontos.json')
    ]);
    
    reciclavelsData = await reciclavelsRes.json();
    ecopontosData = await ecopontosRes.json();
    
    // Inicializar Componentes da Interface
    initCatalog();
    initMap();
    initFilters();
    initSpeechRecognition();
    initSimulator();
    initSharing();
    
    // Executar busca inicial (mostrar tudo)
    filterAndRenderEcopoints();
    
    // Gráficos do Dashboard de Impacto da Cidade (Dados Históricos Simulados)
    renderCityDashboardCharts();
    
  } catch (error) {
    console.error("Erro ao carregar dados do projeto:", error);
    showToast("Erro ao carregar dados. Verifique o servidor local.");
  }
});

/* ==========================================================================
   1. CATÁLOGO VISUAL DE RESÍDUOS (US02)
   ========================================================================== */
function initCatalog() {
  const catalogGrid = document.getElementById('catalog-grid');
  if (!catalogGrid) return;
  
  catalogGrid.innerHTML = '';
  reciclavelsData.forEach(item => {
    const card = createCatalogCard(item);
    catalogGrid.appendChild(card);
  });
  
  // Lógica para fechar o modal
  const modal = document.getElementById('detail-modal');
  const closeBtn = document.querySelector('.detail-close');
  if (modal && closeBtn) {
    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    
    // Fechar com ESC para acessibilidade
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
      }
    });
  }
}

function closeModal() {
  const modal = document.getElementById('detail-modal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

/* ==========================================================================
   2. MAPA INTERATIVO (Leaflet.js CDN)
   ========================================================================== */
function initMap() {
  const mapContainer = document.getElementById('map-container');
  if (!mapContainer) return;
  
  // Coordenadas centrais padrão (Rio de Janeiro)
  const defaultLat = -22.9234;
  const defaultLng = -43.2356;
  
  try {
    // Configurar mapa Leaflet
    if (typeof L !== 'undefined') {
      mapInstance = L.map('map-container').setView([defaultLat, defaultLng], 12);
      
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(mapInstance);
      
      // Gerar marcadores
      updateMapMarkers(ecopontosData);
    } else {
      mapContainer.innerHTML = `
        <div style="padding: 2rem; text-align: center; color: var(--slate-600);">
          <p>⚠️ O serviço de mapas Leaflet está offline ou falhou ao carregar.</p>
          <p>Mas você ainda pode usar a lista estática e a busca por texto abaixo!</p>
        </div>
      `;
    }
  } catch (err) {
    console.error("Falha ao inicializar o mapa Leaflet:", err);
  }
}

function updateMapMarkers(ecopontosList) {
  if (!mapInstance || typeof L === 'undefined') return;
  
  // Limpar marcadores anteriores
  Object.values(mapMarkers).forEach(marker => mapInstance.removeLayer(marker));
  mapMarkers = {};
  
  // Ícone verde customizado para ecopontos abertos e vermelho para fechados
  const greenIcon = L.icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  });
  
  const redIcon = L.icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  });

  ecopontosList.forEach(eco => {
    const status = getEcopointTimeStatus(eco);
    const marker = L.marker([eco.coordenadas.lat, eco.coordenadas.lng], {
      icon: status.isOpen ? greenIcon : redIcon
    }).addTo(mapInstance);
    
    // Popup interativo simplificado
    const badgeClass = status.isOpen ? 'badge-open' : 'badge-closed';
    const badgeText = status.isOpen ? 'ABERTO' : 'FECHADO';
    
    marker.bindPopup(`
      <div style="font-family: var(--font-sans);">
        <h3 style="margin: 0; color: var(--slate-900); font-weight: 700;">${eco.nome}</h3>
        <span class="badge ${badgeClass}" style="margin: 4px 0 8px 0; font-size: 10px;">${badgeText}</span>
        <p style="font-size: 12px; color: var(--slate-600); margin: 0 0 8px 0;">${eco.endereco}</p>
        <button onclick="speakText('${eco.nome}. Endereço: ${eco.endereco}')" style="font-size: 11px; padding: 4px 8px; background-color: var(--green-50); border: 1px solid var(--green-300); border-radius: 4px; color: var(--green-800); cursor: pointer;">
          🔊 Ouvir Endereço
        </button>
      </div>
    `);
    
    mapMarkers[eco.id] = marker;
  });
}

// Foco suave no mapa quando seleciona Ecoponto da Lista
window.focusOnMap = function(id, lat, lng) {
  if (mapInstance && mapMarkers[id]) {
    mapInstance.setView([lat, lng], 16);
    mapMarkers[id].openPopup();
    
    // Scroll suave até o container do mapa para feedback imediato
    document.getElementById('map-section').scrollIntoView({ behavior: 'smooth' });
  }
};

/* ==========================================================================
   3. HORÁRIO E FUNCIONAMENTO (US03 - Carlos)
   ========================================================================== */
function getEcopointTimeStatus(eco, testDate = new Date()) {
  const day = testDate.getDay(); // 0 = Domingo, 1-5 = Segunda a Sexta, 6 = Sábado
  const currentHours = testDate.getHours();
  const currentMinutes = testDate.getMinutes();
  const currentTimeInMins = currentHours * 60 + currentMinutes;
  
  let rule = null;
  if (day >= 1 && day <= 5) {
    rule = eco.regras_horario.dias_uteis;
  } else if (day === 6) {
    rule = eco.regras_horario.sabado;
  } else if (day === 0) {
    rule = eco.regras_horario.domingo;
  }
  
  if (!rule) {
    return { isOpen: false, message: "Fechado hoje" };
  }
  
  const [openH, openM] = rule.abertura.split(':').map(Number);
  const [closeH, closeM] = rule.fechamento.split(':').map(Number);
  
  const openTimeInMins = openH * 60 + openM;
  const closeTimeInMins = closeH * 60 + closeM;
  
  if (currentTimeInMins >= openTimeInMins && currentTimeInMins < closeTimeInMins) {
    return { isOpen: true, message: `Aberto até as ${rule.fechamento}` };
  } else {
    return { isOpen: false, message: `Abre às ${rule.abertura}` };
  }
}

// Filtro especial para Carlos: Aberto após as 16h em dias úteis
function isOpenAfter16h(eco) {
  const rule = eco.regras_horario.dias_uteis;
  if (!rule) return false;
  
  const [closeH, closeM] = rule.fechamento.split(':').map(Number);
  const closeTimeInMins = closeH * 60 + closeM;
  const limitTimeInMins = 16 * 60; // 16:00
  
  return closeTimeInMins > limitTimeInMins;
}

/* ==========================================================================
   4. FILTROS E BUSCA (US01 - Dona Lurdes, US03 - Carlos)
   ========================================================================== */
function initFilters() {
  const searchInput = document.getElementById('search-input');
  const searchBtn = document.getElementById('search-btn');
  const filterAbertoAgora = document.getElementById('filter-aberto-agora');
  const filterApos16h = document.getElementById('filter-apos-16h');
  
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      activeFilters.searchQuery = e.target.value.trim();
      filterAndRenderEcopoints();
    });
  }
  
  if (searchBtn) {
    searchBtn.addEventListener('click', () => {
      activeFilters.searchQuery = searchInput.value.trim();
      filterAndRenderEcopoints();
    });
  }
  
  if (filterAbertoAgora) {
    filterAbertoAgora.addEventListener('click', () => {
      activeFilters.abertoAgora = !activeFilters.abertoAgora;
      filterAbertoAgora.classList.toggle('active', activeFilters.abertoAgora);
      filterAndRenderEcopoints();
    });
  }
  
  if (filterApos16h) {
    filterApos16h.addEventListener('click', () => {
      activeFilters.abertoApos16h = !activeFilters.abertoApos16h;
      filterApos16h.classList.toggle('active', activeFilters.abertoApos16h);
      filterAndRenderEcopoints();
    });
  }
}

function filterAndRenderEcopoints() {
  const listContainer = document.getElementById('results-list');
  if (!listContainer) return;
  
  let filtered = [...ecopontosData];
  
  // 1. Filtrar por Bairro/Nome (Busca Estática Simples da Dona Lurdes)
  if (activeFilters.searchQuery) {
    const query = activeFilters.searchQuery.toLowerCase();
    filtered = filtered.filter(eco => 
      eco.bairro.toLowerCase().includes(query) || 
      eco.nome.toLowerCase().includes(query) ||
      eco.endereco.toLowerCase().includes(query)
    );
  }
  
  // 2. Filtrar Aberto Agora
  if (activeFilters.abertoAgora) {
    filtered = filtered.filter(eco => getEcopointTimeStatus(eco).isOpen);
  }
  
  // 3. Filtrar Aberto após as 16:00h (Foco: Carlos)
  if (activeFilters.abertoApos16h) {
    filtered = filtered.filter(eco => isOpenAfter16h(eco));
  }
  
  // Renderizar Lista
  listContainer.innerHTML = '';
  if (filtered.length === 0) {
    listContainer.innerHTML = `
      <div style="padding: 2rem; text-align: center; color: var(--slate-500); background-color: white; border-radius: var(--rounded-lg); border: 1px dashed var(--slate-300);">
        🔍 Nenhum ecoponto encontrado para os filtros selecionados. Tente buscar por outros bairros (ex: Centro, Copacabana, Tijuca, Méier, Botafogo, Barra).
      </div>
    `;
  } else {
    filtered.forEach(eco => {
      const status = getEcopointTimeStatus(eco);
      const card = createEcopointCard(eco, status.isOpen, status.message, reciclavelsData);
      listContainer.appendChild(card);
    });
  }
  
  // Atualizar Marcadores do Mapa
  updateMapMarkers(filtered);
}

/* ==========================================================================
   5. RECONHECIMENTO DE VOZ (US01 - Acessibilidade Dona Lurdes)
   ========================================================================== */
function initSpeechRecognition() {
  const micBtn = document.getElementById('mic-btn');
  const searchInput = document.getElementById('search-input');
  const voiceStatus = document.getElementById('voice-status');
  const voiceTranscript = document.getElementById('voice-transcript');
  
  if (!micBtn || !searchInput) return;
  
  // Validar suporte nativo
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    micBtn.style.display = 'none'; // Esconde microfone se não suportado
    return;
  }
  
  const recognition = new SpeechRecognition();
  recognition.lang = 'pt-BR';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  
  let isListening = false;
  
  micBtn.addEventListener('click', () => {
    if (isListening) {
      recognition.stop();
    } else {
      try {
        recognition.start();
      } catch (err) {
        console.error(err);
      }
    }
  });
  
  recognition.onstart = () => {
    isListening = true;
    micBtn.classList.add('recording');
    micBtn.setAttribute('aria-label', 'Parar reconhecimento de voz');
    
    if (voiceStatus && voiceTranscript) {
      voiceStatus.style.display = 'flex';
      voiceTranscript.textContent = 'Ouvindo... Fale o seu bairro.';
    }
    
    // Dar feedback por som ou sintetizar fala de instrução
    speakText("Ouvindo. Por favor, diga o nome do seu bairro.");
  };
  
  recognition.onerror = (event) => {
    console.error("Speech recognition error:", event.error);
    isListening = false;
    micBtn.classList.remove('recording');
    
    if (voiceStatus && voiceTranscript) {
      voiceTranscript.textContent = 'Erro ao ouvir. Tente novamente.';
      setTimeout(() => { voiceStatus.style.display = 'none'; }, 2000);
    }
  };
  
  recognition.onend = () => {
    isListening = false;
    micBtn.classList.remove('recording');
    micBtn.setAttribute('aria-label', 'Buscar por voz');
  };
  
  recognition.onresult = (event) => {
    const speechToText = event.results[0][0].transcript;
    
    // Limpar termos comuns para simplificar a busca (ex: "bairro copacabana" -> "copacabana")
    let cleanedText = speechToText.toLowerCase()
      .replace(/bairro/g, '')
      .replace(/no/g, '')
      .replace(/na/g, '')
      .replace(/perto/g, '')
      .replace(/de/g, '')
      .replace(/do/g, '')
      .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "")
      .trim();
      
    // Definir input
    searchInput.value = cleanedText;
    activeFilters.searchQuery = cleanedText;
    
    if (voiceTranscript) {
      voiceTranscript.textContent = `Bairro reconhecido: "${cleanedText}"`;
    }
    
    // Executar busca
    filterAndRenderEcopoints();
    
    // Feedback por áudio do resultado para Dona Lurdes
    const matchedCount = document.querySelectorAll('.result-card').length;
    if (matchedCount > 0) {
      speakText(`Encontramos ecopontos em ${cleanedText}. Resultados listados na tela.`);
    } else {
      speakText(`Não encontramos ecopontos com o nome ${cleanedText}.`);
    }
    
    setTimeout(() => {
      if (voiceStatus) voiceStatus.style.display = 'none';
    }, 4000);
  };
}

/* ==========================================================================
   6. DASHBOARD E SIMULADOR DE IMPACTO (US05 - Mariana)
   ========================================================================== */
function initSimulator() {
  const simSelect = document.getElementById('sim-waste-select');
  const simQty = document.getElementById('sim-quantity');
  
  if (!simSelect || !simQty) return;
  
  // Preencher dropdown com itens do JSON
  simSelect.innerHTML = '<option value="">-- Selecione o resíduo --</option>';
  reciclavelsData.forEach(item => {
    const opt = document.createElement('option');
    opt.value = item.id;
    opt.textContent = `${item.icone} ${item.nome}`;
    simSelect.appendChild(opt);
  });
  
  // Atualizar simulação ao alterar inputs
  simSelect.addEventListener('change', calculateSimImpact);
  simQty.addEventListener('input', calculateSimImpact);
}

function calculateSimImpact() {
  const wasteId = document.getElementById('sim-waste-select').value;
  const qty = parseInt(document.getElementById('sim-quantity').value) || 0;
  
  const waterVal = document.getElementById('sim-val-water');
  const co2Val = document.getElementById('sim-val-co2');
  const metalVal = document.getElementById('sim-val-metal');
  
  if (!wasteId || qty <= 0) {
    waterVal.textContent = '0 L';
    co2Val.textContent = '0 kg';
    metalVal.textContent = '0 g';
    return;
  }
  
  // Fatores de conversão ecológicos simplificados baseados nos resíduos
  let waterPerUnit = 0; // litros poupados
  let co2PerUnit = 0;   // kg evitados
  let metalPerUnit = 0; // gramas de metal nobre recuperados
  
  switch(wasteId) {
    case 'pilhas_baterias':
      waterPerUnit = 20000;
      co2PerUnit = 0.5;
      metalPerUnit = 15; // Zinco/Manganês
      break;
    case 'celulares_tablets':
      waterPerUnit = 12000;
      co2PerUnit = 15.0;
      metalPerUnit = 9.5; // Cobre/Prata/Ouro
      break;
    case 'carregadores_cabos':
      waterPerUnit = 1500;
      co2PerUnit = 0.8;
      metalPerUnit = 25.0; // Cobre puro
      break;
    case 'pequenos_eletrodomesticos':
      waterPerUnit = 8000;
      co2PerUnit = 5.2;
      metalPerUnit = 150.0; // Cobre/Aço
      break;
    case 'computadores_monitores':
      waterPerUnit = 35000;
      co2PerUnit = 45.0;
      metalPerUnit = 450.0; // Silício/Metais preciosos
      break;
    case 'lampadas_eletronicas':
      waterPerUnit = 15000;
      co2PerUnit = 0.3;
      metalPerUnit = 1.0;
      break;
  }
  
  // Aplicar volume multiplicador
  const totalWater = Math.round(waterPerUnit * qty);
  const totalCo2 = (co2PerUnit * qty).toFixed(1);
  const totalMetal = Math.round(metalPerUnit * qty);
  
  // Exibir com formatação amigável de milhar
  waterVal.textContent = totalWater.toLocaleString('pt-BR') + ' Litros';
  co2Val.textContent = parseFloat(totalCo2).toLocaleString('pt-BR') + ' kg';
  metalVal.textContent = totalMetal.toLocaleString('pt-BR') + ' gramas';
}

function renderCityDashboardCharts() {
  // Gráfico 1: Volume de lixo eletrônico coletado mensalmente na cidade (kg)
  const monthlyData = [
    { label: "Jan", value: 1250 },
    { label: "Fev", value: 1400 },
    { label: "Mar", value: 1850 },
    { label: "Abr", value: 2100 },
    { label: "Mai", value: 2450 },
    { label: "Jun", value: 3100 }
  ];
  
  renderSVGChart('monthly-chart', monthlyData, 'kg');
}

/* ==========================================================================
   7. COMPARTILHAMENTO DE DICAS E AVISOS (US06 - Mariana)
   ========================================================================== */
function initSharing() {
  const shareButtons = document.querySelectorAll('.btn-share');
  
  shareButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const type = btn.getAttribute('data-type'); // 'copy' ou 'whatsapp'
      const card = btn.closest('.tip-card');
      const tipText = card.querySelector('.tip-text').textContent;
      
      const shareMessage = `💡 Dica de Sustentabilidade: "${tipText}" - Saiba onde descartar seu lixo eletrônico com segurança acessando nosso portal ecológico! 🌿`;
      
      if (type === 'whatsapp') {
        const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareMessage)}`;
        window.open(url, '_blank');
      } else if (type === 'copy') {
        navigator.clipboard.writeText(shareMessage).then(() => {
          showToast('Dica copiada para a área de transferência! Conteúdo pronto para colar.');
        }).catch(err => {
          console.error('Falha ao copiar:', err);
          showToast('Erro ao copiar dica.');
        });
      }
    });
  });
}

/* ==========================================================================
   8. TOAST NOTIFICATION UTILS
   ========================================================================== */
function showToast(message) {
  let toast = document.getElementById('toast-message');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast-message';
    toast.className = 'toast-message';
    document.body.appendChild(toast);
  }
  
  toast.textContent = message;
  toast.classList.add('active');
  
  setTimeout(() => {
    toast.classList.remove('active');
  }, 3500);
}
// Expor globalmente para chamadas inline nos cards
window.speakText = speakText;
window.showToast = showToast;
