// Importando função de formatação da moeda real.
import { formatCurrency } from "../utils/formatCurrency"

// Define o formato das propriedades recebidas do App.
type DashboardProps = {
  totalExpenses: number,
  resultExpenses: number,
  pendingExpenses: number
}

function Dashboard(props: DashboardProps) {
  return (
    <section>
      <h2>Resumo Financeiro</h2>

      {/* Exibe o valor calculado pelo App. */}
      <p>Total geral: {formatCurrency(props.totalExpenses)}</p>
      <p>Pago {formatCurrency(props.resultExpenses)}</p>
      <p>Pendente {formatCurrency(props.pendingExpenses)}</p>
    </section>
  )
}

export default Dashboard