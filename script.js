// Configurações
const API_URL = 'https://sistema-ordens-backend.onrender.com/api/ordens';

// ========== DADOS DOS PRODUTOS ==========
const produtos = [
    {
        id: 1,
        nome: "Betoneira 400L Profissional",
        categoria: "betoneiras",
        preco: 2499.00,
        imagem: "fas fa-mixer",
        descricao: "Betoneira profissional com capacidade para 400 litros, ideal para obras de médio e grande porte.",
        especificacoes: ["Capacidade: 400L", "Motor: 2HP", "Voltagem: 220V", "Garantia: 12 meses"]
    },
    {
        id: 2,
        nome: "Compactador de Solo Vibratório",
        categoria: "compactadores",
        preco: 3299.00,
        imagem: "fas fa-compress-arrows-alt",
        descricao: "Compactador de solo profissional com sistema vibratório para máxima compactação.",
        especificacoes: ["Força: 8KN", "Largura: 500mm", "Motor: 6.5HP", "Peso: 85kg"]
    },
    {
        id: 3,
        nome: "Andaime Metálico Profissional",
        categoria: "ferramentas",
        preco: 1799.00,
        imagem: "fas fa-layer-group",
        descricao: "Andaime metálico tubular com acessórios completos para montagem segura.",
        especificacoes: ["Altura máxima: 20m", "Material: Aço", "Capacidade: 200kg", "Inclui rodízios"]
    },
    {
        id: 4,
        nome: "Gerador de Energia 5kW",
        categoria: "geradores",
        preco: 4199.00,
        imagem: "fas fa-bolt",
        descricao: "Gerador a diesel com potência de 5kW, ideal para canteiros de obras.",
        especificacoes: ["Potência: 5kW", "Combustível: Diesel", "Autonomia: 8h", "Silencioso"]
    },
    {
        id: 5,
        nome: "Martelete Demolidor 1500W",
        categoria: "ferramentas",
        preco: 899.00,
        imagem: "fas fa-hammer",
        descricao: "Martelete demolidor profissional com 1500W de potência para serviços pesados.",
        especificacoes: ["Potência: 1500W", "Impacto: 8J", "Velocidade: 1400rpm", "Inclui maleta"]
    },
    {
        id: 6,
        nome: "Cortadora de Piso 7.5HP",
        categoria: "ferramentas",
        preco: 1599.00,
        imagem: "fas fa-cut",
        descricao: "Cortadora de piso profissional com disco de 350mm para cortes precisos.",
        especificacoes: ["Motor: 7.5HP", "Disco: 350mm", "Profundidade: 125mm", "Água integrada"]
    },
    {
        id: 7,
        nome: "Betoneira 150L Compacta",
        categoria: "betoneiras",
        preco: 1299.00,
        imagem: "fas fa-mixer",
        descricao: "Betoneira compacta ideal para pequenas obras e reformas residenciais.",
        especificacoes: ["Capacidade: 150L", "Motor: 1HP", "Voltagem: 110V/220V", "Portátil"]
    },
    {
        id: 8,
        nome: "Gerador Inverter 3kW",
        categoria: "geradores",
        preco: 2899.00,
        imagem: "fas fa-bolt",
        descricao: "Gerador inverter silencioso com tecnologia moderna para equipamentos sensíveis.",
        especificacoes: ["Potência: 3kW", "Tecnologia: Inverter", "Nível ruído: 58dB", "Econômico"]
    }
];

// ========== CARRINHO DE COMPRAS ==========
let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

function salvarCarrinho() {
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
    atualizarContadorCarrinho();
}

function atualizarContadorCarrinho() {
    const countElement = document.getElementById('cart-count');
    if (countElement) {
        const totalItens = carrinho.reduce((total, item) => total + item.quantidade, 0);
        countElement.textContent = totalItens;
    }
}

function adicionarAoCarrinho(produtoId, quantidade = 1) {
    const produto = produtos.find(p => p.id === produtoId);
    if (!produto) return;

    const itemExistente = carrinho.find(item => item.id === produtoId);
    
    if (itemExistente) {
        itemExistente.quantidade += quantidade;
    } else {
        carrinho.push({
            id: produto.id,
            nome: produto.nome,
            preco: produto.preco,
            quantidade: quantidade,
            imagem: produto.imagem
        });
    }
    
    salvarCarrinho();
    mostrarNotificacao(`${produto.nome} adicionado ao carrinho!`);
}

