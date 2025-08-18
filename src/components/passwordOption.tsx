interface PasswordGeneratorOptionsProps {
	optionsTitle: string;
	optionsColor: string;
	isChecked: boolean;
	onChange: (checked: boolean) => void;
}

function PasswordGeneratorOptions({
	optionsTitle,
	optionsColor,
	isChecked,
	onChange,
}: PasswordGeneratorOptionsProps) {
	return (
		<>
			<label
				className={`flex items-center gap-2 p-3 ${optionsColor} rounded-lg shadow cursor-pointer hover:scale-105 transition`}
			>
				<input
					type="checkbox"
					className="accent-blue-500"
					checked={isChecked}
					onChange={e => onChange(e.target.checked)}
				/>
				<span className="font-semibold text-gray-800">{optionsTitle}</span>
			</label>
		</>
	);
}

export default PasswordGeneratorOptions;
