function formulaire() {
      var nom = document.getElementById("nom").value;
      var email = document.getElementById("email").value;
      var message = document.getElementById("message").value;

      if (nom === "" || email === "" || message === "") {
        alert("Veuillez remplir tous les champs.");
        return false;
      } else {
        alert("Message envoyé avec succès !");
        return true;
      }
    }