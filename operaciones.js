const fs = require('fs');

function registrar(nombre, edad, tipo, color, enfermedad) {
  const citas = JSON.parse(fs.readFileSync('citas.json', 'utf8'));

  const nuevaCita = { nombre, edad, tipo, color, enfermedad };
  citas.push(nuevaCita);

  fs.writeFileSync('citas.json', JSON.stringify(citas, null, 2));
  console.log(`✅ Cita registrada correctamente para ${nombre}.`);
}

function leer() {
  const citas = JSON.parse(fs.readFileSync('citas.json', 'utf8'));

  if (citas.length === 0) {
    console.log('📋 No hay citas registradas.');
  } else {
    console.log('📋 Listado de citas registradas:');
    citas.forEach((cita, i) => {
      console.log(`${i + 1}. ${cita.nombre} (${cita.edad}, ${cita.tipo}, ${cita.color}) - ${cita.enfermedad}`);
    });
  }
}

module.exports = { registrar, leer };
