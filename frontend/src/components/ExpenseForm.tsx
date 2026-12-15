import type { FormEvent } from "react"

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
    }
  }

  return (
    <form onSubmit={handleSubmit}>

      {/* Campo para informar o nome da despesa. */}
      <label htmlFor="name">
        Nome da despesa
        <input
          type="text"
          id="name"
          name="expenseName"
          required
        />
      </label>

      {/* Campo para informar o valor. */}
      <label htmlFor="value">Ftota
        Valor
        <input
          type="number"
          id="value"
          name="expenseValue"
          required
        />
      </label>

      {/* Campo para informar a data de vencimento. */}
      <label htmlFor="dueDate">
        Vencimento:
        <input
          type="date"
          id="dueDate"
          name="expenseDueDate"
          required
        />
      </label>

      {/* Envia o formulário e executa handleSubmit. */}
      <button type="submit">
        Cadastrar despesa
      </button>

    </form>
  )
}

export default ExpenseForm