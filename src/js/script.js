// Captura dos elementos do formulário
const nome = document.getElementById("nome");
const cpf = document.getElementById("cpf");
const cepInput = document.getElementById("cep");
const rua = document.getElementById("rua");
const numero = document.getElementById("numero");
const complemento = document.getElementById("complemento");
const estado = document.getElementById("estado");
const bairro = document.getElementById("bairro");
const form = document.querySelector(".formulario-info");


const buscarCEP = (cep) => {

    const cleanCep = cep.replace(/\D/g, "");

    if (cleanCep.length !== 8) {
        return;
    }


    rua.value = "...";
    bairro.value = "...";
    estado.value = "...";

    const API_URL = `https://viacep.com.br/ws/${cleanCep}/json/`;

    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            if (data.erro) {
                rua.value = "CEP não encontrado";
                bairro.value = "CEP não encontrado";
                estado.value = "CEP não encontrado";
                return;
            }


            rua.value = data.logradouro;
            bairro.value = data.bairro;
            estado.value = data.estado;
        })
        .catch(err => {
            console.error("Erro na busca do CEP:", err);
            rua.value = "Erro ao buscar CEP";
            bairro.value = "Erro ao buscar CEP";
            estado.value = "Erro ao buscar CEP";
        });
};


cepInput.addEventListener("blur", () => {
    buscarCEP(cepInput.value);
});


form.addEventListener("submit", (event) => {
    event.preventDefault();

});