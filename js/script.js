const piloti = [
  "Fernando Alonso",
  "Lando Norris",
  "Lewis Hamilton",
  "Isack Hadjar",
  "Max Verstappen",
  "Carlos Sainz",
  "Kimi Antonelli",
  "Oscar Piastri",
  "Charles Leclerc",
  "Nico Hulkenberg",
  "George Russell"
];

const tempi = [
  80.220,
  78.774,
  78.710,
  79.103,
  78.452,
  79.650,
  78.215,
  79.002,
  78.891,
  79.002,
  78.603
];

let btn = document.getElementById("bottone");
btn.addEventListener("click", function(){ elabora();})

function elabora(){
    document.getElementById("divStat").classList.toggle("d-none")
    media();

    document.getElementById("tempoMedio").innerHTML = "TEMPO MEDIO: " + media();

    document.getElementById("pilotiInGara").innerHTML = piloti.length + " Piloti in gara";

    document.getElementById("pilotaPiuVeloce").innerHTML = "Il pilota più veloce è " + piloti[tempoMigliore()] + " (" + tempi[tempoMigliore()] + "s)";
}

function media(){
    let media = 0;
    for(let i = 0; i < tempi.length; i++){
        media += tempi[i];
    }

    media = media/tempi.length;

    return media.toFixed(3);
}

function tempoMigliore(){
    let tMin = tempi[0];
    for(let i = 1; i < tempi.length; i++){
        if (tMin > tempi[i]){
            tMin = tempi[i];
        }
    }

    return tempi.indexOf(tMin);
}