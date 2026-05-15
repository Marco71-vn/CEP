export const obterElemento = (id) => document.getElementById(id);

export const salvarLocalStorage = (usuario) => {
  localStorage.setItem("usuario", JSON.stringify(usuario));
};

export const carregarLocalStorage = () => {
  return JSON.parse(localStorage.getItem("usuario"));
};

export const buscarCEP = async (cep) => {
  const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
  return resposta.json();
};
