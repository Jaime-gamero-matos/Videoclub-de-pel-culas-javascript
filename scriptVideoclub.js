let nombresPeliculas= [];

let botonAniadir= document.getElementById("btn-aniadir");
let botonLimpiar= document.getElementById("btn-limpiar");
let imputPelicula=document.getElementById("pelicula-input");

let listaPeliculas=document.getElementById("lista-peliculas");

function mostrarPeliculas() {    
    listaPeliculas.innerText="";
    nombresPeliculas.forEach(pelicula => {
        let nuevoLi= document.createElement("li");
        nuevoLi.innerText=pelicula;
        listaPeliculas.appendChild(nuevoLi);
    });
}

botonAniadir.addEventListener("click", () => {
    nombresPeliculas.push(imputPelicula.value);
    mostrarPeliculas();
    imputPelicula.value="";
});

botonLimpiar.addEventListener("click", () => {
    listaPeliculas.innerText="";
    imputPelicula.value="";
    nombresPeliculas= [];
});