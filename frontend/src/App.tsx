import './App.css'
import type { FormEvent } from "react"
import { useState } from "react"

// Criando Componente React
function Header() {
  return (
    <header>OrganizaLar</header>
  )
}

function ExpenseCard(props: {
  name: string,
  situation: string,
  value: number,
  dueDate: string,
  onRemoveExpense: () => void
  onMarkPaid: () => void
}) {
  return (
    <section>
      <h2>{props.name}</h2>
      <span>{props.situation}</span>
      <p>R$ {props.value}</p>
      <p>{props.dueDate}</p>

      <button type='button' onClick={props.onMarkPaid}>
        Marcar como paga
      </button>
      
      <button type="button" onClick={props.onRemoveExpense}>
        Excluir despesa
      </button>
    </section>
  )
}

function ExpenseForm ( props: { onAddExpense: (expenseName: string, expenseValue: number, expenseDueDate: string) => void }) {
  function handleSubmit(submit: FormEvent<HTMLFormElement>) {
    submit.preventDefault()
    
    const formData = new FormData(submit.currentTarget)
    const expenseName = formData.get("expenseName")
    const expenseValue = formData.get("expenseValue")
    const expenseDueDate = formData.get("expenseDueDate")

    if (typeof expenseName === "string" && 
        typeof expenseValue === "string" && 
        typeof expenseDueDate === "string"
    ) {

      const convertExpense = Number(expenseValue)
      const numberValid = Number.isFinite(convertExpense)
      
      if (convertExpense <= 0 || !numberValid) {
        alert("Digite um número válido")
        return
      }

      props.onAddExpense(expenseName, convertExpense, expenseDueDate)
    }
  }
  
  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="name">
        Nome da despesa
        <input type="text" id="name" name="expenseName" required/>
      </label>

      <label htmlFor="value">
        Valor
        <input type="number" id="value" name="expenseValue" required/>
      </label>

      <label htmlFor="dueDate">
        Vencimento:
        <input type="date" id="dueDate" name="expenseDueDate" required/>
      </label>

      <button>
        Cadastrar despesa
      </button>
    </form>
  )
}

function App() {
  
  const [expenses, setExpenses] = useState([
  {
    name: "Conta de Água",
    id: "despesa-001",
    situation: "Pendente",
    value: 120,
    dueDate: "30/11/2026"
  },
  {
    name: "Energia Elétrica",
    id: "despesa-002",
    situation: "Pago",
    value: 230,
    dueDate: "25/11/2026"
  }
])

function removeExpense(id: string) {
  setExpenses((previousExpenses) =>
    previousExpenses.filter((expense) => expense.id !== id)
  )
}

function addExpense (expenseName: string, expenseValue: number, expenseDueDate: string) {
  setExpenses([
  ...expenses,
    {
      name: expenseName,
      id: self.crypto.randomUUID(),
      situation: "Pendente", 
      value: expenseValue,
      dueDate: expenseDueDate
    }
  ])
}
  
const result = expenses.map((expense) => {
  return (
    <ExpenseCard
      key={expense.id}
      name={expense.name}
      situation={expense.situation}
      value={expense.value}
      dueDate={expense.dueDate}
      onRemoveExpense={() => removeExpense(expense.id)}
      onMarkPaid={() => markExpensePaid(expense.id)}
    />
  )
})

function markExpensePaid(id: string) {
  const updatedExpenses = expenses.map((expense) => {
    if (expense.id !== id) {
      return expense
    }

    const updatedSituation = {
      ...expense,
      situation: "Pago"
    }

    return updatedSituation
  })
  setExpenses(updatedExpenses)
}

  return (
    <>
      <Header />
      <main>
        <h1>Minhas Despesas</h1>
        <p>Um sistema feito para ter um controle financeiro maior sobre suas despesas</p>

        <ExpenseForm onAddExpense={addExpense} />
        {result}
      
      </main>
    </>
  )
}

export default App
