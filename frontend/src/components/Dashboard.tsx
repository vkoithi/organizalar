// Importando função de formatação da moeda real.
import { formatCurrency } from "../utils/formatCurrency"

// Importando o arquivo de estilo do componente.
import "./Dashboard.css"

// Define o formato das propriedades recebidas do App.
type DashboardProps = {
  totalExpenses: number,
  resultExpenses: number,
  pendingExpenses: number
}

function Dashboard(props: DashboardProps) {
  return (
    <section className="dashboard">
      <h2>Resumo Financeiro</h2>

      {/* Exibe o valor calculado pelo App. */}
      <div className="expenses-view">
        <p className="summary-view">Falta pagar</p>
        <strong className="value-view highlight">{formatCurrency(props.pendingExpenses)}</strong>
      </div>
    
      <div className="wrapper-expenses">
        <div className="expenses-view">
          <p className="summary-view">Total geral</p>
          <strong className="value-view">{formatCurrency(props.totalExpenses)}</strong>
        </div>
        <div className="expenses-view">
          <p className="summary-view">Pago</p>
          <strong className="value-view">{formatCurrency(props.resultExpenses)}</strong>
        </div>
      </div>
      
    </section>
  )
}

export default Dashboard