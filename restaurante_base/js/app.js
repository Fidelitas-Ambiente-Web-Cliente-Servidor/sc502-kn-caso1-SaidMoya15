// Array obligatorio proporcionado

const menu = [
{ nombre:'Bruschetta Clásica',descripcion:'Pan tostado con tomate y albahaca fresca',precio:4500,categoria:'Entrada'},
{ nombre:'Tabla de Quesos',descripcion:'Selección de quesos importados con mermelada',precio:7800,categoria:'Entrada'},
{ nombre:'Lomo al Vino Tinto',descripcion:'Lomo de res en reducción de vino tinto',precio:15500,categoria:'Plato Fuerte'},
{ nombre:'Pasta Carbonara',descripcion:'Pasta con tocino, huevo y queso parmesano',precio:10200,categoria:'Plato Fuerte'},
{ nombre:'Salmón a la Plancha',descripcion:'Filete de salmón con vegetales al vapor',precio:13800,categoria:'Plato Fuerte'},
{ nombre:'Tiramisú',descripcion:'Postre italiano con café y mascarpone',precio:5200,categoria:'Postre'},
{ nombre:'Cheesecake de Maracuyá',descripcion:'Cheesecake cremoso con coulis de maracuyá',precio:4800,categoria:'Postre'},
];

let reservas=[];


// Renderiza menú dinámicamente

function renderMenu(lista=menu){

const container=document.getElementById("menu-container");

container.innerHTML="";

lista.forEach(plato=>{

const card=document.createElement("div");
card.classList.add("card-plato");

card.innerHTML=`

<h3>${plato.nombre}</h3>

<p>${plato.descripcion}</p>

<p><strong>₡${plato.precio.toLocaleString()}</strong></p>

<p>${plato.categoria}</p>

`;

container.appendChild(card);

});

}


// Filtra categorías

function filtrarCategoria(categoria){

let filtrado;

if(categoria==="Todos"){

filtrado=menu;

}else{

filtrado=menu.filter(
plato=>plato.categoria===categoria
);

}

renderMenu(filtrado);


// Cambia botón activo

document.querySelectorAll(".filtro")
.forEach(btn=>{

btn.classList.remove("activo");

if(btn.textContent.includes(categoria)
|| categoria==="Todos" &&
btn.textContent==="Todos"){

btn.classList.add("activo");

}

});

}


// Valida formulario

function validarFormulario(){

let valido=true;

const nombre=document.getElementById("nombre").value.trim();

const correo=document.getElementById("correo").value.trim();

const fecha=document.getElementById("fecha").value;

const personas=document.getElementById("personas").value;

document.querySelectorAll(".error-campo")
.forEach(e=>e.textContent="");


// nombre

if(!/^[A-Za-zÀ-ÿ\s]{5,}$/.test(nombre)){

document.getElementById("errorNombre")
.innerHTML="<span class='error-campo'>Nombre inválido</span>";

valido=false;

}


// correo

let regexCorreo=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!regexCorreo.test(correo)){

document.getElementById("errorCorreo")
.innerHTML="<span class='error-campo'>Correo inválido</span>";

valido=false;

}


// fecha

let hoy=new Date().toISOString().split("T")[0];

if(fecha<hoy){

document.getElementById("errorFecha")
.innerHTML="<span class='error-campo'>Fecha inválida</span>";

valido=false;

}


// personas

if(personas<1 || personas>20){

document.getElementById("errorPersonas")
.innerHTML="<span class='error-campo'>Debe ser entre 1 y 20</span>";

valido=false;

}


document.getElementById("btnEnviar")
.disabled=!valido;

return valido;

}



// Agrega reserva

function agregarReserva(e){

e.preventDefault();

if(!validarFormulario()) return;


const reserva={

nombre:nombre.value,
correo:correo.value,
fecha:fecha.value,
hora:hora.value,
personas:Number(personas.value)

};

reservas.push(reserva);

const fila=document.createElement("tr");

fila.classList.add("fila-reserva");

if(reserva.personas>=6){

fila.classList.add("grupo");

}

fila.innerHTML=`

<td>${reserva.nombre}</td>
<td>${reserva.correo}</td>
<td>${reserva.fecha}</td>
<td>${reserva.hora}</td>
<td>${reserva.personas}</td>

`;

document.getElementById("tablaReservas")
.appendChild(fila);

actualizarResumen();

document.getElementById("formReserva")
.reset();

document.getElementById("btnEnviar")
.disabled=true;

}



// Actualiza resumen

function actualizarResumen(){

let totalReservas=reservas.length;

let totalPersonas=reservas.reduce(
(acum,r)=>acum+r.personas,0
);

let mayor=reservas.reduce(
(max,r)=>
r.personas>max.personas?r:max,
reservas[0]
);

document.getElementById("resumen")
.innerHTML=`

<h4>Resumen</h4>

<p>Total reservas: ${totalReservas}</p>

<p>Total personas: ${totalPersonas}</p>

<p>Mayor reserva:
${mayor.nombre}
(${mayor.personas} personas)
</p>

`;

}


// Eventos

document.addEventListener(
"DOMContentLoaded",
()=>{

renderMenu();

document.querySelectorAll(
"#formReserva input,#formReserva select"
)
.forEach(campo=>{

campo.addEventListener(
"input",
validarFormulario
);

});

document.getElementById(
"formReserva"
)
.addEventListener(
"submit",
agregarReserva
);

}
);