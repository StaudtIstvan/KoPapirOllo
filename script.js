let jatekosPont = 0;
let gepPontok = 0;
let nev = "";
let email = "";
let jatekVege = false;
let nyeresSzam = 0;
let beegetettNev = {
    nev: "superadmin",
    email: "superadmin@admin.hu",
    nyeresSzam: 0
};
let regisztraltak = [];


let blokkolo = document.createElement("div");
blokkolo.id = "blokkolo";
document.body.appendChild(blokkolo);

let jatekterElem = document.getElementById("jatekter");
let formElem = document.getElementById("form");
let ujraGomb = document.getElementById("ujragomb");
let regisztracioElem = document.getElementById("regisztracio");

kijelentkezesgomb = document.getElementById("kijelentkezesgomb");
formElem.style.display = "none";
jatekterElem.style.display = "none";
ujraGomb.style.display = "none";
blokkolo.style.display = "none";
kijelentkezesgomb.style.display = "none";

function register() {
    nev = document.getElementById("nev").value.trim();
    email = document.getElementById("email").value.trim();

    let nevRegex = /^[a-zA-ZáéíóöőúüűÁÉÍÓÖŐÚÜŰ]{8,20}$/;
    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (nev == "") {
        document.getElementById("hiba").innerText = "Kérlek add meg a neved!";
        return;
    }

    if (email == "") {
        document.getElementById("hiba").innerText = "Kérlek add meg az E-Mail címed!";
        return;
    }

    if (!nevRegex.test(nev)) {
        document.getElementById("hiba").innerText = "A név csak betűkből állhat (szóköz és szám nélkül), és 8-20 karakter hosszúnak kell lennie!";
        return;
        
    }
    
    if (!emailRegex.test(email)) {
        document.getElementById("hiba").innerText = "Kérlek adj meg érvényes E-Mail címet!";;
        return;
    }
    regisztraltak.push({nev: nev, email: email, nyeresSzam: 0});
    document.getElementById("joregister").innerText = `Sikeres regisztráció!`;
    

    inditas();
    formElem.style.display = "block";
    jatekterElem.style.display = "none";
    ujraGomb.style.display = "none";
    blokkolo.style.display = "none";

}

function inditas() {
 if(nev != regisztraltak[0].nev || email == regisztraltak[0].email){
    document.getElementById("hiba").innerText = "Hibás név vagy E-Mail cím!";
    return;
}


    nev = document.getElementById("nev").value.trim();
    email = document.getElementById("email").value.trim();

    let nevRegex = /^[a-zA-ZáéíóöőúüűÁÉÍÓÖŐÚÜŰ]{8,20}$/;
    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (nev == "") {
        document.getElementById("hiba").innerText = "Kérlek add meg a neved!";
        return;
    }

    if (email == "") {
        document.getElementById("hiba").innerText = "Kérlek add meg az E-Mail címed!";
        return;
    }

    if (!nevRegex.test(nev)) {
        document.getElementById("hiba").innerText = "A név csak betűkből állhat (szóköz és szám nélkül), és 8-20 karakter hosszúnak kell lennie!";
        return;
        
    }
    
    if (!emailRegex.test(email)) {
        document.getElementById("hiba").innerText = "Kérlek adj meg érvényes E-Mail címet!";;
        return;
    }

    regisztracioElem.style.display = "none";
    formElem.style.display = "none";
    jatekterElem.style.display = "block";

}

function jatszas(elem) {
    if (jatekVege) {
        return;
    }

    document.getElementById("ko").style.border = "5px solid white";
    document.getElementById("papir").style.border = "5px solid white";
    document.getElementById("ollo").style.border = "5px solid white";
    document.getElementById(elem).style.border = "3px solid red";

    let rnd = Math.floor(Math.random() * 3);
    let valasztasok = ["ko", "papir", "ollo"];
    let gepValasztas = valasztasok[rnd];

    let gepValasztasKep = document.getElementById("gepValasztasKep");
    gepValasztasKep.src = `./img/${gepValasztas}.png`;

    let eredmeny;
    if (elem == gepValasztas) {
        eredmeny = "Döntetlen";
    } else if (
        (elem == "ko" && gepValasztas == "ollo") ||
        (elem == "papir" && gepValasztas == "ko") ||
        (elem == "ollo" && gepValasztas == "papir")
    ) {
        eredmeny = `${nev} nyert`;
        jatekosPont++;
        document.getElementById("jatekosP").innerHTML = jatekosPont;
    } else {
        eredmeny = "Gép nyert";
        gepPontok++;
        document.getElementById("gepP").innerHTML = gepPontok;
    }

    document.getElementById("eredmeny").innerHTML = `Eredmény: ${eredmeny}`;

    if (jatekosPont == 10 || gepPontok == 10) {
        jatekVege = true;
        blokkolo.style.display = "block";
        ujraGomb.style.display = "block";
        kijelentkezesgomb.style.display = "block";

        if (jatekosPont == 10) {
            nyeresSzam++;
            document.getElementById("nyertes").style.display = "block";
            document.getElementById("nyertes").innerText = `Gratulálok ${nev}, te nyertél! Nyeres számod: ${nyeresSzam}`;
        } 
        else{
            document.getElementById("nyertes").style.display = "block";
            document.getElementById("nyertes").innerText = "A gép nyert";
        }
    }
}

function ujra() {
    jatekosPont = 0;
    gepPontok = 0;
    nev = "";
    email = "";
    jatekVege = false;

    document.getElementById("nyertes").style.display = "none";

    blokkolo.style.display = "none";
    ujraGomb.style.display = "none";

    document.getElementById("jatekosP").innerHTML = jatekosPont;
    document.getElementById("gepP").innerHTML = gepPontok;
    document.getElementById("eredmeny").innerHTML = "Eredmény:";
    document.getElementById("gepValasztasKep").src = "./img/ko.png";

    document.getElementById("ko").style.border = "0";
    document.getElementById("papir").style.border = "0";
    document.getElementById("ollo").style.border = "0";

    document.getElementById("nev").value = "";
    document.getElementById("email").value = "";
}

function kijelentkezes() {
    jatekosPont = 0;
    gepPontok = 0;
    nev = "";
    email = "";
    jatekVege = false;
    kijelentkezesgomb.style.display = "none";
    formElem.style.display = "block";
    jatekterElem.style.display = "none";
    blokkolo.style.display = "none";
    ujraGomb.style.display = "none";

}