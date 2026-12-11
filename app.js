let contador = Number(localStorage.getItem("contador")) || 0;
const title = document.getElementById("excersiceH1");
const image = document.getElementById("img");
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
    title.textContent = "Ejercicio 1 Serie 1";
    image.src = '<img src="D2E1.jpeg" ';
    image.src = "/D2E1.jpeg";
}  if(contador == 4){
    title.textContent = "Ejercicio 1 Serie 2";
    image.src = "/D2E1.jpeg";
} 
   if(contador == 6){
    title.textContent = "Ejercicio 1 Serie 3";
    image.src = "/D2E1.jpeg";
} 
   if(contador == 8){
    title.textContent = "Ejercicio 1 Serie 4";
    image.src = "/D2E1.jpeg";
} 

if(contador == 10 ){
    title.textContent = "Ejercicio 2 Serie 1";
    image.innerHTML = '<img src="D2E2.jpeg" alt="Logo">';
    image.src = "/D2E2.jpeg";
}   if(contador == 12){
    title.textContent = "Ejercicio 2 Serie 2";
    image.src = "/D2E2.jpeg";
} 
   if(contador == 14){
    title.textContent = "Ejercicio 2 Serie 3";
    image.src = "/D2E2.jpeg";
} 
   if(contador == 16){
    title.textContent = "Ejercicio 2 Serie 4";
    image.src = "/D2E2.jpeg";
} 

if(contador == 18){
    title.textContent = "Ejercicio 3 Serie 1";
    image.innerHTML = '<img src="D2E3.jpeg" alt="Logo">';
    image.src = "/D2E3.jpeg";
}  if(contador == 20){
    title.textContent = "Ejercicio 3 Serie 2";
    image.src = "/D2E3.jpeg";
} 
   if(contador == 22){
    title.textContent = "Ejercicio 3 Serie 3";
    image.src = "/D2E3.jpeg";
} 
   if(contador == 24){
    title.textContent = "Ejercicio 3 Serie 4";
    image.src = "/D2E3.jpeg";
} 
    if(contador == 26){
    title.textContent = "Ejercicio 4 Serie 1";
    image.innerHTML = '<img src="D2E4.jpeg" alt="Logo">';
    image.src = "/D2E4.jpeg";
}  if(contador == 28){
    title.textContent = "Ejercicio 4 Serie 2";
    image.src = "/D2E4.jpeg";
} 
   if(contador == 30){
    title.textContent = "Ejercicio 4 Serie 3";
    image.src = "/D2E4.jpeg";
} 
   if(contador == 32){
    title.textContent = "Ejercicio 4 Serie 4";
    image.src = "/D2E4.jpeg";
} 

