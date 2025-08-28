import permittedCharacters from "./utils/permitted-characters.js";


async function handle() {
    let charcters = [];
    let password = "";

    const passwordLength = process.env.PASSWORD_LENGTH;
    charcters = await permittedCharacters()

    for(let i = 0; i < passwordLength; i++) {
        const index = Math.floor(Math.random() * charcters.length);
        password += charcters[index]
    }

    return password;

}

export default handle