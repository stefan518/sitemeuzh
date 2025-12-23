const buton = document.getElementById("buton-cumpara");
const mesajDiv = document.getElementById("mesaj");

buton.addEventListener("click", function() {
    // Schimbă textul cu ce vrei tu
    mesajDiv.innerHTML = `
        Mulțumim pentru interes! 🥳<br>
        <a href="ebook.pdf" download>Click aici pentru a descărca ebook-ul</a>
    `;
});
