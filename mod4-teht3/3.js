'use strict';
const names = ['John', 'Paul', 'Jones'];

const lista = document.querySelector("#target");
for (let name of names) {
    const li = document.createElement("li");
    li.textContent = name;
    lista.appendChild(li);
}