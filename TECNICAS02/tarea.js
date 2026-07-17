//primer ejercicio

function Producto(codigo, nombre, categoria, precio, cantidad) {
    this.codigo = codigo;
    this.nombre = nombre;
    this.categoria = categoria;
    this.precio = precio;
    this.cantidad = cantidad;
}

const inventario = [];

function registrarProducto(codigo, nombre, categoria, precio, cantidad) {
    const nuevoProducto = new Producto(codigo, nombre, categoria, precio, cantidad);
    inventario.push(nuevoProducto);
    console.log(`Producto "${nombre}" registrado con éxito.`);
}

registrarProducto("P201", "Smartphone X", "Celulares", 900, 6);
registrarProducto("P202", "Cargador Rápido", "Accesorios", 35, 20);
registrarProducto("P203", "Mouse Gamer", "Periféricos", 70, 3);
registrarProducto("P204", "Laptop Gamer", "Computación", 1500, 4);

const calcularValorTotal = () => {
    let total = 0;
    for (let i = 0; i < inventario.length; i++) {
        total += inventario[i].precio * inventario[i].cantidad;
    }
    return total;
};

const obtenerStockBajo = () => inventario.filter(prod => prod.cantidad < 5);
console.log("\n--- VALOR TOTAL DEL INVENTARIO ---");
console.log(`$${calcularValorTotal()}`);
console.log("\n--- PRODUCTOS CON BAJO STOCK (< 5) ---");
console.log(obtenerStockBajo());


//Segundo ejercicio

const estudiantes = [
    { nombre: "Isabella", notas: [10,9,8], asistencia: 94 },
    { nombre: "Samuel", notas: [7,8,6], asistencia: 82 },
    { nombre: "Nicolas", notas: [9,10,9], asistencia: 96 },
    { nombre: "Sofia", notas: [5,7,8], asistencia: 75 },
    { nombre: "Emilia", notas: [8,8,9], asistencia: 89 },
    { nombre: "Gabriel", notas: [6,7,9], asistencia: 91 },    
]

const calcularPromedioNotas = (notas) => {
    let suma = 0
    for (let i = 0; i< 1; i++){
        let x = 0
        while (x < notas.length){
            suma += notas[x]
            x++
        }
    }
    return Math.round (suma / notas.length)
}

const estudiantesConPromedio = estudiantes.map (est => {
    const prom = calcularPromedioNotas(est.notas)
    let rendimiento = ""

    if(prom >= 9){
        rendimiento = "Excelente"
    }else {
         if (prom >= 7){
        rendimiento = "Bueno"
        }else{
            rendimiento = "Insuficiente"
        }
    }
    return {
        nombre : est.nombre,
        promedio : prom,
        asistencia : est.asistencia,
        rendimiento : rendimiento,
        aprobado: prom >= 7 && est.asistencia >= 80
    }
})

const aprobados = estudiantesConPromedio.filter(est => est.aprobado)
console.log("--- TODOS LOS ESTUDIANTES PROCESADOS ---");
console.log(estudiantesConPromedio);

console.log("\n--- SÓLO ESTUDIANTES APROBADOS ---");
console.log(aprobados);


//Tercer Ejercicio

function vehiculo (placa,marca,año,kilometraje) {
    this.placa = placa
    this.marca = marca
    this.año = año
    this.kilometraje = kilometraje
}

const flota = [
    new vehiculo("QWE-4587", "Honda", 2017, 130000),
    new vehiculo("RTY-9632", "Volkswagen", 2023, 18000),
    new vehiculo("UIO-7410", "Renault", 2009, 260000),
    new vehiculo("PAS-8520", "Suzuki", 2020, 47000)
]

let vehiculoMasRecorrido = flota[0]
for(let i = 1; i < flota.length; i++){
    if(flota[i].kilometraje > vehiculoMasRecorrido.kilometraje){
        vehiculoMasRecorrido = flota[i]
    }
}

