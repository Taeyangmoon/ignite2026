for (const details of document.querySelectorAll(".lesson details")) details.open = true;
const button = document.querySelector("#print-button");
button.hidden = false;
button.addEventListener("click", () => window.print());
