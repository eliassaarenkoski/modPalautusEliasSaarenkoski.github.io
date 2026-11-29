const ul = document.querySelector("#target");

const eka = document.createElement("li");
const toka = document.createElement("li");
const kolmas = document.createElement("li");

eka.textContent = "First item";
toka.textContent = "Second item";
kolmas.textContent = "Third item";

ul.appendChild (eka);
ul.appendChild (toka);
ul.appendChild (kolmas);

toka.classList.add("my-item");