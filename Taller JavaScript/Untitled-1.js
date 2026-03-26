//ejercicios 1//
var nombre = "Miguel";
console.log(nombre);

nombre = "Juan";
console.log(nombre);

const nombre = "Miguel";
console.log(nombre);

nombre = "Juan"; 

if (false) {
  let edad = 20;
}

console.log(edad); 

//ejercicios 2//

let texto = "Hola mundo";
let numero = 25;
let esEstudiante = true;
let vacio = null;
let indefinido;

console.log(typeof texto);        // string
console.log(typeof numero);       // number
console.log(typeof esEstudiante); // boolean
console.log(typeof vacio);        // object
console.log(typeof indefinido);   // undefined

let persona = {
  nombre: "Miguel",
  edad: 22
};

let hobbies = ["fútbol", "videojuegos", "música"];

console.log(typeof persona); // object
console.log(typeof hobbies); // object

//Ejercicios 3//

let numero1 = 10;
let numero2 = "5";

console.log(numero1 + numero2); // ?
console.log(numero1 * numero2); // ?

// Number → String
let texto = String(25);
console.log(texto);        // "25"
console.log(typeof texto); // string

// String → Number
let numero = Number("100");
console.log(numero);        // 100
console.log(typeof numero); // number

// String → Boolean
let vacio = Boolean("");
let palabra = Boolean("hola");

console.log(vacio);   // false
console.log(palabra); // true

//Ejercicios 4//

console.log(10 === "10"); // false
console.log(10 == "10");  // true

let numero = 7;

if (numero % 2 === 0) {
  console.log("Es par");
} else {
  console.log("Es impar");
}

for (let i = 1; i <= 5; i++) {
  console.log(i);
}

//Ejercicios 5//

function multiplicar(a, b) {
  return a * b;
}

let resultado = multiplicar(4, 5);
console.log(resultado); // 20

const multiplicar = (a, b) => a * b;

console.log(multiplicar(4, 5)); // 20

const saludar = () => "¡Hola a todos!";

console.log(saludar());

//Ejercicios 6//

let global = "Soy global";

function prueba() {
  let local = "Soy local";
  
  console.log(global); 
  console.log(local);  
}

prueba();

console.log(global); 
console.log(local);  

let coche = {
  marca: "Toyota",
  
  mostrarMarca: function() {
    console.log(this.marca);
  }
};

coche.mostrarMarca(); // Toyota

//Ejercicios 7//

let frutas = ["Manzana", "Banana"];
console.log(frutas);

frutas.push("Naranja");
console.log(frutas);

frutas.pop();
console.log(frutas); 

let numeros = [1, 2, 3];

// Multiplicar por 2
let dobles = numeros.map(num => num * 2);
console.log(dobles);

// Filtrar mayores a 1
let mayores = numeros.filter(num => num > 1);
console.log(mayores);

// forEach
frutas.forEach(fruta => {
  console.log(fruta);
});

// find
let encontrada = frutas.find(fruta => fruta === "Banana");
console.log(encontrada);

// findIndex
let indice = frutas.findIndex(fruta => fruta === "Manzana");
console.log(indice);

//Ejercicios 8//

let libro = {
  titulo: "Cien años de soledad",
  autor: "Gabriel García Márquez",

  mostrarInfo: function() {
    console.log("Título: " + this.titulo);
    console.log("Autor: " + this.autor);
  }
};

libro.mostrarInfo();

