let contador = Number(localStorage.getItem("contador")) || 0;
const title = document.getElementById("excersiceH1");
var chronometer = 60
console.log("Probando JS")
window.addEventListener('keydown',(event)=>{
    
    //alert("Boton presionado");
    contador++;
    console.log(contador);
localStorage.setItem("contador",contador);
window.location.href = "/chronometer.html";
})
    if(contador == 2){
    
    title.textContent = "Ejercicio 1 Serie 2";
}    if(contador == 4){
    
    title.textContent = "Ejercicio 1 Serie 3";
}    if(contador == 6){
    
    title.textContent = "Ejercicio 1 Serie 4";
}
    if(contador == 8){
    
    title.textContent = "Ejercicio 1 Serie 4.1";
}
