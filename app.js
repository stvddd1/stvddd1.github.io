"use strict";
const jednotky = {
    mm: { nazev: "milimetr", zkratka: "mm", metru: 0.001 },
    cm: { nazev: "centimetr", zkratka: "cm", metru: 0.01 },
    m: { nazev: "metr", zkratka: "m", metru: 1 },
    km: { nazev: "kilometr", zkratka: "km", metru: 1000 },
    in: { nazev: "palec", zkratka: "in", metru: 0.0254 },
    ft: { nazev: "stopa", zkratka: "ft", metru: 0.3048 },
    yd: { nazev: "yard", zkratka: "yd", metru: 0.9144 },
    mi: { nazev: "míle", zkratka: "mi", metru: 1609.344 }
};
const formular = document.querySelector("#prevod-form");
const hodnotaInput = document.querySelector("#hodnota");
const zSelect = document.querySelector("#z");
const naSelect = document.querySelector("#na");
const prohoditTlacitko = document.querySelector("#prohodit");
const prazdnyBox = document.querySelector("#prazdny");
const vysledekBox = document.querySelector("#vysledek");
const vysledekZdroj = document.querySelector("#vysledek-zdroj");
const vysledekHodnota = document.querySelector("#vysledek-hodnota");
const vysledekPomer = document.querySelector("#vysledek-pomer");
const tabulka = document.querySelector("#tabulka");
const format = new Intl.NumberFormat("cs-CZ", { maximumSignificantDigits: 10 });
function preved(cislo, zKod, naKod) {
    const vMetrech = cislo * jednotky[zKod].metru;
    return vMetrech / jednotky[naKod].metru;
}
function naplnVyber(select, vychozi) {
    for (const [kod, j] of Object.entries(jednotky)) {
        select.add(new Option(`${j.nazev} (${j.zkratka})`, kod));
    }
    select.value = vychozi;
}
function zobrazVysledek(cislo, zKod, naKod) {
    const vysledek = preved(cislo, zKod, naKod);
    vysledekZdroj.textContent = `${format.format(cislo)} ${jednotky[zKod].zkratka} je`;
    vysledekHodnota.textContent = `${format.format(vysledek)} ${jednotky[naKod].zkratka}`;
    vysledekPomer.textContent =
        `1 ${jednotky[zKod].zkratka} = ${format.format(preved(1, zKod, naKod))} ${jednotky[naKod].zkratka}`;
    tabulka.replaceChildren();
    for (const [kod, j] of Object.entries(jednotky)) {
        const tr = document.createElement("tr");
        if (kod === naKod)
            tr.className = "aktivni";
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
formular.addEventListener("submit", (udalost) => {
    udalost.preventDefault();
    formular.classList.add("was-validated");
    if (!formular.checkValidity()) {
        vysledekBox.hidden = true;
        prazdnyBox.hidden = false;
        return;
    }
    zobrazVysledek(Number(hodnotaInput.value), zSelect.value, naSelect.value);
});
prohoditTlacitko.addEventListener("click", () => {
    [zSelect.value, naSelect.value] = [naSelect.value, zSelect.value];
    if (hodnotaInput.value !== "" && formular.checkValidity()) {
        formular.requestSubmit();
    }
});
naplnVyber(zSelect, "km");
naplnVyber(naSelect, "mi");