console.log("--- CLASIFICACION DE VEHICULOS ---")
const añoActual = new Date().getFullYear()

flota.forEach(v => {
    const antiguedad = añoActual - v.año
    let clasificacion = ""
    if(antiguedad <= 3){
        clasificacion = "Nuevo / Semi Nuevo"
    }else if(antiguedad <= 10){
        clasificacion = "Uso Moderado"
    }else{
        clasificacion = "Clasico / Antiguo"
    }
    console.log(`Vehículo [${v.placa}]: ${v.marca} (${v.año}) -> Clasificación: ${clasificacion}`)
})
console.log("\n--- VEHÍCULO CON MAYOR KILOMETRAJE ---");
console.log(vehiculoMasRecorrido);

//Cuarto Ejercicio

const biblioteca = [
    { titulo: "Don Quijote de la Mancha", autor: "Miguel de Cervantes", año: 1605, disponible: true },
    { titulo: "La metamorfosis", autor: "Franz Kafka", año: 1915, disponible: false },
    { titulo: "El túnel", autor: "Ernesto Sabato", año: 1948, disponible: true },
    { titulo: "El coronel no tiene quien le escriba", autor: "Gabriel García Márquez", año: 1961, disponible: true },
    { titulo: "El extranjero", autor: "Albert Camus", año: 1942, disponible: false }
];

const buscarPorAutor = (autorBuscado) => {
    return biblioteca.filter(libro => libro.autor.toLowerCase().includes(autorBuscado.toLowerCase()))
}

const obtenerDisponibles = () => biblioteca.filter(libro => libro.disponible)

const clasificarLibrosPorAntiguedad =() => {
    const añoActual = new Date().getFullYear()
    return biblioteca.map(libro => {
        const edad = añoActual - libro.año
        let categoria = edad > 50 ? "Antiguo / Histórico" : "Contemporáneo / Moderno"
        return { ...libro, antiguedad: `${edad} años`, categoria };
    })
}
console.log("--- LIBROS DISPONIBLES ---");
console.log(obtenerDisponibles());

console.log("\n--- BUSQUEDA POR AUTOR (García Márquez) ---");
console.log(buscarPorAutor("Gabriel García Márquez"));

console.log("\n--- LIBROS CLASIFICADOS ---");
console.log(clasificarLibrosPorAntiguedad());


//Quinto Ejercicio

const empleados = [
    { nombre: "Carlos", departamento: "Tecnología", salario: 3000, experiencia: 7 },
    { nombre: "Andrea", departamento: "Diseño", salario: 2200, experience: 4 },
    { nombre: "Miguel", departamento: "Sistemas", salario: 3800, experiencia: 11 },
    { nombre: "Paola", departamento: "Recursos Humanos", salario: 1600, experiencia: 2 }
];

const calcularSalarioPromedio = () => {
    const totalSalarios = empleados.reduce((acc, emp) => acc + emp.salario, 0);
    return totalSalarios / empleados.length;
};

const obtenerSalarioMasAlto = () => {
    return empleados.reduce((max, emp) => emp.salario > max.salario ? emp : max, empleados[0])
}

const clasificarPorExperiencia = () => {
    return empleados.map (emp => {
        let rango = ""
        if( emp.experiencia <= 2) rango = "Junior"
        else if (emp.experiencia <= 5) rango = "Semi-señor"
        else rango = "Senior"

        return {nombre : emp.nombre, expreciencia: `${emp.experiencia} años`, rango} 
    })
}

console.log(`Salario Promedio de la Empresa: $${calcularSalarioPromedio()}`);
console.log("\nEmpleado con salario más alto:", obtenerSalarioMasAlto());
console.log("\nClasificación del Personal:\n", clasificarPorExperiencia());


//Sexto Ejercicio

