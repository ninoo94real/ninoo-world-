function showMessaage() {
    const message =
document.getElementById("message");

    message.textContent = 
         "Thank you for visiting my website! Stay tuned for more entertainment.";
}
function changeLanguage() {
    const language =
    document.getElementById("language").value;
    document.querySelectorAll("[data-en]").forEach(element => {
        element.textContent =
        element.getAttribute("data-" + language);
    });
}