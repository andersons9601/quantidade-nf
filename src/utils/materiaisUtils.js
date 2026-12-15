export function normalizarTexto(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function encontrarMaterialValido(nome, lista) {
  const textoNormalizado = normalizarTexto(nome);
  return lista.find(
    (item) => normalizarTexto(item.nome) === textoNormalizado
  );
}