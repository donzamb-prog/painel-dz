const STORAGE_KEY = "dz_gestao_pessoal_v2";
const SHEETS_API_URL = "https://script.google.com/macros/s/AKfycbwJ9FIsP-d20gXgr04gFOSWi_fI_xAZNWGXjlh4rjVeRKcPqmu8OKLoonK0WSXm1gVg/exec";
const SHEETS_TOKEN = "4325";

const MESES_NOMES = ["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"];

const DEFAULT_DATA = {
  updatedAt: 0,
  rendas: { "2026-12": 0 },
  contasFixas: [
    { id: "c1", nome: "DZ", diaVcto: 1, valor: 0, obs: "" },
    { id: "c2", nome: "MISSÕES", diaVcto: 1, valor: 0, obs: "" },
    { id: "c3", nome: "OFERTAS", diaVcto: 1, valor: 0, obs: "" },
    { id: "c7", nome: "CLARO TV", diaVcto: 15, valor: 137.99, obs: "" },
    { id: "c8", nome: "CLARO INTERNET RES E MÓVEL", diaVcto: 25, valor: 0, obs: "" },
    { id: "c10", nome: "Água", diaVcto: 27, valor: 0, obs: "N/A" },
    { id: "c11", nome: "Luz", diaVcto: 29, valor: 0, obs: "N/A" }
  ],
  pagamentosMes: {
    "2026-12": {
      "fatura_card_hipercard": { pago: true, dataPgto: "" },
      "c7": { pago: true, dataPgto: "11" }
    }
  },
  cartoesConfig: [
    { id: "card_carrefour", nome: "CARREFOUR 1127", diaVcto: 3, melhorDia: 28, poucoUsado: false },
    { id: "card_hipercard", nome: "HIPERCARD", diaVcto: 8, melhorDia: 1, poucoUsado: false },
    { id: "card_atacadao", nome: "CARTÃO ATACADÃO 6156", diaVcto: 10, melhorDia: 4, poucoUsado: true },
    { id: "card_mercadopago", nome: "MERCADO PAGO", diaVcto: 10, melhorDia: 3, poucoUsado: true },
    { id: "card_bradesco", nome: "CARTÃO BRADESCO 0112", diaVcto: 15, melhorDia: 4, poucoUsado: false },
    { id: "card_c6", nome: "C6", diaVcto: 25, melhorDia: 18, poucoUsado: true },
    { id: "card_top", nome: "TOP", diaVcto: 1, melhorDia: 24, poucoUsado: true }
  ],
  comprasCartao: [
    { id: "cc1", cartaoId: "card_atacadao", desc: "ANUIDADE", valorParcela: 13.99, parcelas: 1, inicioMes: "2026-12", recorrente: true },
    { id: "cc_hip1", cartaoId: "card_hipercard", desc: "Fatura / Parcelas Hipercard", valorParcela: 801.76, parcelas: 1, inicioMes: "2026-12", recorrente: false },
    { id: "cc2", cartaoId: "card_bradesco", desc: "Seguro Super protegido", valorParcela: 9.99, parcelas: 1, inicioMes: "2026-12", recorrente: true },
    { id: "cc3", cartaoId: "card_bradesco", desc: "Google AI PLUS (14,99 até Dez/26)", valorParcela: 14.99, parcelas: 1, inicioMes: "2026-12", recorrente: true },
    { id: "cc4", cartaoId: "card_bradesco", desc: "Google One 200 GB", valorParcela: 14.99, parcelas: 1, inicioMes: "2026-12", recorrente: true },
    { id: "cc5", cartaoId: "card_bradesco", desc: "23/11 Vivo Easy (11 9 4077 4175)", valorParcela: 30.00, parcelas: 12, inicioMes: "2026-12", recorrente: false },
    { id: "cc6", cartaoId: "card_bradesco", desc: "05/05 Dentista", valorParcela: 174.24, parcelas: 12, inicioMes: "2026-08", recorrente: false },
    { id: "cc7", cartaoId: "card_bradesco", desc: "11/11 Styllus Acessórios capas/película", valorParcela: 40.00, parcelas: 2, inicioMes: "2026-12", recorrente: false },
    { id: "cc8", cartaoId: "card_bradesco", desc: "11/12 MI Carregador portátil e reg. pressão", valorParcela: 187.99, parcelas: 1, inicioMes: "2026-12", recorrente: false },
    { id: "cc9", cartaoId: "card_carrefour", desc: "Anuidade", valorParcela: 16.99, parcelas: 1, inicioMes: "2026-12", recorrente: true },
    { id: "cc10", cartaoId: "card_carrefour", desc: "Seguro", valorParcela: 9.90, parcelas: 1, inicioMes: "2026-12", recorrente: true },
    { id: "cc11", cartaoId: "card_carrefour", desc: "Contribuição IBMSP Desafio", valorParcela: 35.00, parcelas: 1, inicioMes: "2026-12", recorrente: true },
    { id: "cc12", cartaoId: "card_carrefour", desc: "Oferta Igreja", valorParcela: 75.00, parcelas: 1, inicioMes: "2026-12", recorrente: true },
    { id: "cc13", cartaoId: "card_carrefour", desc: "03/08 ML Estante", valorParcela: 81.81, parcelas: 8, inicioMes: "2026-09", recorrente: false },
    { id: "cc14", cartaoId: "card_carrefour", desc: "11/10 Shopee mesa, registro e mangueira p2", valorParcela: 63.25, parcelas: 4, inicioMes: "2026-11", recorrente: false }
  ],
  manutencaoCarro: [
    { id: "m1", item: "Correia dentada", proxKm: "261.000", ultimaTroca: "Trocada com 231.657 km em 29/10", obs: "" },
    { id: "m2", item: "Óleo de câmbio", proxKm: "281.861", ultimaTroca: "Trocado com 241.861 em 02/11/202...", obs: "Ficou R$ 348,00" },
    { id: "m3", item: "Óleo Motor e Filtro Óleo", proxKm: "251.861", ultimaTroca: "Trocado com 241.861 em 02/11/202...", obs: "Castrol 5W40 A3 especificação VW 500200 conforme manual" },
    { id: "m4", item: "Filtro de combustível", proxKm: "242.645", ultimaTroca: "Trocado com 232.645 km em 12/12/...", obs: "" },
    { id: "m5", item: "Filtro de ar motor", proxKm: "246.655", ultimaTroca: "Trocado com 231.657 km em 29/10/...", obs: "" },
    { id: "m6", item: "Filtro ar condicionado cabine", proxKm: "Trocar a cada seis meses", ultimaTroca: "Trocado em 12/01/2026", obs: "" },
    { id: "m7", item: "Fluído de Direção Hidráulica", proxKm: "Dura uns 5 anos, verificar periodicamente", ultimaTroca: "Trocado em FEVEREIRO DE 2026", obs: "" },
    { id: "m8", item: "Fluído de freio", proxKm: "Trocar com 262.645 ou a cada 2 anos", ultimaTroca: "Trocado em 12/12/2025 com 232.645 km", obs: "" },
    { id: "m9", item: "Líquido de arrefecimento", proxKm: "", ultimaTroca: "Trocado em 12/08/2026", obs: "" },
    { id: "m10", item: "Bomba d'água", proxKm: "261.000 ou a cada 3 anos", ultimaTroca: "Trocado com 231.657 km em 29/10/...", obs: "" },
    { id: "m11", item: "Velas e cabos Velas Bosch", proxKm: "", ultimaTroca: "Trocados em 230.195 km em agosto", obs: "" },
    { id: "m12", item: "Bomba de combustível", proxKm: "Trocada em dez de 2026", ultimaTroca: "Trocado com 232.645 km em 12/12/...", obs: "" },
    { id: "m13", item: "Antichamas", proxKm: "", ultimaTroca: "Trocado em Novembro 2024 Bertun...", obs: "" },
    { id: "m14", item: "Serviços de troca de Pneu", proxKm: "", ultimaTroca: "Realizado dianteiro em 26/07/21", obs: "" },
    { id: "m15", item: "Rolamentos traseiros, campanas e ponta de eixo lado direito", proxKm: "Próx troca usar rolamento marca FAG de ferro e trocar lonas", ultimaTroca: "Trocados no mês 8/2022", obs: "" },
    { id: "m16", item: "Bateria", proxKm: "", ultimaTroca: "Trocada em 24 agosto 2020, R$ 280,00", obs: "" },
    { id: "m17", item: "Palhetas", proxKm: "", ultimaTroca: "Trocadas em 01/12/2025", obs: "" },
    { id: "m18", item: "Troca de lâmpadas farol", proxKm: "", ultimaTroca: "Trocada em 25/06/2024 com 218.864 km", obs: "" },
    { id: "m19", item: "Troca de pastilhas, discos e coifa lado direito", proxKm: "", ultimaTroca: "Trocadas em Maio 2023 com 209.900 km", obs: "" },
    { id: "m20", item: "Cambagem / Alinhamento / Balanceamento / Bolachão e embuxamento bandejas", proxKm: "", ultimaTroca: "Realizado em 30/03/2026 km 236.750", obs: "" },
    { id: "m21", item: "Manutenção partida fria", proxKm: "", ultimaTroca: "Realizado em 05/06/2024 com 218.2...", obs: "" },
    { id: "m22", item: "Manutenção no ar condicionado na oficina", proxKm: "", ultimaTroca: "Realizado em 11/11/2024", obs: "" }
  ],
  camping: [
    "Adaptador P2 reserva", "Adriças", "Agasalho", "Barraca", "Bocais para lâmpadas",
    "Boina", "Bomba de encher colchão", "Borracha adaptador P2", "Cadeiras", "Cafeteira",
    "Caixa de ferramentas", "Caixa de leite vazia", "Caixa de som", "Caneta Apta",
    "Capa de chuva", "Carregador de bateria 12v", "Cartela de anéis de vedação", "Carvão",
    "Cinto Escoteiro", "Cobertores", "Cola Bond tek", "Colchão inflável / colchonete",
    "Cooler", "Corda", "Courino", "Creme dental", "Desodorante", "Erva de tereré",
    "Escova dental", "Espeque grande", "Espiriteira", "Estrutura do toldo",
    "Extensão elétrica", "Faca mateira", "Faca peixeira", "Facão", "Fiação para os bocais",
    "Fio dental", "Fita cinza", "Fita durex", "Fogareiro", "Garfo de churrasqueira",
    "Garrafa térmica com água", "Gás", "Gel acendedor", "Hastes de cano 3/4",
    "Hastes de toldo", "Inversor 110/220", "Isopor de romarinho", "Isqueiro / Pederneira",
    "Lâmpada 110v", "Lampião", "Lampião camisinha", "Lanterna de barraca",
    "Lanterna de cabeça", "Luvas", "Martelo / Marreta", "Meias", "Mesa", "Notebook",
    "Panelas", "Primeiros socorros", "Quite de borracha de vedação", "Quite de pesca",
    "Quite tereré / chimarrão", "Refil de gás", "Repelente", "Rolo barbante",
    "Roupa de frio", "Roupas íntimas", "Sabonete", "Serrote", "Tênis", "Toalhas",
    "Toldos", "Tubo com varas de pesca"
  ].map((nome, idx) => ({ id: "camp_" + idx, nome, separado: false })),
  cofrePinHash: null,
  cofreNotasCriptografadas: null
};

