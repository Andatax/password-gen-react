import charDB from "../db/db";

interface PasswordOptions {
	lowercase: boolean;
	uppercase: boolean;
	numbers: boolean;
	symbols: boolean;
}

const passwordGenerator = (passwordLength: number, options: PasswordOptions): string => {
	let password: string = "";
	let availableChars: string[] = [];
	console.log("options", options);

	if (options.lowercase) {
		availableChars = availableChars.concat(charDB.lowercase);
	}
	if (options.uppercase) {
		availableChars = availableChars.concat(charDB.uppercase);
	}
	if (options.numbers) {
		availableChars = availableChars.concat(charDB.numbers);
	}
	if (options.symbols) {
		availableChars = availableChars.concat(charDB.symbols);
	}

	if (availableChars.length === 0) {
		availableChars = charDB.lowercase;
	}
	console.log("Starting password generation...");
	for (let i = 0; i < passwordLength; i++) {
		const randomIndex = Math.floor(Math.random() * availableChars.length);
		const selectedChar = availableChars[randomIndex];
		password += availableChars[randomIndex];
	}

	return password;
};

export default passwordGenerator;
