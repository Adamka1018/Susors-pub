const keresGomb = document.querySelector("#GombKerek");
const megallitGomb = document.querySelector("#GombStop");
//const osszegbefizetesGomb = document.querySelector("#osszegbefizetes");
//const KeszGomb = document.querySelector("#GombDone");
const visszajelzes = document.querySelector("#review");
let dealer = document.querySelector("#dealerosztasok");

let lapjaim = document.querySelector("#kartyaszam");
//let osszegem = document.querySelector("#egyenleg");

// Ezek után jönnek a functionok, jó ha a gombokkal kezdjük és közvetlenül hozzá az egyenleg változások.
// a szabályok csak ezután: tétek limitje, minuszba nem mehet, ha nem ír semmit hibakódot írjon ki stb
// dealer mechanizmusa és a lapok számainak összeadása

let kartyapakli = ["♠2", "♠3", "♠4", "♠5", "♠6", "♠7", "♠8", "♠9", "♠10", "♠J", "♠Q", "♠K", "♠A", "♥2", "♥3", "♥4", "♥5", "♥6", "♥7", "♥8", "♥9", "♥10", "♥J", "♥Q", "♥K", "♥A", "♦2", "♦3", "♦4", "♦5", "♦6", "♦7", "♦8", "♦9", "♦10", "♦J", "♦Q", "♦K", "♦A", "♣2", "♣3", "♣4", "♣5", "♣6", "♣7", "♣8", "♣9", "♣10", "♣J", "♣Q", "♣K", "♣A"];

keresGomb.addEventListener("click", () => {
    let mylap = [kartyapakli[Math.floor(Math.random() * kartyapakli.length)]];
    let dealerlap = [kartyapakli[Math.floor(Math.random() * kartyapakli.length)]];
    lapjaim.innerText = mylap;
    dealer.innerText = dealerlap;
})