let Div = document.createElement('div');
let Paragraphe = document.createElement('p');
Paragraphe.textContent = "Ceci est un paragraphe";
Div.appendChild(Paragraphe);
document.body.appendChild(Div);
setTimeout(function() {
    Paragraphe.textContent = "Le texte a ete modifieA";
Paragraphe.style.backgroundColor = "lightblue";
    Paragraphe.style.textAlign = "center";
}, 2000);
Div.addEventListener('click', function() {
    Paragraphe.textContent = "Un clic a ete detecte";
});