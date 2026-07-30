let segundos = 3670;
let horas = (segundos / 3600) | 0;
let minutos = ((segundos % 3600) / 60) | 0;
let segundosRestantes = segundos % 60;

console.log('Horas:', horas);
console.log('Minutos:', minutos);
console.log('Segundos:', segundosRestantes);
