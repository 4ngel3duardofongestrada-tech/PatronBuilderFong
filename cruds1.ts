class ModuloCrud {
    public nombreModulo: string = "Módulo - no definido";
    public nombreEntidad: string = "Entidad - no definida";
    public nombreTabla: string = "Tabla - no definida";
    public campos: string[] = [];
    public operaciones: string[] = [];
    public usaApi: boolean = false;
    public usaAutenticacion: boolean = false;
    public generaArchivos: boolean = false;

    mostrarInformacion(): void {
        console.log(`Configuración del Módulo CRUD:
Nombre del módulo: ${this.nombreModulo}
Nombre de la entidad: ${this.nombreEntidad}
Nombre de la tabla: ${this.nombreTabla}
Campos: ${this.campos.length > 0 ? this.campos.join(", ") : "No definidos"}
Operaciones: ${this.operaciones.length > 0 ? this.operaciones.join(", ") : "No definidas"}
Usa API: ${this.usaApi ? "SÍ" : "NO"}
Usa autenticación: ${this.usaAutenticacion ? "SÍ" : "NO"}
Genera archivos: ${this.generaArchivos ? "SÍ" : "NO"}
`);
    }

    generarCodigo(): string {
        const textoCampos = this.campos.join(", ");
        const textoOperaciones = this.operaciones.join(", ");

        return `
MÓDULO CRUD GENERADO:

Entidad: ${this.nombreEntidad}
Tabla: ${this.nombreTabla}

Campos:
${textoCampos}

Operaciones:
${textoOperaciones}

Archivos generados:
${this.generaArchivos ?
`- ${this.nombreEntidad}.modelo.ts
- ${this.nombreEntidad}.controlador.ts
- ${this.nombreEntidad}.servicio.ts
- ${this.nombreEntidad}.rutas.ts`
: "La generación de archivos está desactivada"}

API habilitada: ${this.usaApi ? "SÍ" : "NO"}
Autenticación requerida: ${this.usaAutenticacion ? "SÍ" : "NO"}
`;
    }
}

class ModuloCrudBuilder {
    private modulo: ModuloCrud;

    constructor() {
        this.modulo = new ModuloCrud();
    }

    setNombreModulo(nombreModulo: string): ModuloCrudBuilder {
        this.modulo.nombreModulo = nombreModulo;
        return this;
    }

    setNombreEntidad(nombreEntidad: string): ModuloCrudBuilder {
        this.modulo.nombreEntidad = nombreEntidad;
        return this;
    }

    setNombreTabla(nombreTabla: string): ModuloCrudBuilder {
        this.modulo.nombreTabla = nombreTabla;
        return this;
    }

    setCampos(campos: string[]): ModuloCrudBuilder {
        this.modulo.campos = campos;
        return this;
    }

    setOperaciones(operaciones: string[]): ModuloCrudBuilder {
        this.modulo.operaciones = operaciones;
        return this;
    }

    setUsaApi(usaApi: boolean): ModuloCrudBuilder {
        this.modulo.usaApi = usaApi;
        return this;
    }

    setUsaAutenticacion(usaAutenticacion: boolean): ModuloCrudBuilder {
        this.modulo.usaAutenticacion = usaAutenticacion;
        return this;
    }

    setGeneraArchivos(generaArchivos: boolean): ModuloCrudBuilder {
        this.modulo.generaArchivos = generaArchivos;
        return this;
    }

    construir(): ModuloCrud {
        return this.modulo;
    }
}

function main() {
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

    const productoCrud: ModuloCrud = new ModuloCrudBuilder()
        .setNombreModulo("Módulo de Catálogo de Productos")
        .setNombreEntidad("Producto")
        .setNombreTabla("productos")
        .setCampos(["id: number", "nombre: string", "precio: number", "existencia: number"])
        .setOperaciones(["CREAR", "CONSULTAR", "ACTUALIZAR", "ELIMINAR"])
        .setUsaApi(true)
        .setGeneraArchivos(true)
        .construir();

    productoCrud.mostrarInformacion();
    console.log(productoCrud.generarCodigo());
}

main();