let state = loadState();
let currentYear = 2026;
let currentMonth = 12;
let showSeparadosCamping = false;
let mostrarTodosCartoes = false;
let arquivoDesbloqueado = false;
let arquivoPinAtual = "";
let cofreNotasCache = [];
let syncTimer = null;
let lastSyncError = "";

function normalizeCampingItems() {
  if (!Array.isArray(state.camping)) state.camping = [];
  state.camping.forEach((item, idx) => {
    if (!item.id) item.id = "camp_auto_" + idx;
    item.separado = Boolean(item.separado);
  });
}

// ==================== INDICADOR VISUAL E SYNC GOOGLE SHEETS ====================
function initSyncBadge() {
  const btnBackup = document.getElementById("btnBackup");
  if (!btnBackup || document.getElementById("syncStatusBadge")) return;

  const badge = document.createElement("span");
  badge.id = "syncStatusBadge";
  badge.title = "Clique para forçar sincronização agora";
  badge.style.cssText = `
    font-size: 0.72rem;
    font-weight: 600;
    padding: 4px 8px;
    border-radius: 999px;
    background: rgba(255,255,255,0.18);
    color: #fff;
    cursor: pointer;
    margin-right: 6px;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    white-space: nowrap;
  `;
  badge.textContent = "⏳ Conectando...";
  badge.onclick = () => pullFromSheets(true);
  btnBackup.parentNode.insertBefore(badge, btnBackup);
}

