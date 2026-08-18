function somar() {
    var creito = Number(document.getElementById("val1").value);
    var craudio = Number(document.getElementById("val2").value);
    var resultado = creito + craudio;
    document.getElementById("result").textContent = resultado;


}

let estado = 0;

function semaforo() {
  document.getElementById("vermelho").style.background = "gray";
  document.getElementById("amarelo").style.background = "gray";
  document.getElementById("verde").style.background = "gray";

  if(estado === 1) {
  document.getElementById("amarelo").style.background = "yellow";
  estado = 2;
  } else if(estado === 0) { 
  document.getElementById("verde").style.background = "green";
  estado = 1;
} else {
  document.getElementById("vermelho").style.background = "red";
  estado = 0;
}
}
semaforo();
setInterval(semaforo, 3000);