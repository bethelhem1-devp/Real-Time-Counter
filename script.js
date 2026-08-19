 const area = document.getElementById("text-input");


 const counter= document.getElementById("char-count");  


area.addEventListener("input", (e) => {

const currentLength= e.target.value.length;

 counter.textContent = "Character Count: " + currentLength + "/50";


if(currentLength > 50){
  area.value = area.value.slice(0, 50);
}

if(currentLength === 50){
  counter.style.color = "red";
} else{
  counter.style.color = "";
}
  




});
