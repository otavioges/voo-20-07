/**
 * Classe focada nas especificações técnicas da máquina (avião).
 */
class Aeronave {
    /**
     * @param {string} prefixo - A "identidade" da aeronave (ex: PR-GUO).
     * @param {string} modelo - O tipo do avião (ex: Boeing 737).
     * @param {number} capacidade - Total de assentos disponíveis.
     */
    constructor(prefixo, modelo, capacidade) {
        this.prefixo = prefixo;
        this.modelo = modelo;
        this.capacidade = capacidade;
        
        // Controle de segurança da máquina
        this.emManutencao = false;
        this.combustivelOk = true;
    }

    /**
     * Simula a inspeção técnica antes do voo.
     */
    checarSeguranca() {
        if (!this.emManutencao && this.combustivelOk) {
            console.log(`Aeronave ${this.prefixo} está em perfeitas condições.`);
            return true;
        }
        return false;
    }
}

export default Aeronave;

export default class AgenteIoTService {
    constructor(frota, funcaoRenderizar) {
        this.frota = frota;
        this.renderizar = funcaoRenderizar; // A função que desenha a tela (View)
        this.timerId = null;
    }

    iniciarMonitoramentoIncorreto() {
        console.log("Iniciando monitoramento...");
        console.log("O código com 'while' travou a 'Call Stack' (Pilha de Chamadas).");
    }

    iniciarMonitoramentoCorreto() {
        this.timerId = setInterval(() => {
            this.frota.forEach(voo => {
                if (voo.tempoParaDecolagem > 0) {
                    voo.tempoParaDecolagem -= 1;
                } else {
                    voo.status = "Decolado";
                }
            });

            this.renderizar();
        }, 5000);
    }

    pararMonitoramento() {
        if (this.timerId) {
            clearInterval(this.timerId);
        }
    }
}