function removerDoCarrinho(produtoId) {
    carrinho = carrinho.filter(item => item.id !== produtoId);
    salvarCarrinho();
    if (window.location.pathname.includes('compra.html')) {
        carregarCarrinho();
    }
}

function atualizarQuantidade(produtoId, novaQuantidade) {
    if (novaQuantidade < 1) {
        removerDoCarrinho(produtoId);
        return;
    }
    
    const item = carrinho.find(item => item.id === produtoId);
    if (item) {
        item.quantidade = novaQuantidade;
        salvarCarrinho();
        if (window.location.pathname.includes('compra.html')) {
            carregarCarrinho();
        }
    }
}

// ========== PÁGINA INICIAL ==========
function carregarProdutos(categoria = 'todos') {
    const grid = document.getElementById('grid-produtos');
    if (!grid) return;

    const produtosFiltrados = categoria === 'todos' 
        ? produtos 
        : produtos.filter(p => p.categoria === categoria);

    grid.innerHTML = produtosFiltrados.map(produto => `
        <div class="produto-card" onclick="abrirModalProduto(${produto.id})">
            <div class="produto-imagem">
                <i class="${produto.imagem}"></i>
            </div>
            <div class="produto-info">
                <h3>${produto.nome}</h3>
                <p class="produto-desc">${produto.descricao}</p>
                <p class="produto-preco">R$ ${produto.preco.toFixed(2)}</p>
                <div class="produto-acoes">
                    <button class="btn btn-primary" onclick="event.stopPropagation(); adicionarAoCarrinho(${produto.id})">
                        <i class="fas fa-cart-plus"></i> Adicionar
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function abrirModalProduto(produtoId) {
    const produto = produtos.find(p => p.id === produtoId);
    if (!produto) return;

    const modal = document.getElementById('product-modal');
    const content = document.getElementById('modal-product-details');
    
    content.innerHTML = `
        <h2>${produto.nome}</h2>
        <div class="produto-imagem" style="margin: 1rem 0;">
            <i class="${produto.imagem} fa-4x"></i>
        </div>
        <p style="margin-bottom: 1rem;">${produto.descricao}</p>
        
        <h3 style="margin-bottom: 0.5rem;">Especificações:</h3>
        <ul style="margin-bottom: 1.5rem;">
            ${produto.especificacoes.map(spec => `<li>${spec}</li>`).join('')}
        </ul>
        
        <div style="display: flex; justify-content: space-between; align-items: center;">
            <span class="produto-preco" style="font-size: 1.5rem;">R$ ${produto.preco.toFixed(2)}</span>
            <button class="btn btn-success" onclick="adicionarAoCarrinho(${produto.id}); fecharModal('product-modal')">
                <i class="fas fa-cart-plus"></i> Adicionar ao Carrinho
            </button>
        </div>
    `;
    
    modal.style.display = 'block';
}

function fecharModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// ========== PÁGINA DE COMPRA ==========
function carregarCarrinho() {
    const container = document.getElementById('carrinho-itens');
    const subtotalElement = document.getElementById('subtotal');
    const totalElement = document.getElementById('total-geral');
    const resumoElement = document.getElementById('resumo-itens');
    
    if (!container) return;

    if (carrinho.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 2rem; color: var(--text-light);">
                <i class="fas fa-shopping-cart fa-3x" style="margin-bottom: 1rem;"></i>
                <h3>Seu carrinho está vazio</h3>
                <p>Adicione alguns produtos para continuar</p>
                <a href="index.html" class="btn btn-primary" style="margin-top: 1rem;">
                    <i class="fas fa-shopping-bag"></i> Continuar Comprando
                </a>
            </div>
        `;
        if (document.getElementById('btn-continuar')) {
            document.getElementById('btn-continuar').style.display = 'none';
        }
        return;
    }

    let subtotal = 0;
    
    container.innerHTML = carrinho.map(item => {
        const itemTotal = item.preco * item.quantidade;
        subtotal += itemTotal;
        
        return `
            <div class="carrinho-item">
                <div style="width: 60px; height: 60px; background: var(--light); border-radius: var(--radius); display: flex; align-items: center; justify-content: center;">
                    <i class="${item.imagem}"></i>
                </div>
                <div class="item-info">
                    <h4>${item.nome}</h4>
                    <p class="item-preco">R$ ${item.preco.toFixed(2)}</p>
                </div>
                <div class="item-quantidade">
                    <button class="quantidade-btn" onclick="atualizarQuantidade(${item.id}, ${item.quantidade - 1})">-</button>
                    <span>${item.quantidade}</span>
                    <button class="quantidade-btn" onclick="atualizarQuantidade(${item.id}, ${item.quantidade + 1})">+</button>
                </div>
                <button class="remover-item" onclick="removerDoCarrinho(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    }).join('');

    const frete = calcularFreteValor();
    const total = subtotal + frete;

    if (subtotalElement) subtotalElement.textContent = `R$ ${subtotal.toFixed(2)}`;
    if (document.getElementById('frete')) {
        document.getElementById('frete').textContent = `R$ ${frete.toFixed(2)}`;
    }
    if (totalElement) totalElement.innerHTML = `<strong>R$ ${total.toFixed(2)}</strong>`;

    // Atualizar resumo
    if (resumoElement) {
        resumoElement.innerHTML = carrinho.map(item => `
            <div class="resumo-item">
                <span>${item.nome} x${item.quantidade}</span>
                <span>R$ ${(item.preco * item.quantidade).toFixed(2)}</span>
            </div>
        `).join('');
        
        document.getElementById('resumo-subtotal').textContent = `R$ ${subtotal.toFixed(2)}`;
        document.getElementById('resumo-frete').textContent = `R$ ${frete.toFixed(2)}`;
        document.getElementById('resumo-total').innerHTML = `<strong>R$ ${total.toFixed(2)}</strong>`;
    }

    if (document.getElementById('btn-continuar')) {
        document.getElementById('btn-continuar').style.display = 'block';
    }
}

function calcularFreteValor() {
    const totalItens = carrinho.reduce((total, item) => total + item.quantidade, 0);
    return totalItens * 50;
}

function calcularFrete() {
    const cep = document.getElementById('cep').value;
    if (cep && cep.length === 8) {
        const frete = calcularFreteValor();
        if (document.getElementById('frete')) {
            document.getElementById('frete').textContent = `R$ ${frete.toFixed(2)}`;
        }
        if (document.getElementById('resumo-frete')) {
            document.getElementById('resumo-frete').textContent = `R$ ${frete.toFixed(2)}`;
        }
        
        const subtotal = carrinho.reduce((total, item) => total + (item.preco * item.quantidade), 0);
        const total = subtotal + frete;
        
        if (document.getElementById('total-geral')) {
            document.getElementById('total-geral').innerHTML = `<strong>R$ ${total.toFixed(2)}</strong>`;
        }
        if (document.getElementById('resumo-total')) {
            document.getElementById('resumo-total').innerHTML = `<strong>R$ ${total.toFixed(2)}</strong>`;
        }
    }
}

function avancarParaEntrega() {
    if (carrinho.length === 0) {
        mostrarNotificacao('Adicione produtos ao carrinho antes de continuar!');
        return;
    }
    
    document.querySelector('.carrinho-section').style.display = 'none';
    document.getElementById('form-entrega').style.display = 'block';
}

function voltarParaCarrinho() {
    document.querySelector('.carrinho-section').style.display = 'block';
    document.getElementById('form-entrega').style.display = 'none';
}

async function finalizarCompra(event) {
    event.preventDefault();
    
    const venda = {
        cliente: document.getElementById('cliente').value,
        email: document.getElementById('email').value,
        telefone: document.getElementById('telefone').value,
        cep: document.getElementById('cep').value,
        endereco: document.getElementById('endereco').value,
        numero: document.getElementById('numero').value,
        complemento: document.getElementById('complemento').value,
        bairro: document.getElementById('bairro').value,
        cidade: document.getElementById('cidade').value,
        estado: document.getElementById('estado').value,
        produtos: carrinho,
        subtotal: carrinho.reduce((total, item) => total + (item.preco * item.quantidade), 0),
        frete: calcularFreteValor(),
        total: carrinho.reduce((total, item) => total + (item.preco * item.quantidade), 0) + calcularFreteValor(),
        status: 'pendente',
        data: new Date().toISOString()
    };
    
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(venda)
        });
        
        if (response.ok) {
            // Limpar carrinho
            carrinho = [];
            salvarCarrinho();
            
            // Mostrar mensagem de sucesso
            document.getElementById('resultado-mensagem').innerHTML = `
                <div style="text-align: center;">
                    <i class="fas fa-check-circle" style="font-size: 4rem; color: var(--success); margin-bottom: 1rem;"></i>
                    <h2 style="color: var(--success); margin-bottom: 1rem;">Compra Realizada com Sucesso!</h2>
                    <p><strong>Número do Pedido:</strong> #${Date.now()}</p>
                    <p><strong>Total:</strong> R$ ${venda.total.toFixed(2)}</p>
                    <p style="margin-top: 1rem;">Em breve entraremos em contato para confirmar a entrega.</p>
                    <p>Obrigado por comprar na Construmaq! 🏗️</p>
                </div>
            `;
            document.getElementById('resultado').style.display = 'block';
        } else {
            throw new Error('Erro na resposta da API');
        }
    } catch (error) {
        console.error('❌ Erro:', error);
        document.getElementById('resultado-mensagem').innerHTML = `
            <div style="text-align: center;">
                <i class="fas fa-exclamation-triangle" style="font-size: 4rem; color: var(--accent); margin-bottom: 1rem;"></i>
                <h2 style="color: var(--accent); margin-bottom: 1rem;">Erro ao Processar Compra</h2>
                <p>Tente novamente em alguns instantes.</p>
            </div>
        `;
        document.getElementById('resultado').style.display = 'block';
    }
}

function fecharResultado() {
    document.getElementById('resultado').style.display = 'none';
    window.location.href = 'index.html';
}

// ========== PAINEL DE CONTROLE ==========
let todasVendas = [];

async function carregarVendas() {
    try {
        console.log('🔄 Carregando vendas da API...');
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status}`);
        }
        
        todasVendas = await response.json();
        console.log('✅ Vendas carregadas:', todasVendas);
        filtrarVendas();
    } catch (error) {
        console.error('❌ Erro ao carregar vendas:', error);
        const lista = document.getElementById('vendas-list');
        if (lista) {
            lista.innerHTML = `
                <div style="text-align: center; padding: 2rem; color: var(--accent);">
                    <i class="fas fa-exclamation-triangle fa-3x" style="margin-bottom: 1rem;"></i>
                    <h3>Erro ao carregar vendas</h3>
                    <p>Verifique a conexão com o servidor.</p>
                    <p style="font-size: 0.9rem; margin-top: 0.5rem;">${error.message}</p>
                    <button class="btn btn-primary" onclick="carregarVendas()" style="margin-top: 1rem;">
                        <i class="fas fa-redo"></i> Tentar Novamente
                    </button>
                </div>
            `;
        }
    }
}

