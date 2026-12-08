<!DOCTYPE html>
<html lang="pt-br">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Painel | Campo Forte Agro</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../css/admin.css">
</head>
<body>
  <div id="login"></div>
  <div id="dashboard" class="dashboard" hidden>
    <header class="admin-header">
      <a class="admin-brand" href="./">
        <span class="admin-mark">CF</span>
        <span><strong>Campo Forte <em>Agro</em></strong><small>Área de atendimento</small></span>
      </a>
      <a class="logout" href="../api/logout.php">Sair <span aria-hidden="true">↗</span></a>
    </header>

    <main class="admin-main">
      <div class="page-heading">
        <div>
          <p class="eyebrow">ROTINA DA LOJA</p>
          <h1>Pedidos</h1>
          <p class="heading-copy">Acompanhe os pedidos e mantenha o atendimento em dia.</p>
        </div>
        <span class="live-label"><span></span> Painel de atendimento</span>
      </div>

      <section class="summary-grid" aria-label="Resumo de pedidos">
        <article class="summary-card"><span class="summary-label">Pedidos recebidos</span><strong id="total">0</strong><small>Todos os status</small></article>
        <article class="summary-card"><span class="summary-label">Novos pedidos</span><strong id="novos">0</strong><small>Aguardando primeiro contato</small></article>
        <article class="summary-card"><span class="summary-label">Confirmados</span><strong id="confirmados">0</strong><small>Negociação concluída</small></article>
        <article class="summary-card summary-total"><span class="summary-label">Valor total solicitado</span><strong id="valor">R$ 0</strong><small>Soma dos pedidos recebidos</small></article>
      </section>

      <section class="orders-panel">
        <div class="orders-heading">
          <div><h2>Lista de pedidos</h2><p>Busque um cliente ou filtre pelo andamento.</p></div>
          <div class="filters">
            <label class="search-field"><span aria-hidden="true">⌕</span><input id="search" type="search" placeholder="Nome, telefone, cidade ou código" aria-label="Buscar pedidos"></label>
            <select id="status" aria-label="Filtrar por status">
              <option value="">Todos os status</option>
              <option value="novo">Novo</option>
              <option value="em_contato">Em contato</option>
              <option value="confirmado">Confirmado</option>
              <option value="enviado">Enviado</option>
              <option value="entregue">Entregue</option>
              <option value="cancelado">Cancelado</option>
            </select>
          </div>
        </div>
        <div class="orders-list" id="orders" aria-live="polite"></div>
      </section>
    </main>
  </div>

<script>
let pedidos = [];

const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
}[char]));
const money = value => Number(value || 0).toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'});
const statusNames = {
  novo: 'Novo',
  em_contato: 'Em contato',
  confirmado: 'Confirmado',
  enviado: 'Enviado',
  entregue: 'Entregue',
  cancelado: 'Cancelado'
};

async function check() {
  try {
    const response = await fetch('../api/admin-pedidos.php');
    if (response.status === 401) {
      showLogin();
      return;
    }
    const result = await response.json();
    if (!response.ok || !result.success) throw new Error(result.message || 'Não foi possível carregar os pedidos.');
    pedidos = Array.isArray(result.pedidos) ? result.pedidos : [];
    showDashboard();
    render();
  } catch (error) {
    showLogin(error.message || 'Não foi possível conectar ao painel.');
  }
}

function showLogin(message = '') {
  document.getElementById('dashboard').hidden = true;
  const login = document.getElementById('login');
  login.innerHTML = `
    <main class="login-layout">
      <section class="login-story">
        <a class="admin-brand login-brand" href="../index.html">
          <span class="admin-mark">CF</span>
          <span><strong>Campo Forte <em>Agro</em></strong><small>Parceria de quem vive o campo</small></span>
        </a>
        <div class="login-copy">
          <p class="eyebrow">ATENDIMENTO CAMPO FORTE</p>
          <h1>Um bom atendimento começa por aqui.</h1>
          <p>Acesse os pedidos recebidos e dê continuidade à conversa com cada cliente.</p>
        </div>
        <span class="login-footnote">Novo Planalto · Goiás</span>
      </section>
      <section class="login-side">
        <form class="login-card" id="loginForm">
          <p class="eyebrow">ÁREA RESTRITA</p>
          <h2>Entrar no painel</h2>
          <p class="login-intro">Use suas credenciais de administrador.</p>
          <label for="username">Usuário</label>
          <input id="username" name="usuario" autocomplete="username" required placeholder="Seu usuário">
          <label for="password">Senha</label>
          <input id="password" name="senha" type="password" autocomplete="current-password" required placeholder="Sua senha">
          <p class="login-error" id="loginError" role="alert">${esc(message)}</p>
          <button type="submit" class="login-submit">Acessar painel <span aria-hidden="true">→</span></button>
          <a class="back-to-store" href="../index.html">Voltar à loja</a>
        </form>
      </section>
    </main>`;

  document.getElementById('loginForm').addEventListener('submit', async event => {
    event.preventDefault();
    const button = event.currentTarget.querySelector('button');
    const error = document.getElementById('loginError');
    button.disabled = true;
    error.textContent = '';
    try {
      const response = await fetch('../api/login.php', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(Object.fromEntries(new FormData(event.currentTarget)))
      });
      if (!response.ok) throw new Error('Usuário ou senha inválidos.');
      location.reload();
    } catch (reason) {
      error.textContent = reason.message || 'Não foi possível entrar.';
      button.disabled = false;
    }
  });
}

