const prompt = require('prompt-sync')();
const menu = [
  { nombre: 'Milanesa', precio: 18000, categoria: 'fuerte', disponible: true },
  { nombre: 'Gaseosa', precio: 4000, categoria: 'bebida', disponible: true },
  { nombre: 'Ensalada', precio: 12000, categoria: 'fuerte', disponible: false },
  { nombre: 'Flan', precio: 7000, categoria: 'postre', disponible: true },
  { nombre: 'Agua', precio: 3000, categoria: 'bebida', disponible: false }
];
function mostrarMenu(lista) {
  lista.forEach((plato, indice) => console.log(`${indice + 1}. ${plato.nombre} - ${plato.precio}`));
}
function soloDisponibles(lista) {
  return lista.filter(plato => plato.disponible);
}
function calcularCuenta(pedido) {
  const subtotal = pedido.reduce((total, plato) => total + plato.precio, 0);
  return subtotal * 1.19;
}
function platosPorCategoria(lista, categoria) {
  return lista.filter(plato => plato.categoria === categoria);
}
const disponibles = soloDisponibles(menu);
const pedido = [];
pedido.push(menu[0]);
pedido.push(menu[1]);
pedido.push(menu[3]);
const ultimo = pedido.pop();
console.log(`Se quitó: ${ultimo.nombre}`);
console.log('Pedido completo:');
pedido.forEach(plato => console.log(`${plato.nombre} - ${plato.precio}`));
const totalInicial = calcularCuenta(pedido);
console.log(`Total con IVA: ${totalInicial.toFixed(2)}`);
console.log('Menú completo:');
mostrarMenu(menu);
const entrada = Number(prompt('Escribe el número del plato: '));
if (Number.isInteger(entrada) && entrada >= 1 && entrada <= menu.length) {
  const platoElegido = menu[entrada - 1];
  pedido.push(platoElegido);
  const totalFinal = calcularCuenta(pedido);
  console.log('Pedido final:');
  pedido.forEach(plato => console.log(`${plato.nombre} - ${plato.precio}`));
  console.log(`Total con IVA: ${totalFinal.toFixed(2)}`);
} else {
  console.log('Número inválido');
}
console.log('Disponibles:');
disponibles.forEach(plato => console.log(`${plato.nombre} - ${plato.precio}`));
const platosFuerte = platosPorCategoria(menu, 'fuerte');
console.log('Platos de la categoría fuerte:');
platosFuerte.forEach(plato => console.log(`${plato.nombre} - ${plato.precio}`));
