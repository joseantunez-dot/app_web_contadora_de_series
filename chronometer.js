let contador = Number(localStorage.getItem("contador")) || 0;
var chronometer = 60
const cuenta = document.getElementById('chronometer');
const id = setInterval(()=>{
    chronometer --;
    var minEntero = Math.floor(chronometer/60);
    var segSobrantes = (chronometer%60);
    cuenta.textContent = chronometer;
    if(chronometer == 0){
        clearInterval(id);
        cuenta.textContent = "01.00"
    }
},1000)

window.addEventListener('keydown',(event)=>{
    contador++;
    console.log(contador);
    //alert("Boton presionado");
    localStorage.setItem("contador",contador);
    window.location.href = "/index.html";
    
})