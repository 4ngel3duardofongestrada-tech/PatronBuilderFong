## Patrón Builder - Generador de Módulos CRUD

### Problema a resolver

El problema es que, en el desarrollo de software, es común crear módulos CRUD para diferentes entidades de un sistema, por ejemplo usuarios, productos, alumnos, empresas, eventos o documentos.

Cada módulo CRUD normalmente necesita una configuración similar: nombre del módulo, nombre de la entidad, nombre de la tabla, campos, operaciones disponibles, uso de API, autenticación y generación de archivos base.

Realizar esta configuración manualmente para cada entidad puede ser repetitivo y propenso a errores. Por esta razón, este proyecto implementa el patrón Builder para construir paso a paso la configuración de un módulo CRUD reutilizable.

El objetivo es contar con una estructura que pueda servir como base para futuros generadores de código dentro del área de Ingeniería de Software y Sistemas Computacionales.

### Estructura de clases

ModuloCrud: Representa el módulo CRUD que se desea construir. Contiene información como el nombre del módulo, la entidad, la tabla, los campos, las operaciones, el uso de API, autenticación y generación de archivos.

ModuloCrudBuilder: Se encarga de construir un objeto ModuloCrud paso a paso mediante métodos encadenados. Permite asignar valores como el nombre del módulo, entidad, tabla, campos, operaciones y configuraciones adicionales.

main: Contiene los ejemplos de uso del Builder. En este método se crean diferentes módulos CRUD, como un módulo de usuarios y un módulo de productos, demostrando que el Builder puede reutilizarse para distintas entidades.

### Ejemplo de uso

Este proyecto utiliza el patrón Builder para generar la configuración base de módulos CRUD.

Ejemplo:

```ts
const usuarioCrud: ModuloCrud = new ModuloCrudBuilder()
    .setNombreModulo("Módulo de Administración de Usuarios")
    .setNombreEntidad("Usuario")
    .setNombreTabla("usuarios")
    .setCampos(["id: number", "nombre: string", "correo: string", "contraseña: string", "rol: string"])
    .setOperaciones(["CREAR", "CONSULTAR", "ACTUALIZAR", "ELIMINAR"])
    .setUsaApi(true)
    .setUsaAutenticacion(true)
    .setGeneraArchivos(true)
    .construir();

usuarioCrud.mostrarInformacion();
console.log(usuarioCrud.generarCodigo());
```

Con este ejemplo se construye un módulo CRUD para la entidad Usuario, indicando sus campos, operaciones, uso de API, autenticación y generación de archivos.

También se puede utilizar el mismo Builder para crear otros módulos, por ejemplo Producto, Alumno, Empresa, Evento o cualquier otra entidad de un sistema.

### Conclusión

El patrón Builder permite construir objetos de forma ordenada, clara y paso a paso.

En este proyecto se aplicó para crear un generador de configuración de módulos CRUD, una herramienta útil dentro del área de Ingeniería de Software y Sistemas Computacionales, ya que permite reutilizar la misma estructura para diferentes entidades y reducir trabajo repetitivo en el desarrollo de aplicaciones.

### Nombre del estudiante
Ángel Eduardo Fong Estrada
