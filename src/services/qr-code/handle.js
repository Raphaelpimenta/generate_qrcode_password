import chalk from "chalk";
import qr from "qrcode-terminal";

async function handle (err, result) {
    if(err) {
        console.log('Erro na aplicação')
        return;
    }


    const isSmall = result == 2;
    qr.generate(result.link, {small: isSmall}, (qrcode) => {
        console.log(chalk.green.bold("Qr code gerado com sucesso!\n"))
        console.log(qrcode)
    })


}

export default handle