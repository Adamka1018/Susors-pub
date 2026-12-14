const porgetes = document.querySelector("#Porgetes");
const kijelzo = document.querySelector("#Kijelzo");
const eredmeny = document.querySelector("#Eredmeny");

let szimbolumok = ["🍒", "🍋", "🍉", "⭐", "💎"];

porgetes.addEventListener("click", () => {
    let szimbolum1 = szimbolumok[Math.floor(Math.random() * szimbolumok.length)];
    let szimbolum2 = szimbolumok[Math.floor(Math.random() * szimbolumok.length)];
    let szimbolum3 = szimbolumok[Math.floor(Math.random() * szimbolumok.length)];
    if(szimbolum1 === szimbolum2 && szimbolum2 === szimbolum3){
        eredmeny.innerText = "A te pörgetésed: " + szimbolum1 + " " + szimbolum2 + " " + szimbolum3;
        kijelzo.innerText = "Nyertél!";
    } else {
        eredmeny.innerText = "A te pörgetésed: " + szimbolum1 + " " + szimbolum2 + " " + szimbolum3;
        kijelzo.innerText = "Vesztettél!";
    }
});

