// Converte uma data de AAAA-MM-DD para DD/MM/AAAA.
export function formatDate(date: string): string {
    // Divide a data em três partes.
    const parts = date.split("-")

    const day = parts[2]
    const month = parts[1]
    const year = parts[0]

    const formattedDate = `${day}/${month}/${year}`

    return formattedDate
}