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
        alert("Fej");
    }
    else if(szam === 2)
    {
        alert("Írás");
    }

}});

Iras_Btn.addEventListener("click", function(){
    {
    szam = getRandomInt(1, 2);
    console.log(szam);
    if(szam === 1)
    {
        alert("Írás");
    }
    else if(szam === 2)
    {
        alert("Fej");
    }

}});
