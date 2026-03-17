let h = document.querySelector("#titol-principal");
h.style.color = "blue";

let p = document.getElementById("paragraf-hola")
p.textContent = "Hola Món"

let imatge = document.querySelector("#imatge-canviant")
imatge.setAttribute("src", "https://th.bing.com/th/id/OIP.06-X6cNobblFGIrguLprwAHaGH?w=237&h=195&c=7&r=0&o=7&pid=1.7&rm=3")

let fons = document.querySelector("#caixa-estil");
fons.addEventListener("click", function() {
fons.style.backgroundColor = "#75bf3c";}
);

const boto = document.querySelector("#boto-toggle");
const textClasse = document.querySelector("#text-classe");
boto.addEventListener("click", function() {
textClasse.classList.toggle("actiu");}
);

const botoAlert = document.querySelector("#boto-alerta");
botoAlert.addEventListener("click", function() {
alert("Hola! Has fet clic al botó ");}
);

const botoAfegir = document.querySelector("#boto-afegir");
const llista = document.querySelector("#llista-compra");
botoAfegir.addEventListener("click", function() {
const nouItem = document.createElement("li");
nouItem.textContent = "Nou producte";
llista.appendChild(nouItem);}
);

const eliminaElement = document.querySelector("#element-eliminar");
eliminaElement.addEventListener("click", function() {
eliminaElement.remove();}
);