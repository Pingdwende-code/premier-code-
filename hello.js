alert("Bonjour mes premiers pas en java-script");
let bouton = document.getElementById("Monbouton");
let text =document.getElementById("text");
bouton.addEventListener("click",function() 
{ text.textContent="Tout est possible a celui qui croit";
    text.style.color ="red";
    text.style.fontSize = "29px";
    if (text.style.display === "none") {
        text.style.display = "block";
    } else {
        text.style.display = "none";
    }
    });
let valider = document.getElementById("valider");
let  nom = document.getElementById("nom");
let resultat = document.getElementById("resultat");
valider.addEventListener("click",function () 
{ let nomUtilisateur = nom.value;
    if(nomUtilisateur==="") { resultat.textContent="Veuillez entrer votre nom";
     }
       else { 
     resultat.textContent ="QUE DIEU SOIT AVEC  " +  nomUtilisateur; 
    }
});    