function filtrarVendas() {
    const statusFiltro = document.getElementById('filtro-status')?.value || 'todos';
    const dataFiltro = document.getElementById('filtro-data')?.value || 'todos';
    const busca = document.getElementById('busca')?.value.toLowerCase() || '';

    let vendasFiltradas = todasVendas;

    // Filtro por status
    if (statusFiltro !== 'todos') {
        vendasFiltradas = vendasFiltradas.filter(v => v.status === statusFiltro);
    }

    // Filtro por data
    if (dataFiltro !== 'todos') {
        const hoje = new Date();
        vendasFiltradas = vendasFiltradas.filter(v => {
            const dataVenda = new Date(v.data);
            switch (dataFiltro) {
                case 'hoje':
                    return dataVenda.toDateString() === hoje.toDateString();
                case 'semana':
                    const umaSemanaAtras = new Date(hoje.getTime() - 7 * 24 * 60 * 60 * 1000);
                    return dataVenda >= umaSemanaAtras;
                case 'mes':
                    return dataVenda.getMonth() === hoje.getMonth() && dataVenda.getFullYear() === hoje.getFullYear();
                default:
                    return true;
            }
        });
    }

    // Filtro por busca
    if (busca) {
        vendasFiltradas = vendasFiltradas.filter(v => 
            (v.cliente && v.cliente.toLowerCase().includes(busca)) ||
            (v.email && v.email.toLowerCase().includes(busca)) ||
            (v.produtos && Array.isArray(v.produtos) && v.produtos.some(p => p.nome && p.nome.toLowerCase().includes(busca))) ||
            (v.produto && v.produto.toLowerCase().includes(busca))
        );
    }

    atualizarEstatisticas(vendasFiltradas);
    exibirVendas(vendasFiltradas);
}