function setSyncStatus(status) {
  const badge = document.getElementById("syncStatusBadge");
  if (!badge) return;
  if (status === "saving") {
    badge.textContent = "⏳ Salvando...";
    badge.style.background = "rgba(245, 158, 11, 0.35)";
  } else if (status === "loading") {
    badge.textContent = "⏳ Buscando...";
    badge.style.background = "rgba(59, 130, 246, 0.35)";
  } else if (status === "ok") {
    badge.textContent = "☁️ Sincronizado";
    badge.style.background = "rgba(16, 185, 129, 0.35)";
  } else if (status === "warn") {
    badge.textContent = "⚠️ Falha sync";
    badge.style.background = "rgba(245, 158, 11, 0.45)";
  } else if (status === "offline") {
    badge.textContent = "📴 Offline";
    badge.style.background = "rgba(239, 68, 68, 0.35)";
  }
}

async function verificarConfirmacaoSheets(expectedUpdatedAt) {
  try {
    const url = `${SHEETS_API_URL}?token=${encodeURIComponent(SHEETS_TOKEN)}&t=${Date.now()}`;
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return false;
    const remote = await res.json();
    return Boolean(remote && Number(remote.updatedAt || 0) >= Number(expectedUpdatedAt || 0));
  } catch (_) {
    return false;
  }
}

async function pushToSheets() {
  if (!navigator.onLine) {
    lastSyncError = "Sem conexão com a internet.";
    setSyncStatus("offline");
    return false;
  }

  setSyncStatus("saving");
  const expectedUpdatedAt = Number(state.updatedAt || Date.now());
  state.updatedAt = expectedUpdatedAt;
  const payload = JSON.stringify({ token: SHEETS_TOKEN, state });

  try {
    const res = await fetch(SHEETS_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: payload,
      redirect: "follow",
      keepalive: true
    });

    const rawText = await res.text();
    let json = null;
    try {
      json = JSON.parse(rawText);
    } catch (_) {
      lastSyncError = `Resposta não-JSON (HTTP ${res.status}): ${rawText.slice(0, 140)}`;
      setSyncStatus("warn");
      return false;
    }

    if (res.ok && json && json.ok) {
      lastSyncError = "";
      setSyncStatus("ok");
      return true;
    }

    lastSyncError = `Falha no Apps Script: ${JSON.stringify(json)}`;
    setSyncStatus("warn");
    return false;
  } catch (e) {
    const msg = e && e.message ? String(e.message) : String(e);

    // Fallback no-cors: envia, mas exige confirmação via GET antes de marcar Sincronizado
    if (msg.includes("Failed to fetch") || msg.includes("NetworkError")) {
      try {
        await fetch(SHEETS_API_URL, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: payload,
          keepalive: true
        });

        await new Promise(r => setTimeout(r, 1500));
        const confirmado = await verificarConfirmacaoSheets(expectedUpdatedAt);
        if (confirmado) {
          lastSyncError = "";
          setSyncStatus("ok");
          return true;
        }

        lastSyncError = "POST enviado em no-cors, mas a planilha não confirmou o novo updatedAt.";
        setSyncStatus("warn");
        return false;
      } catch (e2) {
        lastSyncError = `Erro de rede/CORS no POST (fallback): ${e2 && e2.message ? e2.message : e2}`;
        setSyncStatus("warn");
        return false;
      }
    }

    lastSyncError = `Erro de rede/CORS no POST: ${msg}`;
    setSyncStatus("warn");
    return false;
  }
}

async function pullFromSheets(manual = false) {
  if (!navigator.onLine) {
    setSyncStatus("offline");
    if (manual) alert("Você está offline.");
    return;
  }
  setSyncStatus("loading");
  try {
    const url = `${SHEETS_API_URL}?token=${encodeURIComponent(SHEETS_TOKEN)}&t=${Date.now()}`;
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) {
      lastSyncError = `HTTP ${res.status} ao ler planilha.`;
      setSyncStatus("warn");
      if (manual) alert(lastSyncError);
      return;
    }
    const remoteState = await res.json();

    if (remoteState && remoteState.erro) {
      lastSyncError = remoteState.erro;
      setSyncStatus("warn");
      if (manual) alert("Erro de permissão na planilha: " + remoteState.erro);
      return;
    }

    if (!remoteState || !remoteState.contasFixas) {
      const ok = await pushToSheets();
      if (manual) alert(ok ? "Enviado para a planilha!" : `Falha ao enviar: ${lastSyncError}`);
      return;
    }

    const remoteTime = Number(remoteState.updatedAt || 0);
    const localTime = Number(state.updatedAt || 0);

    if (remoteTime > localTime) {
      state = remoteState;
      normalizeCampingItems();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      if (arquivoDesbloqueado && arquivoPinAtual && state.cofreNotasCriptografadas) {
        try {
          cofreNotasCache = await decryptCofreData(state.cofreNotasCriptografadas, arquivoPinAtual);
        } catch (_) {
          arquivoDesbloqueado = false;
        }
      }
      renderAll();
      setSyncStatus("ok");
      if (manual) alert("Dados atualizados a partir da planilha!");
    } else if (localTime > remoteTime) {
      const ok = await pushToSheets();
      if (manual) {
        alert(ok
          ? "Dados locais enviados e confirmados na planilha!"
          : `Não foi possível confirmar o envio.\nDetalhe: ${lastSyncError}`
        );
      }
    } else {
      const ok = await pushToSheets();
      if (manual) {
        alert(ok
          ? "Sincronização confirmada com a planilha!"
          : `Falha ao confirmar envio.\nDetalhe: ${lastSyncError}`
        );
      }
    }
  } catch (e) {
    lastSyncError = e && e.message ? e.message : String(e);
    setSyncStatus("warn");
    if (manual) alert(`Erro ao buscar da planilha: ${lastSyncError}`);
  }
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DATA));
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
  }
  const parsed = JSON.parse(raw);
  if (Array.isArray(parsed.camping)) {
    parsed.camping.forEach((item, idx) => {
      if (!item.id) item.id = "camp_auto_" + idx;
      item.separado = Boolean(item.separado);
    });
  }
  return parsed;
}

