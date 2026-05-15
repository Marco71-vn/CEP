import { Usuario } from "./classes.js";

import {
  obterElemento,
  salvarLocalStorage,
  carregarLocalStorage,
  buscarCEP,
} from "./utils.js";

const formulario = document.querySelector("form");

const inputCEP = obterElemento("cep");
const inputRua = obterElemento("rua");
const inputBairro = obterElemento("bairro");
const inputCidade = obterElemento("cidade");
const inputEstado = obterElemento("estado");

inputCEP.addEventListener("blur", async () => {
  if (inputCEP.value.length !== 8) {
    return;
  }

  const dadosCEP = await buscarCEP(inputCEP.value);

  if (dadosCEP.erro) {
    alert("CEP invalido");
    return;
  }

  inputRua.value = dadosCEP.logradouro;
  inputBairro.value = dadosCEP.bairro;
  inputCidade.value = dadosCEP.localidade;
  inputEstado.value = dadosCEP.uf;
});

formulario.addEventListener("input", () => {
  const usuarioFormulario = new Usuario(
    inputCEP.value,
    inputRua.value,
    inputBairro.value,
    inputCidade.value,
    inputEstado.value,
  );

  salvarLocalStorage(usuarioFormulario);
});

document.addEventListener("DOMContentLoaded", () => {
  const usuarioSalvo = carregarLocalStorage();

  if (!usuarioSalvo) return;

  inputCEP.value = usuarioSalvo.cep;
  inputRua.value = usuarioSalvo.rua;
  inputBairro.value = usuarioSalvo.bairro;
  inputCidade.value = usuarioSalvo.cidade;
  inputEstado.value = usuarioSalvo.estado;
});

formulario.addEventListener("submit", (event) => {
  event.preventDefault();
});
