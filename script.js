let productos=[

{nombre:"Funko Broly",precio:25,imagen:"imagenes/broly.jpeg"},

{nombre:"Funko Goku GT",precio:25,imagen:"imagenes/Goku.jpeg"},

{nombre:"Funko Goku",precio:25,imagen:"imagenes/Goku02.jpeg"},

{nombre:"Funko Goku Niño",precio:25,imagen:"imagenes/Goku03.jpeg"},

{nombre:"Funko Majin Buu",precio:25,imagen:"imagenes/Majin buu.jpeg"},

{nombre:"Funko Piccolo",precio:25,imagen:"imagenes/piccolo.jpeg"},

{nombre:"Funko Bo Katan",precio:25,imagen:"imagenes/Bo katan.jpeg"},

{nombre:"Funko Combat",precio:25,imagen:"imagenes/Combat.jpeg"},

{nombre:"Funko luke",precio:25,imagen:"imagenes/Luke.jpeg"}

];

let carrito=[];

mostrarProductos();

function mostrarProductos(){

let contenedor=document.getElementById("productos");

contenedor.innerHTML="";

for(let i=0;i<productos.length;i++){

contenedor.innerHTML+=`

<div class="producto">

<img src="${productos[i].imagen}">

<h3>${productos[i].nombre}</h3>

<p>S/. ${productos[i].precio}</p>

<button onclick="agregar(${i})">

Agregar

</button>

</div>

`;

}

}

function agregar(i){

carrito.push(productos[i]);

mostrarCarrito();

}

function mostrarCarrito(){

let lista=document.getElementById("listaCarrito");

lista.innerHTML="";

let total=0;

for(let i=0;i<carrito.length;i++){

lista.innerHTML+=`

<li>

${carrito[i].nombre}

S/.${carrito[i].precio}

<button onclick="eliminar(${i})">

❌

</button>

</li>

`;

total+=carrito[i].precio;

}

document.getElementById("cantidad").innerHTML=carrito.length;

document.getElementById("total").innerHTML=total;

}

function eliminar(i){

carrito.splice(i,1);

mostrarCarrito();

}

function comprar(){

if(carrito.length==0){

alert("El carrito está vacío");

return;

}

let mensaje="Hola, deseo comprar:%0A%0A";

let total=0;

for(let i=0;i<carrito.length;i++){

mensaje+=carrito[i].nombre+

" S/."+carrito[i].precio+

"%0A";

total+=carrito[i].precio;

}

mensaje+="%0ATotal: S/."+total;

let telefono="51976451629";

window.open(

"https://wa.me/"+telefono+"?text="+mensaje

);

}

function buscarProducto(){

let texto=document.getElementById("buscar").value.toLowerCase();

let tarjetas=document.getElementsByClassName("producto");

for(let i=0;i<productos.length;i++){

if(productos[i].nombre.toLowerCase().includes(texto)){

tarjetas[i].style.display="block";

}

else{

tarjetas[i].style.display="none";

}

}

}