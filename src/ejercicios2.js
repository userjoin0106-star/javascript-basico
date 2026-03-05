// ==========================================
// EJERCICIOS JAVASCRIPT - SERIE 2
// Nivel: Básico - Condicionales y Operadores
// ==========================================
// Instrucciones:
// - No cambies los nombres de las funciones
// - Reemplaza los comentarios con tu código
// - Ejecuta `npm test` para verificar tus soluciones
// ==========================================

// ██████  COMPARACIÓN Y CONDICIONALES ████████████████████████

// Test 1:
function esMayorDeEdad(edad) {
return edad >= 18;
}

// Test 2:
function clasificarTriangulo(lado1, lado2, lado3) {
	// Verificar propiedad triangular
	if (lado1 + lado2 <= lado3 || lado1 + lado3 <= lado2 || lado2 + lado3 <= lado1) {
		return "No es triángulo";
	}
	
	if (lado1 === lado2 && lado2 === lado3) {
		return "Equilátero";
	} else if (lado1 === lado2 || lado2 === lado3 || lado1 === lado3) {
		return "Isósceles";
	} else {
		return "Escaleno";
	}
}

// Test 3:
function calcularDescuento(precio, esMiembro, esFinDeSemana) {

	if (esMiembro && esFinDeSemana) {
		return precio * 0.7;
	} 
	else if (esMiembro || esFinDeSemana) {
		return precio * 0.85;
	}
	return precio;
}

// Test 4:
function obtenerDiaSemana(numero) {
	switch (numero) {
		case 1:
			return "Lunes";
		case 2:
			return "Martes";
		case 3:
			return "Miércoles";
		case 4:
			return "Jueves";
		case 5:
			return "Viernes";
		case 6:
			return "Sábado";
		case 7:
			return "Domingo";
		default:
			return "Día inválido";
	}
}

// Test 5:
function esAnioBisiesto(anio) {
	if (anio % 400 === 0) {
		return true;
	}
	if (anio % 100 === 0) {
		return false;
	}
	if (anio % 4 === 0) {
		return true;
	}
	return false;
}

// ██████  OPERADORES LÓGICOS Y MATEMÁTICOS ████████████████████████

// Test 6:
function validarContraseña(password) {
	const tieneAlMenos8 = password.length >= 8;
	const tieneMayuscula = /[A-Z]/.test(password);
	const tieneNumero = /[0-9]/.test(password);
	return tieneAlMenos8 && tieneMayuscula && tieneNumero;
}

// Test 7:
function calcularIMC(peso, altura) {
	const imc = peso / (altura * altura);
	if (imc < 18.5) {
		return "Bajo peso";
	} else if (imc < 25) {
		return "Peso normal";
	} else if (imc < 30) {
		return "Sobrepeso";
	} else {
		return "Obesidad";
	}
}

// Test 8:
function esMultiplo(num1, num2) {
	return num1 % num2 === 0 || num2 % num1 === 0;
}

// Test 9:
function obtenerEstacion(mes) {
	switch (mes) {
		case 12:
		case 1:
		case 2:
			return "Invierno";
		case 3:
		case 4:
		case 5:
			return "Primavera";
		case 6:
		case 7:
		case 8:
			return "Verano";
		case 9:
		case 10:
		case 11:
			return "Otoño";
		default:
			return "Mes inválido";
	}
}

// Test 10:
function calcularPropina(total, porcentaje) {
	const propina = total * (porcentaje / 100);
	return parseFloat(propina.toFixed(2));
}

// ██████  STRINGS Y VALIDACIONES ████████████████████████

// Test 11:
function esPalabraPalindroma(palabra) {
	const palabraLimpia = palabra.toLowerCase();
	const palabraInvertida = palabraLimpia.split('').reverse().join('');
	return palabraLimpia === palabraInvertida;
}

// Test 12:
function contarVocales(texto) {
	const vocales = texto.toLowerCase().match(/[aeiou]/g);
	return vocales ? vocales.length : 0;
}

// Test 13:
function formatearNombre(nombre, apellido, mayusculas) {
	const nombreCompleto = nombre + " " + apellido;
	if (mayusculas) {
		return nombreCompleto.toUpperCase();
	} else {
		return nombreCompleto.charAt(0).toUpperCase() + nombreCompleto.slice(1).toLowerCase();
	}
}

// ██████  BUCLES BÁSICOS ████████████████████████

// Test 14:
function sumarHasta(limite) {
	let suma = 0;
	for (let i = 1; i <= limite; i++) {
		suma += i;
	}
	return suma;
}

// Test 15:
function obtenerParesHasta(limite) {
	const pares = [];
	for (let i = 0; i <= limite; i += 2) {
		pares.push(i);
	}
	return pares;
}

// Test 16:
function factorial(n) {
	let resultado = 1;
	for (let i = n; i > 1; i--) {
		resultado *= i;
	}
	return resultado;
}

// Test 17:
function buscarNumero(array, objetivo) {
	for (let i = 0; i < array.length; i++) {
		if (array[i] === objetivo) {
			return true;
		}
	}
	return false;
}

// Test 18:
function obtenerPrimerosN(array, n) {
	const resultado = [];
	for (let i = 0; i < n && i < array.length; i++) {
		resultado.push(array[i]);
	}
	return resultado;
}

// ██████  NO MODIFICAR DESDE AQUÍ ███████████

module.exports = {
	esMayorDeEdad,
	clasificarTriangulo,
	calcularDescuento,
	obtenerDiaSemana,
	esAnioBisiesto,
	validarContraseña,
	calcularIMC,
	esMultiplo,
	obtenerEstacion,
	calcularPropina,
	esPalabraPalindroma,
	contarVocales,
	formatearNombre,
	sumarHasta,
	obtenerParesHasta,
	factorial,
	buscarNumero,
	obtenerPrimerosN,
};
