/*Define a estrutura de uma despesa.*/
export type Expense = {
  id: string
  name: string
  situation: "Pendente" | "Pago"
  value: number
  dueDate: string
}