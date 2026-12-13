# Roles y acceso

## Rol único
Hay un solo rol: el **dueño**. No hay registro público ni otros usuarios.

## Login
- Email y contraseña.
- La cuenta del dueño la crea un script o seed, con la contraseña inicial tomada de variables de entorno. No hay página de registro.
- Librería de auth: **a decidir antes de la tarea B2.** Better Auth es la opción que ya se usó en otros proyectos.
- Cookies de sesión httpOnly. Limitar intentos de login si la librería lo permite.

## Protección
- Rutas públicas: la home y la inscripción.
- Rutas protegidas: todo lo que cuelga de `/admin`, salvo `/admin/login`.
- El middleware redirige a `/admin/login` si no hay sesión.
- El middleware no alcanza: cada server action del admin llama a un helper (`exigirDueno`) que verifica la sesión antes de hacer nada.

## Archivos
- Fotos de clases y entrenadores: públicas, servidas desde el dominio de imágenes.
- Comprobantes de transferencia: bucket privado. El dueño los ve con una URL firmada de corta duración que genera el servidor.
- Las subidas usan URLs firmadas; el servidor valida tipo y tamaño antes de firmar.

## Datos de los alumnos
- Nombre, email y teléfono no se exponen en ninguna ruta pública.
- La inscripción pública solo crea registros `pendiente`; no puede leer ni modificar otros.
