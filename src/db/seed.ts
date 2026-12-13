import { config } from "dotenv";

config({ path: ".env.local" });

const ZONA = "America/Argentina/Tucuman";

const fechaArgentina = (fecha: Date): string =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: ZONA,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(fecha);

const fechaHaceMeses = (meses: number): string => {
  const ahora = new Date();
  const fecha = new Date(
    Date.UTC(
      ahora.getUTCFullYear(),
      ahora.getUTCMonth() - meses,
      Math.min(ahora.getUTCDate(), 28),
    ),
  );
  return fechaArgentina(fecha);
};

const ejecutar = async () => {
  const { db } = await import("./index");
  const {
    alumnos,
    clases,
    config: configuracion,
    entrenadores,
    horarios,
    inscripciones,
    pagos,
  } = await import("./schema");

  const limpiar = async () => {
    await db.delete(pagos);
    await db.delete(inscripciones);
    await db.delete(horarios);
    await db.delete(alumnos);
    await db.delete(clases);
    await db.delete(entrenadores);
    await db.delete(configuracion);
  };

  const cargarConfiguracion = async () => {
    await db.insert(configuracion).values({
      id: 1,
      cuotaMensual: 25000,
      montoInscripcion: 15000,
      aliasTransferencia: "kingboxing.mp",
      titular: "King Boxing",
    });
  };

  const cargarClases = async () => {
    const filas = await db
      .insert(clases)
      .values([
        {
          nombre: "Kickboxing Inicial",
          descripcion:
            "Técnica de base, postura, guardia y combinaciones simples para empezar.",
          nivel: "Principiante",
          orden: 1,
        },
        {
          nombre: "Kickboxing Avanzado",
          descripcion:
            "Combinaciones, trabajo de sparring y preparación para competir.",
          nivel: "Intermedio",
          orden: 2,
        },
        {
          nombre: "Boxing Fitness",
          descripcion:
            "Entrenamiento con guantes y bolsa para mejorar estado físico y coordinación.",
          nivel: "Todos los niveles",
          orden: 3,
        },
        {
          nombre: "Defensa Personal",
          descripcion:
            "Recursos prácticos de defensa, distancia y control para el día a día.",
          nivel: "Todos los niveles",
          orden: 4,
        },
      ])
      .returning({ id: clases.id, nombre: clases.nombre });

    const idPorNombre = new Map(filas.map((fila) => [fila.nombre, fila.id]));

    await db.insert(horarios).values([
      {
        claseId: idPorNombre.get("Kickboxing Inicial")!,
        dia: 1,
        horaInicio: "19:00",
        horaFin: "20:00",
      },
      {
        claseId: idPorNombre.get("Kickboxing Inicial")!,
        dia: 3,
        horaInicio: "19:00",
        horaFin: "20:00",
      },
      {
        claseId: idPorNombre.get("Kickboxing Inicial")!,
        dia: 5,
        horaInicio: "19:00",
        horaFin: "20:00",
      },
      {
        claseId: idPorNombre.get("Kickboxing Avanzado")!,
        dia: 2,
        horaInicio: "20:00",
        horaFin: "21:30",
      },
      {
        claseId: idPorNombre.get("Kickboxing Avanzado")!,
        dia: 4,
        horaInicio: "20:00",
        horaFin: "21:30",
      },
      {
        claseId: idPorNombre.get("Boxing Fitness")!,
        dia: 1,
        horaInicio: "18:00",
        horaFin: "19:00",
      },
      {
        claseId: idPorNombre.get("Boxing Fitness")!,
        dia: 3,
        horaInicio: "18:00",
        horaFin: "19:00",
      },
      {
        claseId: idPorNombre.get("Boxing Fitness")!,
        dia: 6,
        horaInicio: "10:00",
        horaFin: "11:00",
      },
      {
        claseId: idPorNombre.get("Defensa Personal")!,
        dia: 6,
        horaInicio: "11:00",
        horaFin: "12:30",
      },
    ]);

    return idPorNombre;
  };

  const cargarEntrenadores = async () => {
    await db.insert(entrenadores).values([
      { nombre: "Marcos Pérez", especialidad: "Kickboxing", orden: 1 },
      { nombre: "Lucía Gómez", especialidad: "Boxing Fitness", orden: 2 },
      { nombre: "Diego Fernández", especialidad: "Defensa Personal", orden: 3 },
    ]);
  };

  const cargarAlumnos = async (idPorNombre: Map<string, string>) => {
    const filas = await db
      .insert(alumnos)
      .values([
        {
          nombre: "Juan",
          apellido: "Rodríguez",
          email: "juan.rodriguez@example.com",
          telefono: "3815551234",
          estado: "activo",
          aceptadoEn: new Date(),
        },
        {
          nombre: "María",
          apellido: "López",
          email: "maria.lopez@example.com",
          telefono: "3815552345",
          estado: "activo",
          aceptadoEn: new Date(),
        },
        {
          nombre: "Pedro",
          apellido: "Martínez",
          email: "pedro.martinez@example.com",
          telefono: "3815553456",
          estado: "pendiente",
        },
        {
          nombre: "Ana",
          apellido: "Sosa",
          email: "ana.sosa@example.com",
          telefono: "3815554567",
          estado: "baja",
          aceptadoEn: new Date(),
          bajaEn: new Date(),
        },
        {
          nombre: "Luis",
          apellido: "Torres",
          email: "luis.torres@example.com",
          telefono: "3815555678",
          estado: "rechazado",
          motivoRechazo: "Comprobante ilegible",
        },
      ])
      .returning({ id: alumnos.id, nombre: alumnos.nombre });

    const idPorAlumno = new Map(filas.map((fila) => [fila.nombre, fila.id]));

    await db.insert(inscripciones).values([
      {
        alumnoId: idPorAlumno.get("Juan")!,
        claseId: idPorNombre.get("Kickboxing Inicial")!,
      },
      {
        alumnoId: idPorAlumno.get("Juan")!,
        claseId: idPorNombre.get("Boxing Fitness")!,
      },
      {
        alumnoId: idPorAlumno.get("María")!,
        claseId: idPorNombre.get("Kickboxing Avanzado")!,
      },
      {
        alumnoId: idPorAlumno.get("Pedro")!,
        claseId: idPorNombre.get("Kickboxing Inicial")!,
      },
      {
        alumnoId: idPorAlumno.get("Ana")!,
        claseId: idPorNombre.get("Defensa Personal")!,
      },
    ]);

    await db.insert(pagos).values([
      {
        alumnoId: idPorAlumno.get("Juan")!,
        tipo: "inscripcion",
        metodo: "efectivo",
        monto: 15000,
        fechaPago: fechaHaceMeses(3),
        estado: "confirmado",
      },
      {
        alumnoId: idPorAlumno.get("Juan")!,
        tipo: "cuota",
        metodo: "efectivo",
        monto: 25000,
        fechaPago: fechaHaceMeses(0),
        estado: "confirmado",
      },
      {
        alumnoId: idPorAlumno.get("María")!,
        tipo: "inscripcion",
        metodo: "transferencia",
        monto: 15000,
        fechaPago: fechaHaceMeses(3),
        comprobanteClave: "comprobantes/demo-maria.pdf",
        estado: "confirmado",
      },
      {
        alumnoId: idPorAlumno.get("María")!,
        tipo: "cuota",
        metodo: "transferencia",
        monto: 25000,
        fechaPago: fechaHaceMeses(2),
        comprobanteClave: "comprobantes/demo-maria.pdf",
        estado: "confirmado",
      },
      {
        alumnoId: idPorAlumno.get("Pedro")!,
        tipo: "inscripcion",
        metodo: "transferencia",
        monto: 15000,
        fechaPago: fechaHaceMeses(0),
        comprobanteClave: "comprobantes/demo-pedro.pdf",
        estado: "pendiente",
      },
      {
        alumnoId: idPorAlumno.get("Ana")!,
        tipo: "cuota",
        metodo: "efectivo",
        monto: 25000,
        fechaPago: fechaHaceMeses(1),
        estado: "confirmado",
      },
    ]);
  };

  await limpiar();
  await cargarConfiguracion();
  const idPorNombre = await cargarClases();
  await cargarEntrenadores();
  await cargarAlumnos(idPorNombre);
  console.log("Datos de prueba cargados");
};

ejecutar().catch((error) => {
  console.error(error);
  process.exit(1);
});
