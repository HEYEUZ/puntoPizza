const producto = document.querySelectorAll(".tarjeta")
const miLista = document.querySelector("#lista")
const botonAgregar = document.querySelectorAll(".boton");
const botonVaciar = document.querySelector("#vaciar");
const total = document.querySelector(".totalPrecio");
let precioTotal = 0;
for(let i = 0; i < botonAgregar.length; i++ ){
    //Codigo a ejecutar 
    botonAgregar[i].addEventListener('click',function(){
        //Codigo del evento
        const nombreProducto = producto[i].querySelector("h3").textContent;
        const precioProducto = parseFloat(producto[i].querySelector(".precio").textContent.replace("$",""));

        //creamos los items por cada producto en la lista del carrito. Usamos createElement
        const nuevoItem = document.createElement("li");
        nuevoItem.innerHTML = `${nombreProducto} - $${precioProducto}`;
        //elementopadre.appendChild(elementoHijo)
        miLista.appendChild(nuevoItem);
        
        //Botono eliminar para cada producto (item) de la lista del carrito. 
        const botonEliminar = document.createElement("button");
        botonEliminar.textContent = "x";
        botonEliminar.classList.add("botonX");
        nuevoItem.appendChild(botonEliminar);
        botonEliminar.addEventListener('click', ()=>{
            miLista.removeChild(nuevoItem);
            precioTotal = precioTotal - precioProducto;
            total.textContent = precioTotal

        })

        //Suma total de los precios
        precioTotal += precioProducto;
        total.textContent = precioTotal; 
        
    })
}
//EventListener para el boton vaciar.
botonVaciar.addEventListener('click',function(){
    miLista.innerHTML = "";
    precioTotal = 0;
    total.textContent = precioTotal;
})