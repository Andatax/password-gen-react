import PasswordGeneratorOptions from "./passwordOption";
import passwordGenerator from "../middleware/passwordGenerator";
import { useState, useCallback } from "react";

interface PasswordOptions {
	lowercase: boolean;
	uppercase: boolean;
	numbers: boolean;
	symbols: boolean;
}

function MainBody() {
	const [password, setPassword] = useState<string>("Your password will appear here");
	const [passwordLength, setPasswordLength] = useState<number>(12);
	const [options, setOptions] = useState<PasswordOptions>({
		lowercase: true,
		uppercase: true,
		numbers: true,
		symbols: false,
	});

	const handleGeneratePassword = useCallback(() => {
		console.log("Current options:", options);
		console.log("Password length:", passwordLength);
		const newPassword = passwordGenerator(passwordLength, options);
		console.log("Generated password:", newPassword);
		setPassword(newPassword);
	}, [passwordLength, options]);

	const handleLengthChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
		setPasswordLength(parseInt(e.target.value) || 12);
	}, []);

	return (
		<div className="min-h-screen bg-gradient-to-br from-yellow-200 via-red-200 to-blue-200 flex items-center justify-center">
			<div className="bg-white/90 backdrop-blur-md p-8 rounded-xl shadow-xl max-w-md w-full relative overflow-hidden">
				<div className="absolute top-[-40px] left-[-40px] w-32 h-32 bg-red-500 rounded-full opacity-80"></div>
				<div className="absolute bottom-[-50px] right-[-50px] w-40 h-40 bg-blue-500 rounded-full opacity-70"></div>
				<div className="absolute top-10 right-10 w-8 h-32 bg-yellow-400 rotate-12 opacity-60"></div>

				<h1 className="text-3xl font-bold text-gray-900 text-center mb-8 tracking-wider">
					Password Generator
				</h1>

				<form className="space-y-6">
					<div className="flex flex-col">
						<label htmlFor="length" className="text-lg font-semibold text-gray-700 mb-2">
							Password Length
						</label>
						<input
							id="length"
							type="number"
							min="4"
							max="64"
							value={passwordLength}
							onChange={handleLengthChange}
							className="p-3 rounded-lg border-2 border-gray-300 focus:outline-none focus:border-blue-500 transition duration-200"
							placeholder="Enter length..."
						/>
					</div>

					<div className="grid grid-cols-2 gap-4">
						<PasswordGeneratorOptions
							optionsTitle="Uppercase"
							optionsColor="bg-blue-300"
							isChecked={options.uppercase}
							onChange={checked => setOptions(prev => ({ ...prev, uppercase: checked }))}
						/>
						<PasswordGeneratorOptions
							optionsTitle="Lowercase"
							optionsColor="bg-red-200"
							isChecked={options.lowercase}
							onChange={checked => setOptions(prev => ({ ...prev, lowercase: checked }))}
						/>
						<PasswordGeneratorOptions
							optionsTitle="Numbers"
							optionsColor="bg-orange-300"
							isChecked={options.numbers}
							onChange={checked => setOptions(prev => ({ ...prev, numbers: checked }))}
						/>
						<PasswordGeneratorOptions
							optionsTitle="Symbols"
							optionsColor="bg-green-300"
							isChecked={options.symbols}
							onChange={checked => setOptions(prev => ({ ...prev, symbols: checked }))}
						/>
					</div>

					<button
						type="button"
						className="w-full py-3 bg-black text-white font-bold rounded-lg hover:bg-gray-800 transition-transform transform hover:scale-105"
						onClick={handleGeneratePassword}
					>
						Generate Password
					</button>

					<div className="mt-4 bg-gray-100 rounded-lg p-3 text-center font-mono text-lg tracking-wide text-gray-900 shadow-inner break-all">
						{password}
					</div>
				</form>
			</div>
		</div>
	);
}

export default MainBody;