function saveState() {
  state.updatedAt = Date.now();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  setSyncStatus("saving");
  clearTimeout(syncTimer);
  syncTimer = setTimeout(() => {
    pushToSheets();
  }, 600);
}

window.addEventListener("online", () => pullFromSheets(false));
window.addEventListener("offline", () => setSyncStatus("offline"));
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") pullFromSheets(false);
});

function getMonthKey(y = currentYear, m = currentMonth) {
  return `${y}-${String(m).padStart(2, "0")}`;
}

function formatBRL(val) {
  return Number(val || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function monthDiff(startYm, targetYm) {
  const [sy, sm] = startYm.split("-").map(Number);
  const [ty, tm] = targetYm.split("-").map(Number);
  return (ty - sy) * 12 + (tm - sm);
}

// ==================== NAVEGAÇÃO PRINCIPAL (3 ABAS) ====================
document.querySelectorAll(".nav-item").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab-view").forEach(v => v.classList.remove("active"));
    btn.classList.add("active");
    const tab = btn.dataset.tab;
    document.getElementById(`tab-${tab}`).classList.add("active");
    const titles = {
      carro: "Manutenção Veículo",
      camping: "Checklist Bagagem",
      arquivo: "Arquivo Pessoal"
    };
    document.getElementById("headerSubtitle").textContent = titles[tab];
    renderAll();
  });
});

// ==================== SUB-NAVEGAÇÃO DENTRO DE ARQUIVO ====================
document.querySelectorAll(".sub-tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".sub-tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".subtab-view").forEach(v => v.classList.remove("active"));
    btn.classList.add("active");
    const subtab = btn.dataset.subtab;
    document.getElementById(`subtab-${subtab}`).classList.add("active");
    const subTitles = {
      contas: "Arquivo • Contas",
      cartoes: "Arquivo • Cartões",
      notas: "Arquivo • Notas"
    };
    document.getElementById("headerSubtitle").textContent = subTitles[subtab];
    renderAll();
  });
});

function changeMonth(delta) {
  currentMonth += delta;
  if (currentMonth > 12) { currentMonth = 1; currentYear++; }
  if (currentMonth < 1) { currentMonth = 12; currentYear--; }
  renderAll();
}

document.getElementById("prevMonth").onclick = () => changeMonth(-1);
document.getElementById("nextMonth").onclick = () => changeMonth(1);
document.getElementById("prevMonthCard").onclick = () => changeMonth(-1);
document.getElementById("nextMonthCard").onclick = () => changeMonth(1);

// ==================== MÓDULO 1: CONTAS MENSAIS ====================
function getFaturaCartaoNoMes(cartaoId, ym) {
  return state.comprasCartao
    .filter(c => c.cartaoId === cartaoId)
    .reduce((acc, c) => {
      const diff = monthDiff(c.inicioMes, ym);
      if (c.recorrente && diff >= 0) return acc + Number(c.valorParcela);
      if (!c.recorrente && diff >= 0 && diff < Number(c.parcelas)) return acc + Number(c.valorParcela);
      return acc;
    }, 0);
}

function renderContas() {
  const ym = getMonthKey();
  const label = `${MESES_NOMES[currentMonth - 1]} / ${currentYear}`;
  document.getElementById("currentMonthLabel").textContent = label;
  document.getElementById("currentMonthCardLabel").textContent = label;

  const rendaInput = document.getElementById("inputRenda");
  rendaInput.value = state.rendas[ym] || "";
  rendaInput.onchange = () => {
    state.rendas[ym] = parseFloat(rendaInput.value) || 0;
    saveState();
    renderContas();
  };

  if (!state.pagamentosMes[ym]) state.pagamentosMes[ym] = {};
  const pagos = state.pagamentosMes[ym];

  const faturasAuto = state.cartoesConfig.map(card => ({
    id: `fatura_${card.id}`,
    cartaoId: card.id,
    nome: `${card.nome} (Fatura)`,
    diaVcto: card.diaVcto,
    valor: getFaturaCartaoNoMes(card.id, ym),
    obs: `Melhor dia compra: ${card.melhorDia}`,
    isFatura: true
  })).filter(f => f.valor > 0);

  const todasContas = [...state.contasFixas, ...faturasAuto].sort((a, b) => a.diaVcto - b.diaVcto);

  let totalGeral = 0;
  let total15 = 0;
  let totalPos15 = 0;

  const container = document.getElementById("listaContas");
  container.innerHTML = "";

  todasContas.forEach(item => {
    const val = Number(item.valor || 0);
    totalGeral += val;
    if (item.diaVcto <= 15) total15 += val;
    else totalPos15 += val;

    const status = pagos[item.id] || { pago: false, dataPgto: "" };

    const div = document.createElement("div");
    div.className = `item-card ${status.pago ? "paid" : ""} ${item.isFatura ? "card-auto" : ""}`;
    div.innerHTML = `
      <div class="item-main">
        <div class="item-title">${item.nome}</div>
        <div class="item-meta">Vcto: dia <strong>${item.diaVcto}</strong> ${status.dataPgto ? `• Pago dia ${status.dataPgto}` : ""}</div>
        ${item.obs ? `<div class="item-obs">${item.obs}</div>` : ""}
      </div>
      <div class="item-right">
        <span class="item-price">${val > 0 ? formatBRL(val) : (item.obs === "N/A" ? "N/A" : "R$ 0,00")}</span>
        <div class="action-row">
          <button class="mini-btn" onclick="togglePago('${item.id}')">${status.pago ? "✅ Pago" : "⬜ Pagar"}</button>
          <button class="mini-btn" title="Editar datas/nome" onclick="${item.isFatura ? `openModalConfigCartao('${item.cartaoId}')` : `openModalConta('${item.id}')`}">✏️</button>
        </div>
      </div>
    `;
    container.appendChild(div);
  });

  const renda = Number(state.rendas[ym] || 0);
  const resta = renda - totalGeral;
  document.getElementById("kpiDespesas").textContent = formatBRL(totalGeral);
  document.getElementById("totalAte15").textContent = formatBRL(total15);
  document.getElementById("totalPos15").textContent = formatBRL(totalPos15);
  const kpiResta = document.getElementById("kpiResta");
  kpiResta.textContent = formatBRL(resta);
  kpiResta.className = resta >= 0 ? "text-success" : "text-danger";
}

