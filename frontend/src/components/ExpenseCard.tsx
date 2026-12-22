import { formatCurrency } from "../utils/formatCurrency"
import { formatDate } from "../utils/formatDate"

// Define quais informações e funções o componente recebe.
type ExpenseCardProps = {
  name: string
  situation: string
  value: number
  dueDate: string

  // Função recebida do App para excluir a despesa.
  onRemoveExpense: () => void

  // Função recebida do App para marcar como paga.
  onMarkPaid: () => void
}

function ExpenseCard(props: ExpenseCardProps) {
  return (
    <section>
        
      {/* Informações da despesa */}
      <h2>{props.name}</h2>
      <span>{props.situation}</span>

      <p>{formatCurrency(props.value)}</p>
      <p>{formatDate(props.dueDate)}</p>

      {/* Exibe o botão somente quando a despesa estiver pendente. */}
      {props.situation === "Pendente" &&(
        <button
          type="button"
          onClick={props.onMarkPaid}
        >
        Marcar como paga
        </button>
      )}
      
      {/* Remove apenas a despesa correspondente. */}
      <button
        type="button"
        onClick={props.onRemoveExpense}
      >
        Excluir despesa
      </button>
    </section>
  )
}

export default ExpenseCard