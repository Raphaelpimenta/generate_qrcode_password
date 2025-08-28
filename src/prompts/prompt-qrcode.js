import chalk from "chalk"

const promptQRcode = [
    {
        name: "link",
        description: chalk.yellow.bold("Digite o link para gerar o QR-code ")
    },
    {
        name: "type",
        description: chalk.yellow.bold("Escolha qual o tipo de QR-code entre (1 - NORMAL ou (2 - TERMINAL"),
        pattern: /^[1-2]+$/,
        message: chalk.red.italic("Escolha apenas entre 1 e 2"),
        required: true
    }
]

export default promptQRcode