function showDashboard() {
  document.getElementById('login').innerHTML = '';
  document.getElementById('dashboard').hidden = false;
}

function field(label, value) {
  return `<div class="order-field"><span>${label}</span><strong>${esc(value || '-')}</strong></div>`;
}

function render() {
  const query = document.getElementById('search').value.trim().toLowerCase();
  const selectedStatus = document.getElementById('status').value;
  const filtered = pedidos.filter(order =>
    (!selectedStatus || order.status === selectedStatus) &&
    JSON.stringify(order).toLowerCase().includes(query)
  );

  document.getElementById('total').textContent = pedidos.length;
  document.getElementById('novos').textContent = pedidos.filter(order => order.status === 'novo').length;
  document.getElementById('confirmados').textContent = pedidos.filter(order => order.status === 'confirmado').length;
  document.getElementById('valor').textContent = money(pedidos.reduce((sum, order) => sum + Number(order.total || 0), 0));

  document.getElementById('orders').innerHTML = filtered.length ? filtered.map(order => {
    const phone = String(order.telefone || '').replace(/\D/g, '');
    const message = encodeURIComponent(`Olá ${order.nome}, aqui é da Campo Forte Agro. Estou entrando em contato sobre seu pedido ${order.codigo} de ${order.produto_nome}.`);
    const created = order.criado_em ? new Date(String(order.criado_em).replace(' ', 'T')).toLocaleString('pt-BR') : '';
    return `
      <article class="order-card">
        <div class="order-topline">
          <div><span class="order-code">${esc(order.codigo)}</span><time>${esc(created)}</time></div>
          <span class="status-pill status-${esc(order.status)}">${esc(statusNames[order.status] || order.status)}</span>
        </div>
        <h3>${esc(order.produto_nome)}</h3>
        <div class="order-details">
          ${field('Cliente', order.nome)}
          ${field('Telefone', order.telefone)}
          ${field('CPF / CNPJ', order.documento)}
          ${field('E-mail', order.email)}
          ${field('Quantidade', order.quantidade)}
          ${field('Total', money(order.total))}
          ${field('Endereço', `${order.endereco || ''}, ${order.numero || ''}`)}
          ${field('Bairro', order.bairro)}
          ${field('Cidade / UF', [order.cidade, order.estado].filter(Boolean).join(' / '))}
          ${field('CEP', order.cep)}
          ${field('Pagamento', order.pagamento)}
          ${field('Observações', order.observacoes)}
        </div>
        <div class="order-actions">
          <a class="action-whatsapp" href="https://wa.me/${phone}?text=${message}" target="_blank" rel="noopener">Chamar no WhatsApp <span aria-hidden="true">↗</span></a>
          <a class="action-call" href="tel:${encodeURIComponent(order.telefone || '')}">Ligar</a>
          <label class="status-select-label">Andamento
            <select onchange="changeStatus(${Number(order.id)}, this.value)" aria-label="Alterar status do pedido ${esc(order.codigo)}">
              <option value="">Alterar status</option>
              ${Object.entries(statusNames).map(([value, name]) =>
                `<option value="${value}" ${value === order.status ? 'selected' : ''}>${name}</option>`
              ).join('')}
            </select>
          </label>
        </div>
      </article>`;
  }).join('') : '<div class="empty-state"><span>⌕</span><strong>Nenhum pedido por aqui</strong><p>Ajuste a busca ou o filtro para ver outros resultados.</p></div>';
}

async function changeStatus(id, status) {
  if (!status) return;
  try {
    const response = await fetch('../api/admin-pedidos.php', {
      method: 'PATCH',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({id, status})
    });
    const result = await response.json();
    if (!response.ok || !result.success) throw new Error(result.message || 'Não foi possível alterar o status.');
    await check();
  } catch (error) {
    alert(error.message || 'Não foi possível alterar o status.');
  }
}

document.getElementById('search').addEventListener('input', render);
document.getElementById('status').addEventListener('change', render);
check();
</script>
</body>
</html>
