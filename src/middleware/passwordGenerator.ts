import charDB from "../db/db.ts";

const options: {
	lowercase: boolean;
	uppercase: boolean;
	numbers: boolean;
	symbols: boolean;
} = { lowercase: false, uppercase: false, numbers: false, symbols: false };

const passwordGenerator = (passwordLength: number) => {
	let password: string = "";
	let randomIndex: number = 1;

	const randomLowerCase: string = charDB.lowercase[Math.floor(Math.random() * randomIndex)];
	const randomUpperCase: string = charDB.uppercase[Math.floor(Math.random() * randomIndex)];
	const randomNumber: string = charDB.numbers[Math.floor(Math.random() * randomIndex)];
	const randomSymbols: string = charDB.numbers[Math.floor(Math.random() * randomIndex)];

	for (let i: number = 0; i < passwordLength; i++) {}

	return password;
};

export default passwordGenerator;
