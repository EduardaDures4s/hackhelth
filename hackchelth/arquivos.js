    const inputArquivo = document.getElementById("carteira");
    const preview = document.getElementById("preview");

    inputArquivo.addEventListener("change", function() {

      const arquivo = inputArquivo.files[0];

      if (arquivo) {

        const leitor = new FileReader();

        leitor.onload = function(e) {
          preview.src = e.target.result;
          preview.style.display = "block";
        }

        leitor.readAsDataURL(arquivo);
      }
    });

    document.getElementById("formulario")
      .addEventListener("submit", function(event) {

      event.preventDefault();

      const arquivo = inputArquivo.files[0];

      if (!arquivo) {
        alert("Envie a foto da carteira de vacinação");
        return;
      }

    });