window.togglePago = function(id) {
  const ym = getMonthKey();
  if (!state.pagamentosMes[ym]) state.pagamentosMes[ym] = {};
  const atual = state.pagamentosMes[ym][id] || { pago: false, dataPgto: "" };
  atual.pago = !atual.pago;
  atual.dataPgto = atual.pago ? String(new Date().getDate()) : "";
  state.pagamentosMes[ym][id] = atual;
  saveState();
  renderContas();
};

document.getElementById("btnAddConta").onclick = () => openModalConta(null);

window.openModalConta = function(id) {
  const item = id ? state.contasFixas.find(c => c.id === id) : { nome: "", diaVcto: 10, valor: 0, obs: "" };
  openModal(id ? "Editar Conta" : "Nova Conta Fixa", `
    <div class="form-group"><label>Nome da Conta</label><input id="fContaNome" value="${item.nome}" /></div>
    <div class="form-group"><label>Dia Vencimento</label><input type="number" id="fContaDia" min="1" max="31" value="${item.diaVcto}" /></div>
    <div class="form-group"><label>Valor (R$)</label><input type="number" step="0.01" id="fContaValor" value="${item.valor}" /></div>
    <div class="form-group"><label>Observações</label><input id="fContaObs" value="${item.obs || ""}" /></div>
    <button class="btn-primary full-width" onclick="saveConta('${id || ""}')">Salvar</button>
    ${id ? `<button class="btn-outline-danger full-width" onclick="deleteConta('${id}')">Excluir Conta</button>` : ""}
  `);
};

window.saveConta = function(id) {
  const nome = document.getElementById("fContaNome").value.trim();
  if (!nome) return;
  const obj = {
    id: id || "c_" + Date.now(),
    nome,
    diaVcto: parseInt(document.getElementById("fContaDia").value) || 1,
    valor: parseFloat(document.getElementById("fContaValor").value) || 0,
    obs: document.getElementById("fContaObs").value.trim()
  };
  if (id) {
    const idx = state.contasFixas.findIndex(c => c.id === id);
    state.contasFixas[idx] = obj;
  } else {
    state.contasFixas.push(obj);
  }
  saveState();
  closeModal();
  renderContas();
};

window.deleteConta = function(id) {
  state.contasFixas = state.contasFixas.filter(c => c.id !== id);
  saveState();
  closeModal();
  renderContas();
};

// ==================== MÓDULO 2: CARTÕES & PARCELAS ====================
function renderCartoes() {
  const ym = getMonthKey();
  const container = document.getElementById("listaCartoes");
  container.innerHTML = "";

  const ordenados = [...state.cartoesConfig].sort((a, b) => a.diaVcto - b.diaVcto);

  const visiveis = ordenados.filter(card => {
    const total = getFaturaCartaoNoMes(card.id, ym);
    return mostrarTodosCartoes || !card.poucoUsado || total > 0;
  });

  const ocultosCount = ordenados.length - visiveis.length;

  visiveis.forEach(card => {
    const ativos = state.comprasCartao.filter(c => {
      if (c.cartaoId !== card.id) return false;
      const diff = monthDiff(c.inicioMes, ym);
      if (c.recorrente) return diff >= 0;
      return diff >= 0 && diff < Number(c.parcelas);
    });

    const totalCard = ativos.reduce((s, c) => s + Number(c.valorParcela), 0);

    const group = document.createElement("div");
    group.className = "card-group";
    group.innerHTML = `
      <div class="card-group-header">
        <div>
          <div style="display:flex;align-items:center;gap:6px;">
            <strong>${card.nome}</strong>
            ${card.poucoUsado ? `<span style="font-size:0.65rem;background:#e2e8f0;color:#475569;padding:2px 6px;border-radius:4px;">Pouco usado</span>` : ""}
            <button class="mini-btn" title="Editar datas do cartão" onclick="openModalConfigCartao('${card.id}')">✏️</button>
          </div>
          <div class="item-meta">Vcto dia <strong>${card.diaVcto}</strong> • Melhor dia <strong>${card.melhorDia}</strong></div>
        </div>
        <strong class="${totalCard > 0 ? "text-danger" : "item-meta"}">${formatBRL(totalCard)}</strong>
      </div>
      <div>
        ${ativos.length === 0 ? `<p class="item-meta">Sem lançamentos neste mês.</p>` : ativos.map(c => {
          const parcAtual = monthDiff(c.inicioMes, ym) + 1;
          const badge = c.recorrente ? "Fixo/Mensal" : (c.parcelas > 1 ? `Parcela ${parcAtual}/${c.parcelas}` : "À vista");
          return `
            <div class="card-expense-row">
              <div>
                <div><strong>${c.desc}</strong></div>
                <small class="item-meta">${badge}</small>
              </div>
              <div style="display:flex;align-items:center;gap:6px;">
                <strong>${formatBRL(c.valorParcela)}</strong>
                <button class="mini-btn" onclick="deleteCompraCartao('${c.id}')">🗑️</button>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;
    container.appendChild(group);
  });

  if (ocultosCount > 0 || mostrarTodosCartoes) {
    const toggleBtn = document.createElement("button");
    toggleBtn.className = "btn-secondary full-width";
    toggleBtn.style.marginTop = "6px";
    toggleBtn.textContent = mostrarTodosCartoes
      ? "Ocultar cartões pouco usados sem fatura"
      : `Mostrar cartões pouco usados (${ocultosCount} ocultos)`;
    toggleBtn.onclick = () => {
      mostrarTodosCartoes = !mostrarTodosCartoes;
      renderCartoes();
    };
    container.appendChild(toggleBtn);
  }
}