function atualizarEstatisticas(vendas) {
    const totalVendas = vendas.length;
    const vendasPendentes = vendas.filter(v => v.status === 'pendente').length;
    const vendasConcluidas = vendas.filter(v => v.status === 'concluida').length;
    
    const receitaTotal = vendas.reduce((total, v) => {
        if (v.total) return total + v.total;
        if (v.subtotal && v.frete) return total + v.subtotal + v.frete;
        if (Array.isArray(v.produtos)) {
            return total + v.produtos.reduce((sum, p) => sum + (p.preco * p.quantidade), 0) + (v.frete || 0);
        }
        return total + (v.subtotal || 0);
    }, 0);

    if (document.getElementById('total-vendas')) {
        document.getElementById('total-vendas').textContent = totalVendas;
    }
    if (document.getElementById('vendas-pendentes')) {
        document.getElementById('vendas-pendentes').textContent = vendasPendentes;
    }
    if (document.getElementById('vendas-concluidas')) {
        document.getElementById('vendas-concluidas').textContent = vendasConcluidas;
    }
    if (document.getElementById('receita-total')) {
        document.getElementById('receita-total').textContent = `R$ ${receitaTotal.toFixed(2)}`;
    }
}

function exibirVendas(vendas) {
    const lista = document.getElementById('vendas-list');
    if (!lista) return;
    
    if (vendas.length === 0) {
        lista.innerHTML = `
            <div style="text-align: center; padding: 3rem; color: var(--text-light);">
                <i class="fas fa-search fa-3x" style="margin-bottom: 1rem;"></i>
                <h3>Nenhuma venda encontrada</h3>
                <p>Tente alterar os filtros ou faça uma nova busca.</p>
            </div>
        `;
        return;
    }

    // Ordenar por data (mais recente primeiro)
    vendas.sort((a, b) => new Date(b.data) - new Date(a.data));

    lista.innerHTML = vendas.map(venda => {
        const statusClass = venda.status === 'concluida' ? 'status-concluida' : 'status-pendente';
        const statusText = venda.status === 'concluida' ? '✅ CONCLUÍDA' : '⏳ PENDENTE';
        
        const cliente = venda.cliente || 'Cliente não informado';
        const email = venda.email || 'E-mail não informado';
        const telefone = venda.telefone || 'Telefone não informado';
        
        let produtosTexto = 'Produto não especificado';
        let total = 0;
        
        if (Array.isArray(venda.produtos) && venda.produtos.length > 0) {
            produtosTexto = venda.produtos.map(p => `${p.nome} (x${p.quantidade})`).join(', ');
            total = venda.produtos.reduce((sum, p) => sum + (p.preco * p.quantidade), 0) + (venda.frete || 0);
        } else if (venda.produto) {
            produtosTexto = `${venda.produto} x${venda.quantidade || 1}`;
            total = venda.total || 0;
        } else {
            total = venda.total || venda.subtotal || 0;
        }

        const dataVenda = venda.data ? new Date(venda.data) : new Date();
        const dataFormatada = isNaN(dataVenda.getTime()) ? 'Data inválida' : dataVenda.toLocaleString('pt-BR');

        return `
            <div class="venda-item">
                <div class="venda-header">
                    <span class="venda-id">
                        #${venda._id ? venda._id.substring(0, 8) : 'N/A'}
                    </span>
                    <span class="venda-status ${statusClass}">${statusText}</span>
                </div>
                <div class="venda-info">
                    <div>
                        <p class="venda-cliente"><strong>${cliente}</strong></p>
                        <p class="venda-email">📧 ${email}</p>
                        <p class="venda-telefone">📞 ${telefone}</p>
                    </div>
                    <div>
                        <p class="venda-produto">🛍️ ${produtosTexto}</p>
                    </div>
                    <div>
                        <p class="venda-valor">💰 R$ ${total.toFixed(2)}</p>
                        <p class="venda-data">📅 ${dataFormatada}</p>
                    </div>
                </div>
                <div class="venda-actions">
                    <button class="btn btn-primary btn-sm" onclick="abrirDetalhesVenda('${venda._id}')" title="Ver detalhes completos">
                        <i class="fas fa-eye"></i> Abrir
                    </button>
                    <button class="btn btn-success btn-sm" onclick="marcarComoConcluida('${venda._id}')" ${venda.status === 'concluida' ? 'disabled' : ''} title="Marcar como concluída">
                        <i class="fas fa-check"></i>
                    </button>
                    <button class="btn btn-danger btn-sm" onclick="excluirVenda('${venda._id}')" title="Excluir venda">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

async function abrirDetalhesVenda(vendaId) {
    const venda = todasVendas.find(v => v._id === vendaId);
    if (!venda) {
        mostrarNotificacao('Venda não encontrada!', 'error');
        return;
    }

    const modal = document.getElementById('detalhes-modal');
    const content = document.getElementById('detalhes-venda');
    
    const cliente = venda.cliente || 'Não informado';
    const email = venda.email || 'Não informado';
    const telefone = venda.telefone || 'Não informado';
    
    const endereco = venda.endereco || 'Não informado';
    const numero = venda.numero || '';
    const complemento = venda.complemento || 'Não informado';
    const bairro = venda.bairro || 'Não informado';
    const cidade = venda.cidade || 'Não informado';
    const estado = venda.estado || 'Não informado';
    const cep = venda.cep || 'Não informado';
    
    let produtosHTML = '';
    let subtotal = 0;
    let frete = 0;
    let total = 0;
    
    if (Array.isArray(venda.produtos) && venda.produtos.length > 0) {
        produtosHTML = venda.produtos.map(p => {
            const itemTotal = p.preco * p.quantidade;
            subtotal += itemTotal;
            return `
                <div style="display: flex; justify-content: space-between; padding: 0.5rem 0; border-bottom: 1px solid var(--border);">
                    <div>
                        <strong>${p.nome}</strong><br>
                        <small>Quantidade: ${p.quantidade} | R$ ${p.preco.toFixed(2)} cada</small>
                    </div>
                    <span style="font-weight: bold;">R$ ${itemTotal.toFixed(2)}</span>
                </div>
            `;
        }).join('');
        frete = venda.frete || 0;
        total = subtotal + frete;
    } else if (venda.produto) {
        const quantidade = venda.quantidade || 1;
        const preco = venda.preco || 0;
        produtosHTML = `
            <div style="display: flex; justify-content: space-between; padding: 0.5rem 0; border-bottom: 1px solid var(--border);">
                <div>
                    <strong>${venda.produto}</strong><br>
                    <small>Quantidade: ${quantidade} | R$ ${preco.toFixed(2)} cada</small>
                </div>
                <span style="font-weight: bold;">R$ ${(preco * quantidade).toFixed(2)}</span>
            </div>
        `;
        subtotal = preco * quantidade;
        frete = venda.frete || 0;
        total = venda.total || (subtotal + frete);
    } else {
        produtosHTML = '<p>Produto não especificado</p>';
        subtotal = venda.subtotal || 0;
        frete = venda.frete || 0;
        total = venda.total || (subtotal + frete);
    }
    
    const dataVenda = venda.data ? new Date(venda.data) : new Date();
    const dataFormatada = isNaN(dataVenda.getTime()) ? 'Data inválida' : dataVenda.toLocaleString('pt-BR');

    content.innerHTML = `
        <div style="max-height: 80vh; overflow-y: auto;">
            <h2 style="color: var(--primary); border-bottom: 2px solid var(--primary); padding-bottom: 0.5rem;">
                🛒 Detalhes do Pedido #${venda._id ? venda._id.substring(0, 8) : 'N/A'}
            </h2>
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin: 2rem 0;">
                <div style="background: var(--light); padding: 1.5rem; border-radius: var(--radius);">
                    <h3 style="color: var(--primary); margin-bottom: 1rem;">👤 Dados do Cliente</h3>
                    <p><strong>Nome:</strong> ${cliente}</p>
                    <p><strong>E-mail:</strong> ${email}</p>
                    <p><strong>Telefone:</strong> ${telefone}</p>
                </div>
                
                <div style="background: var(--light); padding: 1.5rem; border-radius: var(--radius);">
                    <h3 style="color: var(--primary); margin-bottom: 1rem;">🚚 Endereço de Entrega</h3>
                    <p><strong>Endereço:</strong> ${endereco}, ${numero}</p>
                    <p><strong>Complemento:</strong> ${complemento}</p>
                    <p><strong>Bairro:</strong> ${bairro}</p>
                    <p><strong>Cidade/UF:</strong> ${cidade}/${estado}</p>
                    <p><strong>CEP:</strong> ${cep}</p>
                </div>
            </div>

            <div style="background: var(--light); padding: 1.5rem; border-radius: var(--radius); margin: 1rem 0;">
                <h3 style="color: var(--primary); margin-bottom: 1rem;">🛍️ Produtos do Pedido</h3>
                ${produtosHTML}
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin: 2rem 0;">
                <div style="background: var(--light); padding: 1.5rem; border-radius: var(--radius);">
                    <h3 style="color: var(--primary); margin-bottom: 1rem;">💰 Resumo Financeiro</h3>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                        <span>Subtotal:</span>
                        <span>R$ ${subtotal.toFixed(2)}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                        <span>Frete:</span>
                        <span>R$ ${frete.toFixed(2)}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; font-size: 1.2rem; font-weight: bold; border-top: 2px solid var(--border); padding-top: 0.5rem;">
                        <span>Total:</span>
                        <span style="color: var(--success);">R$ ${total.toFixed(2)}</span>
                    </div>
                </div>
                
                <div style="background: var(--light); padding: 1.5rem; border-radius: var(--radius);">
                    <h3 style="color: var(--primary); margin-bottom: 1rem;">📋 Informações do Pedido</h3>
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                        <span><strong>Status:</strong></span>
                        <span class="venda-status ${venda.status === 'concluida' ? 'status-concluida' : 'status-pendente'}" style="padding: 0.3rem 1rem;">
                            ${venda.status === 'concluida' ? '✅ CONCLUÍDA' : '⏳ PENDENTE'}
                        </span>
                    </div>
                    <div>
                        <p><strong>Data do Pedido:</strong></p>
                        <p>${dataFormatada}</p>
                    </div>
                </div>
            </div>

            <div style="display: flex; gap: 1rem; margin-top: 2rem; justify-content: center;">
                ${venda.status !== 'concluida' ? 
                    `<button class="btn btn-success" onclick="marcarComoConcluida('${venda._id}'); fecharModal('detalhes-modal')">
                        <i class="fas fa-check"></i> Marcar como Concluída
                    </button>` : 
                    ''
                }
                <button class="btn btn-danger" onclick="excluirVenda('${venda._id}'); fecharModal('detalhes-modal')">
                    <i class="fas fa-trash"></i> Excluir Venda
                </button>
                <button class="btn btn-secondary" onclick="fecharModal('detalhes-modal')">
                    <i class="fas fa-times"></i> Fechar
                </button>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
}

async function marcarComoConcluida(id) {
    if (!confirm('Deseja marcar esta venda como concluída?')) return;
    
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ status: 'concluida' })
        });
        
        if (response.ok) {
            carregarVendas();
            mostrarNotificacao('✅ Venda marcada como concluída!');
            fecharModal('detalhes-modal');
        } else {
            throw new Error('Erro na resposta da API');
        }
    } catch (error) {
        console.error('❌ Erro ao atualizar status:', error);
        mostrarNotificacao('❌ Erro ao atualizar status!', 'error');
    }
}

