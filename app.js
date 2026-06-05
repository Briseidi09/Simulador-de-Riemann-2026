let chart;
let rects = [];

/* ==========================
   EVALUAR FUNCIÓN
========================== */

function f(x){

try{

const expr =
document.getElementById("func").value;

return math.evaluate(
expr,
{ x:x }
);

}
catch{

return NaN;

}

}

/* ==========================
   INTEGRAL DE REFERENCIA
========================== */

function integralNumerica(a,b){

const pasos = 10000;

const h =
(b-a)/pasos;

let area = 0;

for(let i=0;i<pasos;i++){

const x1 = a+i*h;
const x2 = x1+h;

area +=
((f(x1)+f(x2))/2)*h;

}

return area;

}

/* ==========================
   CÁLCULO PRINCIPAL
========================== */

function calcular(){

let a =
Number(
document.getElementById("a").value
);

let b =
Number(
document.getElementById("b").value
);

let n =
Number(
document.getElementById("n").value
);

let tipo =
document.getElementById("tipo").value;

if(n<=0){

alert(
"n debe ser mayor que cero"
);

return;

}

let dx =
(b-a)/n;

rects = [];

let suma = 0;

let xs = [];
let ys = [];

for(let i=0;i<=1000;i++){

let x =
a+(b-a)*(i/1000);

xs.push(x);

ys.push(f(x));

}

if(
ys.some(y=>!isFinite(y))
){

alert(
"Función inválida."
);

return;

}

let tablaHTML = "";
let sumaTexto = "";

for(let i=0;i<n;i++){

let xEval;

if(tipo==="left"){

xEval =
a+i*dx;

}

if(tipo==="right"){

xEval =
a+(i+1)*dx;

}

if(tipo==="mid"){

xEval =
a+(i+0.5)*dx;

}

let altura =
f(xEval);

let areaRect =
altura*dx;

suma += areaRect;

rects.push({

x:a+i*dx,
w:dx,
h:altura

});

tablaHTML += `

<tr>

<td>${i+1}</td>

<td>
${xEval.toFixed(6)}
</td>

<td>
${altura.toFixed(6)}
</td>

<td>
${dx.toFixed(6)}
</td>

<td>
${areaRect.toFixed(6)}
</td>

</tr>

`;

if(i===0){

sumaTexto =
areaRect.toFixed(4);

}
else{

sumaTexto +=
" + "+
areaRect.toFixed(4);

}

}

/* TABLA */

document.querySelector(
"#tabla tbody"
).innerHTML =
tablaHTML;

/* SUMA CONSTRUIDA */

document.getElementById(
"sumaConstruccion"
).innerHTML =

`

<div class="sum-line">

Área total =

${sumaTexto}

</div>

<div class="sum-line">

<b>

Resultado:

${suma.toFixed(8)}

</b>

</div>

`;

/* REFERENCIA */

let real =
integralNumerica(a,b);

let error =
Math.abs(
real-suma
);

/* RESULTADOS */

document.getElementById(
"resultados"
).innerHTML =

`

<div class="step success">

<b>Función:</b>

${document.getElementById("func").value}

</div>

<div class="step">

<b>Intervalo:</b>

[${a}, ${b}]

</div>

<div class="step">

<b>Método:</b>

${tipo}

</div>

<div class="step">

<b>Δx:</b>

${dx.toFixed(8)}

</div>

<div class="step success">

<b>Suma de Riemann:</b>

${suma.toFixed(8)}

</div>

<div class="step">

<b>Integral de referencia:</b>

${real.toFixed(8)}

</div>

<div class="step warning">

<b>Error absoluto:</b>

${error.toFixed(8)}

</div>

`;

/* EXPLICACIÓN */

document.getElementById(
"pasoAPaso"
).innerHTML =

`

<div class="step">

1. Se divide el intervalo
[${a}, ${b}]
en ${n} partes iguales.

</div>

<div class="step">

2. Cada rectángulo tiene ancho

<b>
${dx.toFixed(6)}
</b>

</div>

<div class="step">

3. Se evalúa la función usando el método

<b>${tipo}</b>

</div>

<div class="step">

4. Se calcula:

Área = altura × ancho

</div>

<div class="step">

5. Se suman todas las áreas.

</div>

<div class="step success">

Resultado final:

${suma.toFixed(8)}

</div>

`;

/* GRÁFICA */

dibujarGrafica(
xs,
ys
);

}

/* ==========================
   DIBUJAR GRÁFICA
========================== */

