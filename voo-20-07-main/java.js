// ==============================================================================
// 4. INICIALIZAÇÃO DA INTERFACE E EVENT LISTENERS (PROTEGIDO)
// ==============================================================================

document.addEventListener("DOMContentLoaded", function () {
    // 1. Preenchimento Inicial
    if (document.getElementById('id-jato')) document.getElementById('id-jato').innerText = meuJato.codigo;
    if (document.getElementById('id-carga')) document.getElementById('id-carga').innerText = meuCargueiro.codigo;
    if (document.getElementById('cap-max')) document.getElementById('cap-max').innerText = meuCargueiro.capacidadeMaxima;
    if (document.getElementById('id-seguro')) document.getElementById('id-seguro').innerText = meuVooSeguro.apenasCodigo;
    
    atualizarTelaCombustivel();
    atualizarInterfaceVIP();

    // 2. Botões do Voo Seguro
    const btnGastar = document.getElementById("btnGastar");
    if (btnGastar) {
        btnGastar.addEventListener("click", () => {
            meuVooSeguro.gastarCombustivel(15);
            atualizarTelaCombustivel();
        });
    }

    const btnAbastecer = document.getElementById("btnAbastecerSeguro");
    if (btnAbastecer) {
        btnAbastecer.addEventListener("click", () => {
            meuVooSeguro.abastecer = 10; 
            atualizarTelaCombustivel();
        });
    }

    // 3. Botão de Registro de Voo
    const btnRegistrar = document.getElementById('btn-registrar');
    if (btnRegistrar) {
        btnRegistrar.addEventListener('click', function() {
            const cod = document.getElementById('novo-codigo')?.value.trim();
            const orig = document.getElementById('nova-origem')?.value.trim();
            const dest = document.getElementById('novo-destino')?.value.trim();

            try {
                const novoVooInstanciado = new Voo(cod, orig, dest);
                
                const elResCodigo = document.getElementById('res-codigo');
                const elResRota = document.getElementById('res-rota');
                const elResStatus = document.getElementById('res-status');

                if (elResCodigo) elResCodigo.innerText = novoVooInstanciado.codigo;
                if (elResRota) elResRota.innerText = `${novoVooInstanciado.origem} > ${novoVooInstanciado.destino}`;
                if (elResStatus) elResStatus.innerText = "Voo Pronto";

                frotaMissoes.push(novoVooInstanciado);
                minhaCompanhia.comprarAviao(novoVooInstanciado);

                exibir(`[SISTEMA]: Objeto Voo criado -> ${novoVooInstanciado.codigo}`);
            } catch (erro) {
                exibir(`🚨 ALERTA DE VALIDAÇÃO: ${erro.message}`);
            }
        });
    }
});