async function excluirVenda(id) {
    if (!confirm('Tem certeza que deseja excluir esta venda?\n⚠️ Esta ação não pode ser desfeita.')) return;
    
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            carregarVendas();
            mostrarNotificacao('✅ Venda excluída com sucesso!');
            fecharModal('detalhes-modal');
        } else {
            throw new Error('Erro na resposta da API');
        }
    } catch (error) {
        console.error('❌ Erro ao excluir venda:', error);
        mostrarNotificacao('❌ Erro ao excluir venda!', 'error');
    }
}

function exportarDados() {
    if (todasVendas.length === 0) {
        mostrarNotificacao('Nenhum dado para exportar!', 'error');
        return;
    }

    const dados = todasVendas.map(venda => ({
        'ID': venda._id,
        'Cliente': venda.cliente,
        'E-mail': venda.email,
        'Telefone': venda.telefone,
        'Produtos': Array.isArray(venda.produtos) 
            ? venda.produtos.map(p => `${p.nome} (x${p.quantidade})`).join(', ')
            : venda.produto,
        'Total': `R$ ${(venda.total || 0).toFixed(2)}`,
        'Status': venda.status,
        'Data': new Date(venda.data).toLocaleString('pt-BR')
    }));

    const csv = convertToCSV(dados);
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vendas-construmaq-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    
    mostrarNotificacao('📊 Dados exportados com sucesso!');
}

