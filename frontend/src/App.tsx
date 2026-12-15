import "./App.css"

import { useState } from "react"

// Importação dos componentes.
import Header from "./components/Header"
import ExpenseCard from "./components/ExpenseCard"
import ExpenseForm from "./components/ExpenseForm"
import Dashboard from "./components/Dashboard"

// Importação do tipo que representa uma despesa.
import type { Expense } from "./types/expense"

function App() {

  /**
   * ESTADO DAS DESPESAS
   *
   * expenses: lista de despesas armazenadas no React.
   * setExpenses: função utilizada para atualizar essa lista.
   *
   * Expense[] indica que o estado contém um array de despesas.
   */
  const [expenses, setExpenses] = useState<Expense[]>([
    {
      id: "despesa-001",
      name: "Conta de Água",
      situation: "Pendente",
      value: 120,
      dueDate: "30/11/2026"
    },
    {
      id: "despesa-002",
      name: "Energia Elétrica",
      situation: "Pago",
      value: 230,
      dueDate: "25/11/2026"
    }
  ])

  const totalExpenses = expenses.reduce((total, expense) => {
    return total + expense.value
  }, 0)

  const paidExpenses = expenses.filter((paid) => {
    return paid.situation === "Pago"
  })

  const resultExpenses = paidExpenses.reduce((total, expense) => {
    return total + expense.value 
  }, 0)

  const pendingExpenses = totalExpenses - resultExpenses

  console.log(resultExpenses)

  /** CADASTRAR DESPESA *
   * Recebe os dados enviados pelo ExpenseForm.
   * Cria uma nova despesa e adiciona ao estado.
   */
  function addExpense(
    expenseName: string,
    expenseValue: number,
    expenseDueDate: string
  ) {
    setExpenses((previousExpenses) => [
      // Mantém todas as despesas existentes.
      ...previousExpenses,

      // Adiciona a nova despesa.
      {
        id: crypto.randomUUID(),
        name: expenseName,
        situation: "Pendente",
        value: expenseValue,
        dueDate: expenseDueDate
      }
    ])
  }

  /**
   * EXCLUIR DESPESA
   *
   * Recebe o ID da despesa que será removida.
   * filter() mantém todas as despesas cujo ID é diferente.
   */
  function removeExpense(id: string) {
    setExpenses((previousExpenses) =>
      previousExpenses.filter((expense) => expense.id !== id)
    )
  }

  /**
   * MARCAR DESPESA COMO PAGA
   *
   * Percorre a lista utilizando map().
   * Atualiza somente a despesa com o ID correspondente.
   */
  function markExpensePaid(id: string) {

    const updatedExpenses = expenses.map((expense) => {

      // Mantém as despesas que não serão modificadas.
      if (expense.id !== id) {
        return expense
      }

      // Cria uma cópia da despesa e atualiza sua situação.
      const updatedSituation = {
        ...expense,
        situation: "Pago" as const
      }

      return updatedSituation
    })

    // Atualiza o estado com a nova lista.
    setExpenses(updatedExpenses)
  }

  /**
   * LISTAGEM DAS DESPESAS
   *
   * map() transforma cada objeto em um componente ExpenseCard.
   * key utiliza o ID para identificar cada cartão no React.
   */
  const result = expenses.map((expense) => {
    return (
      <ExpenseCard
        key={expense.id}
        name={expense.name}
        situation={expense.situation}
        value={expense.value}
        dueDate={expense.dueDate}

        // Envia a função de exclusão com o ID da despesa.
        onRemoveExpense={() => removeExpense(expense.id)}

        // Envia a função para marcar a despesa como paga.
        onMarkPaid={() => markExpensePaid(expense.id)}
      />
    )
  })

  /**
   * INTERFACE PRINCIPAL
   *
   * Reúne o cabeçalho, o formulário e a lista de despesas.
   */
  return (
    <>
      <Header />

      <main>
        <h1>Minhas Despesas</h1>

        <p>
          Um sistema feito para ter um controle
          financeiro maior sobre suas despesas.
        </p>

        {/*Exibe o resumo financeiro das despesas*/}
        <Dashboard 
          totalExpenses={totalExpenses}
          resultExpenses={resultExpenses}
          pendingExpenses={pendingExpenses}
        />

        {/* Envia a função de cadastro para o formulário. */}
        <ExpenseForm onAddExpense={addExpense} />

        {/* Exibe todos os cartões gerados pelo map(). */}
        {result}

      </main>
    </>
  )
}

export default App