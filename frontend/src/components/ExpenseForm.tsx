import type { FormEvent } from "react"

// Importação do arquivo de estilo do componente.
import "./ExpenseForm.css"

// Define a função que o formulário receberá do App.
type ExpenseFormProps = {
  onAddExpense: (
    expenseName: string,
    expenseValue: number,
    expenseDueDate: string
  ) => void
}

function ExpenseForm(props: ExpenseFormProps) {

  // Executada quando o usuário envia o formulário.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {

    // Impede o navegador de recarregar a página.
    event.preventDefault()

    // Obtém os dados preenchidos no formulário.
    const formData = new FormData(event.currentTarget)

    const expenseName = formData.get("expenseName")
    const expenseValue = formData.get("expenseValue")
    const expenseDueDate = formData.get("expenseDueDate")

    // Verifica se os dados recebidos são strings.
    if (
      typeof expenseName === "string" &&
      typeof expenseValue === "string" &&
      typeof expenseDueDate === "string"
    ) {

      // Converte o valor recebido para um número.
      const convertExpense = Number(expenseValue)

      // Verifica se a conversão resultou em um número finito.
      const numberValid = Number.isFinite(convertExpense)

      // Impede o cadastro de valores inválidos,
      // negativos ou iguais a zero.
      if (convertExpense <= 0 || !numberValid) {
        alert("Digite um número válido")
        return
      }

      // Envia os dados validados para a função do App.
      props.onAddExpense(
        expenseName,
        convertExpense,
        expenseDueDate
      )

      // Restaura os campos aos valores iniciais após o cadastro.
      event.currentTarget.reset()
    }
  }

  return (
    <form onSubmit={handleSubmit} className="expense-form">

      {/* Campo para informar o nome da despesa. */}
      <label htmlFor="name" className="expense-form__label">
        Nome da despesa
        <input
          type="text"
          id="name"
          name="expenseName"
          required
          className="expense-form__input"
        />
      </label>

      {/* Campo para informar o valor. */}
      <label htmlFor="value" className="expense-form__label">
        Valor
        <input
          type="number"
          id="value"
          name="expenseValue"
          min="0.01"
          step="0.01"
          required
          className="expense-form__input"
        />
      </label>

      {/* Campo para informar a data de vencimento. */}
      <label htmlFor="dueDate" className="expense-form__label">
        Vencimento:
        <input
          type="date"
          id="dueDate"
          name="expenseDueDate"
          required
          className="expense-form__input"
        />
      </label>

      {/* Envia o formulário e executa handleSubmit. */}
      <button type="submit" className="expense-form__button">
        Cadastrar despesa
      </button>
    </form>
  )
}

export default ExpenseForm