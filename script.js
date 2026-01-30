const $form = document.querySelector("#form");
const $numbers = document.querySelector("#numbers");
const $error = document.querySelector("#error");
const $result = document.querySelector("#result");

function onSubmit(event) {
	event.preventDefault();

	$result.innerHTML = "";

	let errors = "";

	const numbers = $numbers.value;
	const numbersArray = numbers.split(",");

	const positiveCount = [];
	const negativeCount = [];
	let biggestNumber = -Infinity;
	let smallestNumber = Infinity;

	for (let i = 0; i < numbersArray.length; i++) {
		if (numbersArray[i].trim() === "") {
			errors += `<p>El valor ${i + 1} está vacío.</p>`;
			continue;
		}

		const number = Number(numbersArray[i]);

		if (Number.isNaN(number)) {
			errors += `<p>El valor ${i + 1} no es un número válido</p>`;
			continue;
		}

		if (number > 0) positiveCount.push(number);
		else if (number < 0) negativeCount.push(number);

		if (number > biggestNumber) biggestNumber = number;
		if (number < smallestNumber) smallestNumber = number;
	}

	if (errors !== "") {
		$error.innerHTML = errors;

		setTimeout(() => {
			$error.innerHTML = "";
		}, 2000);
	} else {
		$result.innerHTML += `<p>Números totales: ${numbersArray.length}</p>`;
		$result.innerHTML += `<p>Números positivos: ${positiveCount.length} (${positiveCount.sort().join(", ")})</p>`;
		$result.innerHTML += `<p>Números negativos: ${negativeCount.length} (${negativeCount.sort().join(", ")})</p>`;
		$result.innerHTML += `<p>Números 0: ${numbersArray.length - positiveCount.length - negativeCount.length}</p>`;
		$result.innerHTML += `<p>Número mayor: ${biggestNumber}</p>`;
		$result.innerHTML += `<p>Número menor: ${smallestNumber}</p>`;
	}
}

$form.addEventListener("submit", onSubmit);