window.openModalConfigCartao = function(cartaoId) {
  const card = state.cartoesConfig.find(c => c.id === cartaoId);
  if (!card) return;
  openModal("Configurar Cartão", `
    <div class="form-group"><label>Nome do Cartão</label><input id="fCfgCardNome" value="${card.nome}" /></div>
    <div class="form-group"><label>Dia de Vencimento</label><input type="number" id="fCfgCardVcto" min="1" max="31" value="${card.diaVcto}" /></div>
    <div class="form-group"><label>Melhor Dia de Compra</label><input type="number" id="fCfgCardMelhor" min="1" max="31" value="${card.melhorDia}" /></div>
    <div class="form-group">
      <label><input type="checkbox" id="fCfgCardPouco" ${card.poucoUsado ? "checked" : ""} /> Cartão pouco usado (ocultar quando zerado)</label>
    </div>
    <button class="btn-primary full-width" onclick="saveConfigCartao('${card.id}')">Salvar Alterações</button>
  `);
};

window.saveConfigCartao = function(cartaoId) {
  const card = state.cartoesConfig.find(c => c.id === cartaoId);
  if (!card) return;
  const nome = document.getElementById("fCfgCardNome").value.trim();
  if (!nome) return;
  card.nome = nome;
  card.diaVcto = parseInt(document.getElementById("fCfgCardVcto").value) || card.diaVcto;
  card.melhorDia = parseInt(document.getElementById("fCfgCardMelhor").value) || card.melhorDia;
  card.poucoUsado = document.getElementById("fCfgCardPouco").checked;
  saveState();
  closeModal();
  renderAll();
};

document.getElementById("btnAddCompra").onclick = () => {
  const ym = getMonthKey();
  openModal("Nova Compra no Cartão", `
    <div class="form-group">
      <label>Cartão</label>
      <select id="fCardId">
        ${state.cartoesConfig.map(c => `<option value="${c.id}">${c.nome} (Vcto dia ${c.diaVcto})</option>`).join("")}
      </select>
    </div>
    <div class="form-group"><label>Descrição</label><input id="fCardDesc" placeholder="Ex: 12/12 Mercado Livre" /></div>
    <div class="form-group"><label>Valor da Parcela (R$)</label><input type="number" step="0.01" id="fCardVal" /></div>
    <div class="form-group"><label>Qtd. Parcelas (1 para à vista)</label><input type="number" id="fCardParc" min="1" value="1" /></div>
    <div class="form-group"><label>Mês 1ª Fatura (AAAA-MM)</label><input id="fCardInicio" value="${ym}" /></div>
    <div class="form-group">
      <label><input type="checkbox" id="fCardRec" /> Assinatura / Gasto fixo mensal</label>
    </div>
    <button class="btn-primary full-width" onclick="saveCompraCartao()">Lançar</button>
  `);
};

window.saveCompraCartao = function() {
  const desc = document.getElementById("fCardDesc").value.trim();
  const valorParcela = parseFloat(document.getElementById("fCardVal").value) || 0;
  if (!desc || valorParcela <= 0) return;

  state.comprasCartao.push({
    id: "cc_" + Date.now(),
    cartaoId: document.getElementById("fCardId").value,
    desc,
    valorParcela,
    parcelas: parseInt(document.getElementById("fCardParc").value) || 1,
    inicioMes: document.getElementById("fCardInicio").value.trim() || getMonthKey(),
    recorrente: document.getElementById("fCardRec").checked
  });
  saveState();
  closeModal();
  renderAll();
};

window.deleteCompraCartao = function(id) {
  if (!confirm("Remover este lançamento do cartão?")) return;
  state.comprasCartao = state.comprasCartao.filter(c => c.id !== id);
  saveState();
  renderAll();
};

// ==================== MÓDULO 3: MANUTENÇÃO DO CARRO ====================
function renderCarro() {
  const termo = document.getElementById("buscaCarro").value.toLowerCase();
  const container = document.getElementById("listaCarro");
  container.innerHTML = "";

  state.manutencaoCarro
    .filter(m => m.item.toLowerCase().includes(termo) || (m.obs && m.obs.toLowerCase().includes(termo)))
    .forEach(m => {
      const div = document.createElement("div");
      div.className = "item-card";
      div.innerHTML = `
        <div class="item-main">
          <div class="item-title">${m.item}</div>
          ${m.proxKm ? `<div class="item-meta"><strong>Próx. Revisão:</strong> ${m.proxKm}</div>` : ""}
          ${m.ultimaTroca ? `<div class="item-meta"><strong>Última:</strong> ${m.ultimaTroca}</div>` : ""}
          ${m.obs ? `<div class="item-obs">📝 ${m.obs}</div>` : ""}
        </div>
        <button class="mini-btn" onclick="openModalCarro('${m.id}')">✏️ Editar</button>
      `;
      container.appendChild(div);
    });
}

document.getElementById("buscaCarro").oninput = renderCarro;
document.getElementById("btnAddManut").onclick = () => openModalCarro(null);

window.openModalCarro = function(id) {
  const m = id ? state.manutencaoCarro.find(x => x.id === id) : { item: "", proxKm: "", ultimaTroca: "", obs: "" };
  openModal(id ? "Editar Manutenção" : "Novo Item de Manutenção", `
    <div class="form-group"><label>Item / Peça</label><input id="fCarItem" value="${m.item}" /></div>
    <div class="form-group"><label>Próxima Revisão (KM / Prazo)</label><input id="fCarProx" value="${m.proxKm || ""}" /></div>
    <div class="form-group"><label>Última Troca / Realizado em</label><input id="fCarUlt" value="${m.ultimaTroca || ""}" /></div>
    <div class="form-group"><label>Observações (Marca, especificação, valor)</label><textarea id="fCarObs" rows="3">${m.obs || ""}</textarea></div>
    <button class="btn-primary full-width" onclick="saveCarro('${id || ""}')">Salvar</button>
    ${id ? `<button class="btn-outline-danger full-width" onclick="deleteCarro('${id}')">Excluir Item</button>` : ""}
  `);
};