function dibujarGrafica(xs,ys){

if(chart){

chart.destroy();

}

chart = new Chart(

document.getElementById(
"chart"
),

{

type:"line",

data:{

datasets:[{

label:"f(x)",

data:xs.map(
(x,i)=>({
x:x,
y:ys[i]
})
),

borderColor:"#000",

borderWidth:3,

pointRadius:0,

tension:.1

}]

},

options:{

responsive:true,

plugins:{

legend:{
display:true
}

},

scales:{

x:{

type:"linear"

}

}

},

plugins:[{

id:"riemann",

beforeDatasetsDraw(chart){

const ctx =
chart.ctx;

const xScale =
chart.scales.x;

const yScale =
chart.scales.y;

rects.forEach(r=>{

let x1 =
xScale.getPixelForValue(
r.x
);

let x2 =
xScale.getPixelForValue(
r.x+r.w
);

let y0 =
yScale.getPixelForValue(
0
);

let y1 =
yScale.getPixelForValue(
r.h
);

ctx.fillStyle =
"rgba(52,152,219,.25)";

ctx.strokeStyle =
"#2980b9";

ctx.fillRect(

x1,

Math.min(y0,y1),

x2-x1,

Math.abs(y1-y0)

);

ctx.strokeRect(

x1,

Math.min(y0,y1),

x2-x1,

Math.abs(y1-y0)

);

});

}

}]

}

);

}

/* ==========================
   EJECUCIÓN INICIAL
========================== */

calcular();
/* ==========================
   GRÁFICA DE CONVERGENCIA
========================== */

let convergenciaChart;

function verConvergencia(){

let a =
Number(document.getElementById("a").value);

let b =
Number(document.getElementById("b").value);

let real =
integralNumerica(a,b);

let valoresN =
[2,4,8,16,32,64];

let errores = [];

for(let n of valoresN){

let dx = (b-a)/n;

let suma = 0;

let tipo =
document.getElementById("tipo").value;

for(let i=0;i<n;i++){

let xEval;

if(tipo==="left")
xEval=a+i*dx;

if(tipo==="right")
xEval=a+(i+1)*dx;

if(tipo==="mid")
xEval=a+(i+0.5)*dx;

suma += f(xEval)*dx;

}

errores.push(
Math.abs(real-suma)
);

}

if(convergenciaChart){

convergenciaChart.destroy();

}

convergenciaChart =
new Chart(

document.getElementById(
"convergenciaChart"
),

{

type:"line",

data:{

labels:valoresN,

datasets:[{

label:"Error",

data:errores,

borderColor:"#e74c3c",

backgroundColor:
"rgba(231,76,60,.2)",

fill:true,

tension:.3

}]

},

options:{

responsive:true,

plugins:{

legend:{
display:true
}

}

}

}

);

}
let animacionActiva = false;

function animarRiemann(){

if(animacionActiva) return;

animacionActiva = true;

let a = Number(document.getElementById("a").value);
let b = Number(document.getElementById("b").value);
let n = Number(document.getElementById("n").value);
let tipo = document.getElementById("tipo").value;

let dx = (b-a)/n;

rects = [];

let i = 0;

function paso(){

if(i >= n){

animacionActiva = false;

calcular();

return;

}

let xEval;

if(tipo==="left") xEval = a+i*dx;
if(tipo==="right") xEval = a+(i+1)*dx;
if(tipo==="mid") xEval = a+(i+0.5)*dx;

rects.push({
x:a+i*dx,
w:dx,
h:f(xEval)
});

i++;

/* reconstruir gráfica progresivamente */
dibujarGraficaAnimada();

setTimeout(paso, 300);

}

paso();

}
function dibujarGraficaAnimada(){

let a = Number(document.getElementById("a").value);
let b = Number(document.getElementById("b").value);

let xs = [];
let ys = [];

for(let i=0;i<=500;i++){

let x = a + (b-a)*i/500;

xs.push(x);

ys.push(f(x));

}

if(chart) chart.destroy();

chart = new Chart(

document.getElementById("chart"),

{

type:"line",

data:{

datasets:[

{

label:"f(x)",

data:xs.map((x,i)=>({x:x,y:ys[i]})),

borderColor:"#000",

borderWidth:3,

pointRadius:0

}

]

},

options:{

responsive:true,

scales:{ x:{ type:"linear" } }

},

plugins:[{

id:"anim",

beforeDatasetsDraw(chart){

const ctx = chart.ctx;

const xScale = chart.scales.x;

const yScale = chart.scales.y;

rects.forEach(r=>{

let x1 = xScale.getPixelForValue(r.x);
let x2 = xScale.getPixelForValue(r.x+r.w);
let y0 = yScale.getPixelForValue(0);
let y1 = yScale.getPixelForValue(r.h);

ctx.fillStyle = "rgba(52,152,219,.25)";
ctx.strokeStyle = "#2980b9";

ctx.fillRect(x1,Math.min(y0,y1),x2-x1,Math.abs(y1-y0));
ctx.strokeRect(x1,Math.min(y0,y1),x2-x1,Math.abs(y1-y0));

});

}

}]

}

);

}