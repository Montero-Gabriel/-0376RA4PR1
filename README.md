# README - Exercicis DOM amb JavaScript

Aquest document recull exercicis bàsics de manipulació del DOM amb JavaScript, amb l’enunciat i el codi corresponent en cada cas.

---

## Exercicis

### 1. Selecció
**Enunciat:** Usa `querySelector` per canviar el color d'un `<h1>` quan la pàgina carregui.  
**Codi:** `let h = document.querySelector("#titol-principal"); h.style.color = "blue";`

---

### 2. Contingut
**Enunciat:** Fes que un paràgraf `<p>` mostri "Hola Món" usant `textContent`.  
**Codi:** `let p = document.getElementById("paragraf-hola"); p.textContent = "Hola Món";`

---

### 3. Atributs
**Enunciat:** Canvia la `src` d'una imatge `<img>` usant `setAttribute`.  
**Codi:** `let imatge = document.querySelector("#imatge-canviant"); imatge.setAttribute("src", "https://th.bing.com/th/id/OIP.06-X6cNobblFGIrguLprwAHaGH?w=237&h=195&c=7&r=0&o=7&pid=1.7&rm=3");`

---

### 4. Estils
**Enunciat:** Canvia el color de fons (`backgroundColor`) d'un element en fer-li clic.  
**Codi:** `let fons = document.querySelector("#caixa-estil"); fons.addEventListener("click", function() { fons.style.backgroundColor = "#75bf3c"; });`

---

### 5. Classes
**Enunciat:** Crea un botó que afegeixi/tregui la classe `actiu` amb `classList.toggle`.  
**Codi:** `const boto = document.querySelector("#boto-toggle"); const textClasse = document.querySelector("#text-classe"); boto.addEventListener("click", function() { textClasse.classList.toggle("actiu"); });`

---

### 6. Esdeveniments
**Enunciat:** Afegeix un `addEventListener` a un botó perquè tregui una alerta (`alert`).  
**Codi:** `const botoAlert = document.querySelector("#boto-alerta"); botoAlert.addEventListener("click", function() { alert("Hola! Has fet clic al botó "); });`

---

### 7. Estructura
**Enunciat:** Crea un nou `<li>` amb `createElement` i afegeix-lo a una `<ul>` amb `appendChild`.  
**Codi:** `const botoAfegir = document.querySelector("#boto-afegir"); const llista = document.querySelector("#llista-compra"); botoAfegir.addEventListener("click", function() { const nouItem = document.createElement("li"); nouItem.textContent = "Nou producte"; llista.appendChild(nouItem); });`

---

### 8. Eliminació
**Enunciat:** Fes que un element desaparegui en fer-li clic usant el mètode `remove()`.  
**Codi:** `const eliminaElement = document.querySelector("#element-eliminar"); eliminaElement.addEventListener("click", function() { eliminaElement.remove(); });`