window.saveCarro = function(id) {
  const item = document.getElementById("fCarItem").value.trim();
  if (!item) return;
  const obj = {
    id: id || "m_" + Date.now(),
    item,
    proxKm: document.getElementById("fCarProx").value.trim(),
    ultimaTroca: document.getElementById("fCarUlt").value.trim(),
    obs: document.getElementById("fCarObs").value.trim()
  };
  if (id) {
    const idx = state.manutencaoCarro.findIndex(x => x.id === id);
    state.manutencaoCarro[idx] = obj;
  } else {
    state.manutencaoCarro.unshift(obj);
  }
  saveState();
  closeModal();
  renderCarro();
};

window.deleteCarro = function(id) {
  state.manutencaoCarro = state.manutencaoCarro.filter(x => x.id !== id);
  saveState();
  closeModal();
  renderCarro();
};

// ==================== MÓDULO 4: CAMPING CHECKLIST ====================
function renderCamping() {
  normalizeCampingItems();
  const termo = (document.getElementById("buscaCamping").value || "").trim().toLowerCase();
  const ordenados = [...state.camping].sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));

  const faltam = ordenados.filter(i => !i.separado);
  const separados = ordenados.filter(i => i.separado);

  const btnToggle = document.getElementById("btnToggleSeparados");
  if (btnToggle) {
    btnToggle.textContent = showSeparadosCamping
      ? `Ver Faltantes (${faltam.length})`
      : `Separados (${separados.length})`;
  }

  const infoEl = document.getElementById("campingStatusInfo");
  if (infoEl) {
    infoEl.textContent = showSeparadosCamping
      ? `Exibindo ${separados.length} itens já separados (desmarque para devolver à lista)`
      : `Faltam ${faltam.length} de ${ordenados.length} itens para guardar`;
  }

  const baseLista = showSeparadosCamping ? separados : faltam;
  const filtrados = baseLista.filter(i => i.nome.toLowerCase().includes(termo));

  const container = document.getElementById("listaCamping");
  container.innerHTML = "";

  if (filtrados.length === 0) {
    container.innerHTML = `<p class="helper-text">${
      termo
        ? "Nenhum item encontrado com esse filtro."
        : showSeparadosCamping
          ? "Nenhum item separado ainda."
          : "Tudo separado! Clique em 'Separados' para revisar."
    }</p>`;
    return;
  }

  filtrados.forEach(item => {
    const row = document.createElement("div");
    row.className = "check-row";
    row.innerHTML = `
      <label class="check-label">
        <input type="checkbox" ${item.separado ? "checked" : ""} onchange="toggleCampingItem('${item.id}')" />
        <span>${item.nome}</span>
      </label>
      <button class="mini-btn" onclick="deleteCampingItem('${item.id}')">✕</button>
    `;
    container.appendChild(row);
  });
}

window.toggleCampingItem = function(id) {
  const item = state.camping.find(i => i.id === id);
  if (item) {
    item.separado = !item.separado;
    saveState();
    renderCamping();
  }
};

window.deleteCampingItem = function(id) {
  if (!confirm("Remover este item definitivamente da lista?")) return;
  state.camping = state.camping.filter(i => i.id !== id);
  saveState();
  renderCamping();
};

document.getElementById("buscaCamping").addEventListener("input", renderCamping);

document.getElementById("btnToggleSeparados").addEventListener("click", () => {
  showSeparadosCamping = !showSeparadosCamping;
  renderCamping();
});

document.getElementById("btnResetCamping").addEventListener("click", () => {
  if (!confirm("Desmarcar todos os itens para iniciar uma nova viagem?")) return;
  state.camping.forEach(i => { i.separado = false; });
  showSeparadosCamping = false;
  document.getElementById("buscaCamping").value = "";
  saveState();
  renderCamping();
});

document.getElementById("btnAddCamping").addEventListener("click", () => {
  openModal("Novo Item de Camping", `
    <div class="form-group"><label>Nome do Equipamento</label><input id="fCampNome" placeholder="Ex: Lona extra" /></div>
    <button class="btn-primary full-width" onclick="saveCampingItem()">Adicionar (Ordem A-Z)</button>
  `);
});

window.saveCampingItem = function() {
  const nome = document.getElementById("fCampNome").value.trim();
  if (!nome) return;
  state.camping.push({ id: "camp_" + Date.now(), nome, separado: false });
  saveState();
  closeModal();
  renderCamping();
};

// ==================== MÓDULO 5: ARQUIVO PROTEGIDO (WEB CRYPTO AES-GCM) ====================
async function deriveKey(pin, salt) {
  const enc = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey("raw", enc.encode(pin), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", salt, iterations: 100000, hash: "SHA-256" },
    keyMaterial,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"]
  );
}

async function encryptCofreData(notas, pin) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveKey(pin, salt);
  const encoded = new TextEncoder().encode(JSON.stringify(notas));
  const cipher = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, encoded);
  return {
    salt: Array.from(salt),
    iv: Array.from(iv),
    data: Array.from(new Uint8Array(cipher))
  };
}

async function decryptCofreData(payload, pin) {
  const salt = new Uint8Array(payload.salt);
  const iv = new Uint8Array(payload.iv);
  const data = new Uint8Array(payload.data);
  const key = await deriveKey(pin, salt);
  const decrypted = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, data);
  return JSON.parse(new TextDecoder().decode(decrypted));
}

function updateArquivoUI() {
  const msg = document.getElementById("arquivoLockMsg");
  if (!state.cofreNotasCriptografadas) {
    msg.textContent = "Primeiro acesso: crie um PIN numérico para proteger esta área.";
  } else {
    msg.textContent = "Digite seu PIN para acessar os registros.";
  }

  document.getElementById("arquivoLockScreen").classList.toggle("hidden", arquivoDesbloqueado);
  document.getElementById("arquivoUnlockedScreen").classList.toggle("hidden", !arquivoDesbloqueado);

  if (arquivoDesbloqueado) {
    renderContas();
    renderCartoes();
    renderCofreNotas();
  }
}

document.getElementById("btnUnlockArquivo").onclick = async () => {
  const pin = document.getElementById("inputPinArquivo").value.trim();
  if (pin.length < 4) { alert("Use um PIN de pelo menos 4 dígitos."); return; }

  if (!state.cofreNotasCriptografadas) {
    arquivoPinAtual = pin;
    cofreNotasCache = [];
    state.cofreNotasCriptografadas = await encryptCofreData(cofreNotasCache, pin);
    saveState();
    arquivoDesbloqueado = true;
    document.getElementById("inputPinArquivo").value = "";
    updateArquivoUI();
    return;
  }

  try {
    cofreNotasCache = await decryptCofreData(state.cofreNotasCriptografadas, pin);
    arquivoPinAtual = pin;
    arquivoDesbloqueado = true;
    document.getElementById("inputPinArquivo").value = "";
    updateArquivoUI();
  } catch (e) {
    alert("PIN incorreto!");
  }
};

