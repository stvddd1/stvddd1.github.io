interface Jednotka {
	nazev: string;
	zkratka: string;
	metru: number;
}

const jednotky: Record<string, Jednotka> = {
	mm: { nazev: "milimetr", zkratka: "mm", metru: 0.001 },
	cm: { nazev: "centimetr", zkratka: "cm", metru: 0.01 },
	m: { nazev: "metr", zkratka: "m", metru: 1 },
	km: { nazev: "kilometr", zkratka: "km", metru: 1000 },
	in: { nazev: "palec", zkratka: "in", metru: 0.0254 },
	ft: { nazev: "stopa", zkratka: "ft", metru: 0.3048 },
	yd: { nazev: "yard", zkratka: "yd", metru: 0.9144 },
	mi: { nazev: "míle", zkratka: "mi", metru: 1609.344 }
};

const formular = document.querySelector("#prevod-form") as HTMLFormElement;
const hodnotaInput = document.querySelector("#hodnota") as HTMLInputElement;
const zSelect = document.querySelector("#z") as HTMLSelectElement;
const naSelect = document.querySelector("#na") as HTMLSelectElement;
const prohoditTlacitko = document.querySelector("#prohodit") as HTMLButtonElement;

const prazdnyBox = document.querySelector("#prazdny") as HTMLDivElement;
const vysledekBox = document.querySelector("#vysledek") as HTMLDivElement;
const vysledekZdroj = document.querySelector("#vysledek-zdroj") as HTMLParagraphElement;
const vysledekHodnota = document.querySelector("#vysledek-hodnota") as HTMLParagraphElement;
const vysledekPomer = document.querySelector("#vysledek-pomer") as HTMLParagraphElement;
const tabulka = document.querySelector("#tabulka") as HTMLTableSectionElement;

const format = new Intl.NumberFormat("cs-CZ", { maximumSignificantDigits: 10 });

function preved(cislo: number, zKod: string, naKod: string): number {
	const vMetrech = cislo * jednotky[zKod].metru;
	return vMetrech / jednotky[naKod].metru;
}

function naplnVyber(select: HTMLSelectElement, vychozi: string): void {
	for (const [kod, j] of Object.entries(jednotky)) {
		select.add(new Option(`${j.nazev} (${j.zkratka})`, kod));
	}
	select.value = vychozi;
}

function zobrazVysledek(cislo: number, zKod: string, naKod: string): void {
	const vysledek = preved(cislo, zKod, naKod);

	vysledekZdroj.textContent = `${format.format(cislo)} ${jednotky[zKod].zkratka} je`;
	vysledekHodnota.textContent = `${format.format(vysledek)} ${jednotky[naKod].zkratka}`;
	vysledekPomer.textContent =
		`1 ${jednotky[zKod].zkratka} = ${format.format(preved(1, zKod, naKod))} ${jednotky[naKod].zkratka}`;

	tabulka.replaceChildren();
	for (const [kod, j] of Object.entries(jednotky)) {
		const tr = document.createElement("tr");
		if (kod === naKod) tr.className = "aktivni";

		const tdNazev = document.createElement("td");
		tdNazev.textContent = `${j.nazev} (${j.zkratka})`;
		const tdHodnota = document.createElement("td");
		tdHodnota.textContent = format.format(preved(cislo, zKod, kod));

		tr.append(tdNazev, tdHodnota);
		tabulka.appendChild(tr);
	}

	prazdnyBox.hidden = true;
	vysledekBox.hidden = false;
}

formular.addEventListener("submit", (udalost: SubmitEvent): void => {
	udalost.preventDefault();
	formular.classList.add("was-validated");

	if (!formular.checkValidity()) {
		vysledekBox.hidden = true;
		prazdnyBox.hidden = false;
		return;
	}

	zobrazVysledek(Number(hodnotaInput.value), zSelect.value, naSelect.value);
});

prohoditTlacitko.addEventListener("click", (): void => {
	[zSelect.value, naSelect.value] = [naSelect.value, zSelect.value];
	if (hodnotaInput.value !== "" && formular.checkValidity()) {
		formular.requestSubmit();
	}
});

naplnVyber(zSelect, "km");
naplnVyber(naSelect, "mi");