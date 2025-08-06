let vendedores = [];
let graficoMetas = null;
let graficoLoja = null;

// Função para formatar valores em Reais
function formatarMoeda(valor) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// Função para adicionar vendedor
function adicionarVendedor() {
    const nome = document.getElementById('vendedor').value;
    const meta = parseFloat(document.getElementById('meta').value);
    const atingido = parseFloat(document.getElementById('atingido').value);

    if (!nome || isNaN(meta) || isNaN(atingido)) {
        alert('Por favor, preencha todos os campos corretamente!');
        return;
    }

    const vendedor = {
        nome,
        meta,
        atingido,
        percentual: (atingido / meta) * 100
    };

    vendedores.push(vendedor);
    atualizarTabela();
    atualizarTotais();
    atualizarGraficos();
    limparFormulario();
}

// Função para remover vendedor
function removerVendedor(index) {
    vendedores.splice(index, 1);
    atualizarTabela();
    atualizarTotais();
    atualizarGraficos();
}

// Função para atualizar a tabela
function atualizarTabela() {
    const tbody = document.querySelector('#tabelaVendedores tbody');
    tbody.innerHTML = '';

    vendedores.forEach((vendedor, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${vendedor.nome}</td>
            <td>${formatarMoeda(vendedor.meta)}</td>
            <td>${formatarMoeda(vendedor.atingido)}</td>
            <td>${vendedor.percentual.toFixed(2)}%</td>
            <td>
                <button class="btn-remove" onclick="removerVendedor(${index})">Remover</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// Função para atualizar os totais
function atualizarTotais() {
    const metaTotal = vendedores.reduce((total, vendedor) => total + vendedor.meta, 0);
    const atingidoTotal = vendedores.reduce((total, vendedor) => total + vendedor.atingido, 0);
    const percentualTotal = metaTotal > 0 ? (atingidoTotal / metaTotal) * 100 : 0;

    document.getElementById('metaTotal').textContent = formatarMoeda(metaTotal);
    document.getElementById('atingidoTotal').textContent = formatarMoeda(atingidoTotal);
    document.getElementById('percentualTotal').textContent = `${percentualTotal.toFixed(2)}%`;
}

// Função para atualizar os gráficos
function atualizarGraficos() {
    atualizarGraficoVendedores();
    atualizarGraficoLoja();
}

// Função para atualizar o gráfico de vendedores
function atualizarGraficoVendedores() {
    const ctx = document.getElementById('graficoMetas').getContext('2d');
    
    if (graficoMetas) {
        graficoMetas.destroy();
    }

    const coresAtingido = vendedores.map(v => {
        const percentual = v.percentual;
        if (percentual < 98) {
            return '#DC143C'; // vermelho
        } else if (percentual < 100) {
            return '#d8bb15ff'; // amarelo
        } else {
            return '#128a12ff'; // verde
        }
    });

    graficoMetas = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: vendedores.map(v => v.nome),
            datasets: [
                {
                    label: 'Meta',
                    data: vendedores.map(v => v.meta),
                    backgroundColor: '#9c9494ff',
                    borderColor: '#9c9494ff',
                    borderWidth: 1
                },
                {
                    label: 'Atingido',
                    data: vendedores.map(v => v.atingido),
                    backgroundColor: coresAtingido,
                    borderColor: coresAtingido,
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        display: false
                    },
                    ticks: {
                        callback: function(value) {
                            return formatarMoeda(value);
                        },
                        color: '#000'
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#000'
                    }
                }
            },
            plugins: {
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `${context.dataset.label}: ${formatarMoeda(context.raw)}`;
                        }
                    }
                },
                title: {
                    display: false
                },
                legend: {
                    position: 'top'
                }
            }
        }
    });
}

// Função para atualizar o gráfico da loja
function atualizarGraficoLoja() {
    const ctx = document.getElementById('graficoLoja').getContext('2d');

    if (graficoLoja) {
        graficoLoja.destroy();
    }

    const metaTotal = vendedores.reduce((total, vendedor) => total + vendedor.meta, 0);
    const atingidoTotal = vendedores.reduce((total, vendedor) => total + vendedor.atingido, 0);
    const percentualTotal = metaTotal > 0 ? (atingidoTotal / metaTotal) * 100 : 0;

    let corAtingido;
    if (percentualTotal < 98) {
        corAtingido = '#DC143C'; // vermelho
    } else if (percentualTotal < 100) {
        corAtingido = '#d8bb15ff'; // amarelo
    } else {
        corAtingido = '#128a12ff'; // verde
    }

    graficoLoja = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Desempenho Total da Loja'],
            datasets: [
                {
                    label: 'Meta Total',
                    data: [metaTotal],
                    backgroundColor: '#9c9494ff',
                    borderColor: '#9c9494ff',
                    borderWidth: 1
                },
                {
                    label: 'Total Atingido',
                    data: [atingidoTotal],
                    backgroundColor: corAtingido,
                    borderColor: corAtingido,
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        display: false
                    },
                    ticks: {
                        callback: function(value) {
                            return formatarMoeda(value);
                        },
                        color: '#000'
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#000'
                    }
                }
            },
            plugins: {
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `${context.dataset.label}: ${formatarMoeda(context.raw)}`;
                        }
                    }
                },
                title: {
                    display: false
                },
                legend: {
                    position: 'top'
                }
            }
        }
    });
}


// Função para limpar o formulário
function limparFormulario() {
    document.getElementById('vendedor').value = '';
    document.getElementById('meta').value = '';
    document.getElementById('atingido').value = '';
}
