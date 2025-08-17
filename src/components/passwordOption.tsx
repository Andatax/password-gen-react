function PasswordGeneratorOptions({
	optionsTitle,
	optionsColor,
}: {
	optionsTitle: string;
	optionsColor: string;
}) {
	return (
		<>
			<label
				className={`flex items-center gap-2 p-3 ${optionsColor} rounded-lg shadow cursor-pointer hover:scale-105 transition`}
			>
				<input type="checkbox" className="accent-blue-500" />
				<span className="font-semibold text-gray-800">{optionsTitle}</span>
			</label>
		</>
	);
}

export default PasswordGeneratorOptions;
