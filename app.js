const botonBuscar = document.getElementById("botonBuscar");
const inputNombre = document.getElementById("nombre");
const nombrePais = document.getElementById("nombrePais");
const idioma = document.getElementById("idioma");
const area = document.getElementById("area");
const imagen = document.getElementById("imagen");

async function buscarPais(){
    const respuesta = await fetch("https://restcountries.com/v3.1/name/" + inputNombre.value);
    const data = await respuesta.json();
    const infoPais = data[0];

    nombrePais.innerText = infoPais.name.official;
    idioma.innerText = Object.values(infoPais.languages).join(", ");
    area.innerText = infoPais.area + " km²";
    imagen.src = infoPais.flags.png;
    }

botonBuscar.addEventListener("click", e => {
    e.preventDefault();
    buscarPais();
});