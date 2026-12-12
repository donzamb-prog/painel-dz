# 📊 Painel DZ — Gestão Pessoal, Financeira e Logística (PWA)

Aplicativo Web Progressivo (**PWA**) leve, responsivo e com suporte *offline-first*, desenvolvido para centralizar o controle financeiro mensal, faturas de cartões de crédito, histórico de manutenção veicular, checklist de camping e cofre criptografado de anotações.

🔗 **Acesso Web / PWA:** `https://donzamb-prog.github.io/painel-dz/`

---

## ✨ Funcionalidades Principais

* **💰 Contas & Controle Mensal:**
  * Gerenciamento de renda mensal, contas fixas e cálculo automático de saldo restante.
  * Divisão inteligente de despesas até o **dia 15** e **pós-dia 15**.
  * Integração automática com as faturas dos cartões de crédito cadastrados e controle de status (*Pago / Pagar*).
* **💳 Cartões & Parcelas:**
  * Controle de múltiplos cartões com dia de vencimento e melhor dia de compra.
  * Lançamento de compras à vista, parceladas (com cálculo automático de parcela atual/total por mês) e assinaturas recorrentes.
  * Ocultação inteligente de cartões pouco usados quando zerados.
* **🚗 Manutenção Veicular:**
  * Histórico completo de revisões, trocas de óleo, filtros, correias, fluidos e serviços realizados, com busca instantânea por peça ou observação.
* **⛺ Checklist de Camping:**
  * Lista alfabética (A–Z) de equipamentos com separação dinâmica entre itens faltantes e separados, contador de progresso e reset rápido para novas viagens.
* **🔐 Cofre Protegido (Criptografia Local):**
  * Proteção por PIN numérico utilizando **Web Crypto API (`PBKDF2` + `AES-GCM 256-bit`)**.
  * Os dados são criptografados diretamente no navegador antes de serem salvos localmente ou enviados para a nuvem.
* **☁️ Sincronização em Nuvem & Backup:**
  * **Armazenamento Local:** Persistência imediata via `localStorage` + cache offline via `Service Worker`.
  * **Nuvem (Google Sheets):** Sincronização automática bidirecional entre PC e celular via Google Apps Script (`GET`/`POST` protegido por token).
  * **Backup Manual:** Exportação e restauração completa em arquivo `.json`.

---

## 🛠️ Arquitetura e Tecnologias

* **Frontend:** HTML5, CSS3 (Mobile-First) e JavaScript Vanilla (ES6+).
* **PWA:** `manifest.json` e `service-worker.js` para instalação na tela inicial e funcionamento sem internet.
* **Segurança:** Criptografia ponta a ponta no cliente via `crypto.subtle` (Web Crypto API).
* **Backend / Sync:** Google Apps Script + Google Sheets atuando como armazenamento JSON privado.

---

## 📂 Estrutura do Repositório

```text
painel-dz/
├── index.html          # Estrutura principal e abas de navegação
├── estilo.css          # Estilização responsiva e temas visuais
├── app.js              # Lógica dos 5 módulos, criptografia e sync com Google Sheets
├── manifest.json       # Configurações de instalação PWA
├── service-worker.js   # Gerenciamento de cache offline
├── robots.txt          # Diretrizes de indexação
├── README.md           # Documentação do projeto
└── LICENSE             # Termos de direitos autorais e uso exclusivo