function CuentaBancaria(titular, saldoInicial, tipoCuenta) {
    this.titular = titular;
    this.saldo = saldoInicial;
    this.tipoCuenta = tipoCuenta;

    this.depositar = function(monto) {
        if (monto > 0) {
            this.saldo += monto;
            console.log(`✓ Depósito exitoso de $${monto}. Nuevo saldo: $${this.saldo}`);
        } else {
            console.log("✗ El monto a depositar debe ser mayor a cero.");
        }
    };

    this.retirar = function(monto) {
        if (monto > this.saldo) {
            console.log(`✗ Fondos insuficientes. Intenta retirar un monto menor a $${this.saldo}`);
        } else if (monto <= 0) {
            console.log("✗ El monto a retirar debe ser válido.");
        } else {
            this.saldo -= monto;
            console.log(`✓ Retiro exitoso de $${monto}. Nuevo saldo: $${this.saldo}`);
        }
    };

    this.consultarSaldo = function() {
        console.log(`--- Información de Cuenta ---`);
        console.log(`Titular: ${this.titular}`);
        console.log(`Tipo: ${this.tipoCuenta}`);
        console.log(`Saldo disponible: $${this.saldo}`);
        console.log(`-----------------------------`)
    }
}

const miCuenta = new CuentaBancaria("Luis Fernández", 1200, "Ahorros");
miCuenta.consultarSaldo()
miCuenta.depositar(500)
miCuenta.retirar(300)
miCuenta.retirar(2000)
//Septimo Ejercicio

const registroMeteorologico = [
    { ciudad: "Cuenca", temp: 16 },
    { ciudad: "Machala", temp: 33 },
    { ciudad: "Ibarra", temp: 20 },
    { ciudad: "Manta", temp: 28 },
    { ciudad: "Tulcán", temp: 10 }
]

const temperaturas = registroMeteorologico.map (c => c.temp)
const temMaxima = Math.max(...temperaturas);
const tempMinima = Math.min(...temperaturas);
const promedioTemp = temperaturas.reduce((a, b) => a + b, 0) / temperaturas.length; 

console.log(`--- RECOMENDACIONES POR CIUDAD ---`);
registroMeteorologico.forEach(registro => {
    let climaClasificado = "";
    if (registro.temp < 12) {
        climaClasificado = "FRÍO";
    } else if (registro.temp >= 12 && registro.temp <= 22) {
        climaClasificado = "TEMPLADO";
    } else {
        climaClasificado = "CÁLIDO";
    }
    switch (climaClasificado) {
        case "FRÍO":
            console.log(`• ${registro.ciudad} (${registro.temp}°C - ${climaClasificado}): Use ropa abrigada y lleve bebidas calientes.`);
            break;
        case "TEMPLADO":
            console.log(`• ${registro.ciudad} (${registro.temp}°C - ${climaClasificado}): Clima ideal. Una chaqueta ligera será suficiente.`);
            break;
        case "CÁLIDO":
            console.log(`• ${registro.ciudad} (${registro.temp}°C - ${climaClasificado}): Use protector solar e hidrátese constantemente.`);
            break;
        default:
            console.log("Datos climáticos inválidos.");
    }
});


//Optavo Ejercicio

const habitaciones = [
    { numero: 115, tipo: "Individual", precio: 55, disponible: true },
    { numero: 220, tipo: "Doble", precio: 90, disponible: false },
    { numero: 305, tipo: "Suite Ejecutiva", precio: 180, disponible: true },
    { numero: 410, tipo: "Doble", precio: 95, disponible: true },
    { numero: 502, tipo: "Presidencial", precio: 350, disponible: false }
];

function mostrarDisponibles() {
    const disponibles = habitaciones.filter(hab => hab.disponible);

    console.log(`--- HABITACIONES DISPONIBLES EN EL HOTEL (${disponibles.length}) ---`);
    
    if (disponibles.length === 0) {
        console.log("Lo sentimos, no hay habitaciones libres en este momento.");
    } else {
        disponibles.forEach(hab => {
            console.log(`Habitación N°: ${hab.numero} | Tipo: ${hab.tipo} | Precio por noche: $${hab.precio}`);
        });
    }
}

mostrarDisponibles();