document.getElementById("inputPinArquivo").addEventListener("keydown", e => {
  if (e.key === "Enter") document.getElementById("btnUnlockArquivo").click();
});

document.getElementById("btnLockArquivo").onclick = () => {
  arquivoDesbloqueado = false;
  arquivoPinAtual = "";
  cofreNotasCache = [];
  updateArquivoUI();
};

function renderCofreNotas() {
  const termo = document.getElementById("buscaCofre").value.toLowerCase();
  const container = document.getElementById("listaCofre");
  container.innerHTML = "";

  const filtradas = cofreNotasCache
    .filter(n => n.titulo.toLowerCase().includes(termo) || n.conteudo.toLowerCase().includes(termo))
    .sort((a, b) => a.titulo.localeCompare(b.titulo, "pt-BR"));

  if (filtradas.length === 0) {
    container.innerHTML = `<p class="helper-text">Nenhuma anotação encontrada. Clique em "+ Nota" para adicionar.</p>`;
    return;
  }

  filtradas.forEach(n => {
    const div = document.createElement("div");
    div.className = "item-card";
    div.innerHTML = `
      <div class="item-main">
        <div class="item-title">${n.titulo}</div>
        <div class="item-meta" style="white-space:pre-wrap;">${n.conteudo}</div>
      </div>
      <div class="action-row">
        <button class="mini-btn" onclick="openModalCofre('${n.id}')">✏️</button>
      </div>
    `;
    container.appendChild(div);
  });
}

document.getElementById("buscaCofre").oninput = renderCofreNotas;
document.getElementById("btnAddCofre").onclick = () => openModalCofre(null);

window.openModalCofre = function(id) {
  const n = id ? cofreNotasCache.find(x => x.id === id) : { titulo: "", conteudo: "" };
  openModal(id ? "Editar Nota" : "Nova Nota", `
    <div class="form-group"><label>Serviço / Título</label><input id="fCofreTit" placeholder="Ex: GOV.BR" value="${n.titulo}" /></div>
    <div class="form-group"><label>Login / Dica de Senha / Código</label><textarea id="fCofreCont" rows="4">${n.conteudo}</textarea></div>
    <button class="btn-primary full-width" onclick="saveCofreNota('${id || ""}')">Salvar</button>
    ${id ? `<button class="btn-outline-danger full-width" onclick="deleteCofreNota('${id}')">Excluir</button>` : ""}
  `);
};

window.saveCofreNota = async function(id) {
  const titulo = document.getElementById("fCofreTit").value.trim();
  const conteudo = document.getElementById("fCofreCont").value.trim();
  if (!titulo || !conteudo) return;

  if (id) {
    const idx = cofreNotasCache.findIndex(x => x.id === id);
    cofreNotasCache[idx] = { id, titulo, conteudo };
  } else {
    cofreNotasCache.push({ id: "sec_" + Date.now(), titulo, conteudo });
  }
  state.cofreNotasCriptografadas = await encryptCofreData(cofreNotasCache, arquivoPinAtual);
  saveState();
  closeModal();
  renderCofreNotas();
};

window.deleteCofreNota = async function(id) {
  cofreNotasCache = cofreNotasCache.filter(x => x.id !== id);
  state.cofreNotasCriptografadas = await encryptCofreData(cofreNotasCache, arquivoPinAtual);
  saveState();
  closeModal();
  renderCofreNotas();
};

// ==================== BACKUP & RESTAURAÇÃO JSON ====================
document.getElementById("btnBackup").onclick = () => {
  openModal("Backup & Sincronização", `
    <p class="item-meta" style="margin-bottom:12px;">A sincronização automática com o <strong>Google Sheets</strong> já está ativa. Use as opções abaixo caso queira guardar uma cópia extra em arquivo <strong>.json</strong>:</p>
    <button class="btn-primary full-width" onclick="pullFromSheets(true); closeModal();">🔄 Forçar Sincronização Agora</button>
    <button class="btn-secondary full-width" style="margin-top:8px;" onclick="exportBackup()">⬇️ Baixar Cópia Local (.json)</button>
    <hr style="margin:14px 0;border:none;border-top:1px solid var(--border);" />
    <div class="form-group">
      <label>Restaurar de um arquivo .json</label>
      <input type="file" id="fileRestore" accept=".json" onchange="importBackup(event)" />
    </div>
  `);
};

window.exportBackup = function() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `backup_gestao_dz_${new Date().toISOString().slice(0,10)}.json`;
  a.click();
};

window.importBackup = async function(ev) {
  const file = ev.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = async e => {
    try {
      const imported = JSON.parse(e.target.result);
      if (!imported.contasFixas || !imported.camping) throw new Error("Arquivo inválido");
      state = imported;
      normalizeCampingItems();
      state.updatedAt = Date.now();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      arquivoDesbloqueado = false;
      closeModal();
      renderAll();
      const ok = await pushToSheets();
      alert(ok
        ? "Backup restaurado e confirmado na planilha!"
        : `Backup salvo localmente, mas falhou ao confirmar na planilha.\nDetalhe: ${lastSyncError}`
      );
    } catch (err) {
      alert("Erro ao ler o arquivo de backup.");
    }
  };
  reader.readAsText(file);
};

// ==================== MODAL HELPERS & INIT ====================
function openModal(title, html) {
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalBody").innerHTML = html;
  document.getElementById("modalBackdrop").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("modalBackdrop").classList.add("hidden");
}

document.getElementById("btnCloseModal").onclick = closeModal;
document.getElementById("modalBackdrop").onclick = e => {
  if (e.target.id === "modalBackdrop") closeModal();
};

function renderAll() {
  renderCarro();
  renderCamping();
  updateArquivoUI();
}

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./service-worker.js").catch(() => {});
}

initSyncBadge();
renderAll();
pullFromSheets(false);
