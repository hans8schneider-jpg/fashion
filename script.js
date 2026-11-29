// =========================================
// nuance. – JavaScript
// =========================================


// ----- 1) POZDRAV (domovská stránka) -----
// Prompt se spustí při přejetí myší přes velký obrázek (onmouseover).
let pozdraveno = false;

function pozdrav() {
  if (pozdraveno == true) {
    return; // prompt chceme jen jednou
  }
  pozdraveno = true;

  let jmeno = prompt("Ahoj! Jak se jmenuješ?");

  if (jmeno != null && jmeno != "") {
    document.getElementById("pozdrav").textContent = "Vítej, " + jmeno + " ✦";
  }
}


// ----- 2) SLEVOVÝ KÓD (stránka Kalkulačka) -----
// Prompt při přejetí myší přes text "Máš slevový kód?".
// Hodnota z promptu doplní hodnoty z formuláře (sníží cenu).
let sleva = 0;
let kodZadan = false;

function zadejKod() {
  if (kodZadan == true) {
    return;
  }
  kodZadan = true;

  let kod = prompt("Zadej slevový kód (tip: NUANCE10)");

  if (kod == "NUANCE10") {
    sleva = 10;
    document.getElementById("kodInfo").textContent = "Sleva 10 % aktivní ✓";
  } else {
    document.getElementById("kodInfo").textContent = "Kód není platný";
  }
}


// ----- 3) KALKULAČKA SKINCARE RUTINY -----
function spocitat() {
  // hodnoty z formuláře
  let jmeno = document.getElementById("jmeno").value;
  let mesice = Number(document.getElementById("mesice").value);

  // kontrola
  if (jmeno == "" || mesice <= 0) {
    alert("Vyplň prosím jméno a počet měsíců.");
    return;
  }

  // typ pleti (radio)
  let typ = "";
  let tip = "";

  if (document.getElementById("sucha").checked) {
    typ = "suchá";
    tip = "Sáhni po hydratačním krému s kyselinou hyaluronovou.";
  } else if (document.getElementById("mastna").checked) {
    typ = "mastná";
    tip = "Vyzkoušej lehký gel a sérum s niacinamidem.";
  } else if (document.getElementById("smisena").checked) {
    typ = "smíšená";
    tip = "T-zónu ošetři lehčím gelem, tváře bohatším krémem.";
  } else {
    typ = "citlivá";
    tip = "Vybírej produkty bez parfemace a s jednoduchým složením.";
  }

  // produkty (checkbox) – cena za 1 měsíc
  let cena = 0;
  let pocet = 0;

  if (document.getElementById("cistic").checked) { cena = cena + 290; pocet++; }
  if (document.getElementById("serum").checked)  { cena = cena + 450; pocet++; }
  if (document.getElementById("krem").checked)   { cena = cena + 380; pocet++; }
  if (document.getElementById("spf").checked)    { cena = cena + 320; pocet++; }

  if (pocet == 0) {
    alert("Vyber aspoň jeden produkt.");
    return;
  }

  // výpočet
  let celkem = cena * mesice;
  celkem = celkem - (celkem * sleva / 100);
  let naDen = celkem / (mesice * 30);

  // výsledek zpět uživateli
  let vysledek = document.getElementById("vysledek");
  vysledek.style.display = "block";
  vysledek.innerHTML =
    "<h3>" + jmeno + ", tady je tvoje rutina</h3>" +
    "<p>Typ pleti: <b>" + typ + "</b><br>" +
    "Počet produktů: <b>" + pocet + "</b><br>" +
    "Sleva: <b>" + sleva + " %</b></p>" +
    "<p>Za " + mesice + " měs. zaplatíš <b>" + Math.round(celkem) + " Kč</b>" +
    " – to je jen <b>" + naDen.toFixed(1) + " Kč denně</b>.</p>" +
    "<p class='zvyrazneni'>" + tip + "</p>";
}


// ----- 4) KONTAKTNÍ FORMULÁŘ -----
function odeslat() {
  let jmeno = document.getElementById("kJmeno").value;
  let email = document.getElementById("kEmail").value;
  let souhlas = document.getElementById("souhlas").checked;

  if (jmeno == "" || email == "") {
    alert("Vyplň jméno a e-mail.");
    return;
  }
  if (souhlas == false) {
    alert("Musíš souhlasit se zpracováním údajů.");
    return;
  }

  let text = "Děkujeme, " + jmeno + "! Odpovíme ti na " + email + ".";

  if (document.getElementById("newsAno").checked) {
    text = text + " Newsletter ti budeme posílat každý měsíc.";
  }

  document.getElementById("dekujeme").style.display = "block";
  document.getElementById("dekujeme").textContent = text;
}
