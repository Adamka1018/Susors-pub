const Fej_Btn = document.getElementById("Fej");
const Iras_Btn = document.getElementById("Iras");
const Eredmeny = document.getElementById("eredmeny");
const Vege = document.getElementById("uzenet");

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}


Fej_Btn.addEventListener("click", function(){
    {
    szam = getRandomInt(1, 2);
    console.log(szam);
    if(szam === 1)
    {
        Eredmeny.innerText="Fej";
        Vege.innerText="Jól tippeltél, a szerencse most veled van!";
    }
    else if(szam === 2)
    {
        Eredmeny.innerText="Írás";
        Vege.innerText="Ez most nem jött be, az érme az írás oldalára esett!"
    }

}});

Iras_Btn.addEventListener("click", function(){
    {
    szam = getRandomInt(1, 2);
    console.log(szam);
    if(szam === 1)
    {
        Eredmeny.innerText="Írás";
        Vege.innerText="Jól tippeltél, az érme az írás oldalára esett!"
    }
    else if(szam === 2)
    {
        Eredmeny.innerText="Fej";
        Vege.innerText="Ez most nem jött be, az érme a fej oldalára esett!"
    }

}});
