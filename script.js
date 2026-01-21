let contador = 0;

document.querySelector("#mais").onclick = function () {
  contador = contador + 100000;
  document.querySelector("#numero").innerText = contador;
};

document.querySelector("#menos").onclick = function () {
  contador = contador - 10;
  document.querySelector("#numero").innerText = contador;
};

document.querySelector("#Junior").onclick = function () {
  contador = 0;
  document.querySelector("#numero").innerText = contador;
};
