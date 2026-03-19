const inputQuantia = document.getElementById('amount');
const inputResultado = document.getElementById('result');
const selectFrom = document.getElementById('currency-from');
const selectTo = document.getElementById('currency-to');
const selectLanguage = document.getElementById('language-select');

const traducoes = {
    pt: {
        title: "Conversor de Moedas em Tempo Real",
        status: "Conectado ao Mercado Financeiro",
        amount: "Quantia",
        to: "Converter para",
        send: "Ver Cotação Atual"
    },
    en: {
        title: "Real-Time Currency Converter",
        status: "Connected to Financial Market",
        amount: "Amount",
        to: "Convert to",
        send: "Check Live Rate"
    },
    es: {
        title: "Conversor de Monedas en Tiempo Real",
        status: "Conectado al Mercado Financiero",
        amount: "Cantidad",
        to: "Convertir a",
        send: "Ver Cotización"
    },
    de: {
        title: "Echtzeit-Währungsrechner",
        status: "Verbunden mit dem Finanzmarkt",
        amount: "Betrag",
        to: "Konvertieren para",
        send: "Aktuellen Kurs prüfen"
    },
    fr: {
        title: "Convertisseur de Devises en Temps Réel",
        status: "Connecté au Marché Financier",
        amount: "Montant",
        to: "Convertir en",
        send: "Voir le Taux"
    }
};

function mudarIdioma() {
    const lang = selectLanguage.value;
    document.getElementById('main-title').innerText = traducoes[lang].title;
    document.getElementById('status-text').innerText = traducoes[lang].status;
    document.getElementById('label-amount').innerText = traducoes[lang].amount;
    document.getElementById('label-to').innerText = traducoes[lang].to;
    document.getElementById('btn-send').innerText = traducoes[lang].send;
}

async function atualizarCambio() {
    const valor = parseFloat(inputQuantia.value);
    const de = selectFrom.value;
    const para = selectTo.value;

    if (!isNaN(valor) && valor > 0) {
        try {
            const url = `https://open.er-api.com/v6/latest/${de}`;
            const resposta = await fetch(url);
            const dados = await JSON.parse(await resposta.text());
            const taxa = dados.rates[para];
            const total = valor * taxa;
            
            inputResultado.value = total.toLocaleString('pt-BR', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            });
        } catch (erro) {
            inputResultado.value = "Erro";
        }
    } else {
        inputResultado.value = "0,00";
    }
}

inputQuantia.addEventListener('input', atualizarCambio);
selectFrom.addEventListener('change', atualizarCambio);
selectTo.addEventListener('change', atualizarCambio);
selectLanguage.addEventListener('change', mudarIdioma);

atualizarCambio();