// Recebe um número e devolve uma string formatada em reais.
export function formatCurrency(value: number): string {
  // Cria um objeto configurado para formatar reais.
  const formatter = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  })

  // Executa o método format e retorna o resultado.
  return formatter.format(value)
}