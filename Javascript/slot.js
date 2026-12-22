
const porgetes = document.querySelector("#Porgetes");
const kijelzo = document.querySelector("#Kijelzo");
const eredmeny = document.querySelector("#Eredmeny");

const slot1 = document.querySelector("#Slot1");
const slot2 = document.querySelector("#Slot2");
const slot3 = document.querySelector("#Slot3");

let szimbolumok = ["🍒", "🍋", "🍉", "⭐", "💎"];

porgetes.addEventListener("click", () => {

    porgetes.disabled = true;

    kijelzo.innerText = "Pörögnek a tárcsák...";
    eredmeny.innerText = "A pörgetésed:";

    // Véletlenszerű szimbólum kiválasztása
    function randomSzimbolum() {
        return szimbolumok[Math.floor(Math.random() * szimbolumok.length)];
    }

    // Három különálló animáció
    let animacio1 = setInterval(() => {
        slot1.innerText = randomSzimbolum();
    }, 100);

    let animacio2 = setInterval(() => {
        slot2.innerText = randomSzimbolum();
    }, 100);

    let animacio3 = setInterval(() => {
        slot3.innerText = randomSzimbolum();
    }, 100);

    // Első tárcsa megállítása
    setTimeout(() => {
        clearInterval(animacio1);

    }, 2000);

    // Második tárcsa megállítása
    setTimeout(() => {
        clearInterval(animacio2);

    }, 2800);

    // Harmadik tárcsa megállítása
    setTimeout(() => {
        clearInterval(animacio3);

        // A végleges szimbólumok kiolvasása
        let szimbolum1 = slot1.innerText;
        let szimbolum2 = slot2.innerText;
        let szimbolum3 = slot3.innerText;

        // Eredmény kiértékelése
        eredmeny.innerText = "A te pörgetésed: " +
            szimbolum1 + " " + szimbolum2 + " " + szimbolum3;

        if (szimbolum1 === szimbolum2 && szimbolum2 === szimbolum3) {
            kijelzo.innerText = "Nyertél!";
        } else {
            kijelzo.innerText = "Vesztettél!";
        }

        porgetes.disabled = false;

    }, 3600);

});
