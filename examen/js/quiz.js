function corriger() {

  var score = 0;

  if (document.getElementById("q1a").checked) score++;
  if (document.getElementById("q2a").checked) score++;
  if (document.getElementById("q3a").checked) score++;
  if (document.getElementById("q4a").checked) score++;
  if (document.getElementById("q5a").checked) score++;
  if (document.getElementById("q6a").checked) score++;
  if (document.getElementById("q7a").checked) score++;
  if (document.getElementById("q8a").checked) score++;
  if (document.getElementById("q9a").checked) score++;
  if (document.getElementById("q10a").checked) score++;
  if (document.getElementById("q11a").checked) score++;
  if (document.getElementById("q12a").checked) score++;
  if (document.getElementById("q13a").checked) score++;
  if (document.getElementById("q14a").checked) score++;
  if (document.getElementById("q15a").checked) score++;

  document.getElementById("resultat").innerHTML =
    "Votre note est : " + score + " / 15";

document.getElementById("correction").innerHTML =
    "Réponses correctes : <br>" +
    "1. HTML est un langage de balisage<br>" +
    "2. CSS sert à mettre en forme une page web<br>" +
    "3. JavaScript rend une page interactive<br>" +
    "4. Extension d’une page web : .html<br>" +
    "5. CSS signifie Cascading Style Sheets<br>" +
    "6. JavaScript est un langage de programmation<br>" +
    "7. Le navigateur affiche les pages web<br>" +
    "8. CSS change les couleurs et la mise en page<br>" +
    "9. JavaScript est utilisé côté client<br>" +
    "10. HTML structure une page web<br>" +
    "11. Un site web est composé de pages web<br>" +
    "12. CSS est lié à HTML par un fichier externe<br>" +
    "13. JavaScript vérifie un formulaire<br>" +
    "14. HTML, CSS et JS servent au développement web<br>" +
    "15. Un formulaire permet de saisir des informations";
}