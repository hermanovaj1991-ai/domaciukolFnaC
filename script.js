// Vzorec na prepocet C=(F-32)x5/9

let Fahrenheit = prompt("Zadej teplotu ve stupnich Fahrenheita:");
let Celsius = (Fahrenheit-32)*5/9
document.body.innerHTML = Fahrenheit + " °F = " + Celsius + " °C";