function convertToCSV(objArray) {
    const array = typeof objArray !== 'object' ? JSON.parse(objArray) : objArray;
    let str = Object.keys(array[0]).join(',') + '\r\n';

    for (let i = 0; i < array.length; i++) {
        let line = '';
        for (let index in array[i]) {
            if (line !== '') line += ',';
            line += `"${array[i][index]}"`;
        }
        str += line + '\r\n';
    }
    return str;
}

// ========== FUNÇÕES GERAIS ==========
function mostrarNotificacao(mensagem, tipo = 'success') {
    const notificacao = document.createElement('div');
    notificacao.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${tipo === 'success' ? 'var(--success)' : 'var(--accent)'};
        color: white;
        padding: 1rem 2rem;
        border-radius: var(--radius);
        box-shadow: var(--shadow);
        z-index: 3000;
        animation: slideIn 0.3s ease;
        max-width: 400px;
        word-wrap: break-word;
    `;
    notificacao.textContent = mensagem;
    
    document.body.appendChild(notificacao);
    
    setTimeout(() => {
        notificacao.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (document.body.contains(notificacao)) {
                document.body.removeChild(notificacao);
            }
        }, 300);
    }, 3000);
}

// ========== INICIALIZAÇÃO ==========
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar contador do carrinho
    atualizarContadorCarrinho();

    // Página inicial - Carregar produtos
    if (window.location.pathname.includes('index.html') || window.location.pathname.endsWith('/')) {
        carregarProdutos();
        
        // Configurar filtros
        document.querySelectorAll('.filtro-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                document.querySelectorAll('.filtro-btn').forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                carregarProdutos(this.dataset.categoria);
            });
        });
    }

    // Página de compra - Carregar carrinho
    if (window.location.pathname.includes('compra.html')) {
        carregarCarrinho();
    }

    // Painel de controle - Carregar vendas
    if (window.location.pathname.includes('controle.html')) {
        carregarVendas();
    }

    // Configurar modais
    document.querySelectorAll('.close-modal').forEach(closeBtn => {
        closeBtn.addEventListener('click', function() {
            this.closest('.modal').style.display = 'none';
        });
    });

    window.addEventListener('click', function(event) {
        document.querySelectorAll('.modal').forEach(modal => {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
    });
});

// Adicionar estilos de animação
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    .venda-actions {
        display: flex;
        gap: 0.5rem;
        align-items: center;
    }
    
    .btn-sm {
        padding: 0.4rem 0.8rem;
        font-size: 0.85rem;
    }
`;
document.head.appendChild(style);