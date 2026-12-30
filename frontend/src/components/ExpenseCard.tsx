import { formatCurrency } from "../utils/formatCurrency"
import { formatDate } from "../utils/formatDate"

import "./ExpenseCard.css"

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
    <section className="expense-card">
        
      {/* Informações da despesa */}
      <div className="expense-card__top">
        <div className="expense-card__info">
          <h2>{props.name}</h2>
          <p>{formatDate(props.dueDate)}</p>
        </div>
        <div className="expense-card__values">
          <p>{formatCurrency(props.value)}</p>
          <span>{props.situation}</span>
        </div>
      </div>

      {/* Exibe o botão somente quando a despesa estiver pendente. */}
      <div className="expense-card__actions">
        {props.situation === "Pendente" &&(
          <button
            type="button"
            onClick={props.onMarkPaid}
            className="expense-card__button expense-card__button--primary"
          >
          Marcar como paga
          </button>
        )}
        
        {/* Remove apenas a despesa correspondente. */}
        <button
          type="button"
          onClick={props.onRemoveExpense}
          className="expense-card__button"
        >
          Excluir
        </button>
      </div>
    </section>
  )
}

export default ExpenseCard