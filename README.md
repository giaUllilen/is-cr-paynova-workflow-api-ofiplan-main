# paynova-api-ofiplan

## Descripción y propósito

Microservicio del proyecto Paynova para la conexión con la base de datos de OFIPLAN. Este microservicio proporciona endpoints para buscar empleados utilizando stored procedures de la base de datos OFIPLAN, permitiendo la integración entre sistemas y la consulta de información de empleados de forma segura y eficiente.

## Repositorio

`https://github.com/your-org/paynova-api-ofiplan`

## Requisitos

Para preparar el ambiente de desarrollo, necesitas:

- **Node.js**: Versión 20 o superior
- **npm**: Versión 9 o superior (incluido con Node.js)
- **TypeScript**: Instalado globalmente o como dependencia del proyecto
- **Base de datos SQL Server**: Acceso a una instancia de SQL Server con la base de datos OFIPLAN
- **Variables de entorno**: Archivo `.env` configurado con las credenciales de la base de datos

## Estructura del proyecto

```
paynova-api-ofiplan/
├── src/                                # Código fuente del proyecto
│   ├── controllers/                    # Controladores HTTP que manejan las peticiones
│   │   └── ofiplan.controller.ts       # Controlador principal para consultas OFIPLAN
│   ├── entities/                       # Entidades de dominio que representan el modelo de negocio
│   │   └── empleado.entity.ts          # Entidad que representa un empleado
│   ├── mappers/                        # Mappers para transformar datos entre capas
│   │   └── empleado.mapper.ts          # Mapper para convertir modelos de BD a entidades
│   ├── middleware/                     # Middleware para procesamiento de peticiones
│   │   └── context.ts                 # Middleware para gestión de contexto y headers
│   ├── repositories/                   # Capa de acceso a datos
│   │   ├── empleado.repository.ts     # Repositorio para consultas de empleados
│   │   └── models/                    # Modelos de base de datos
│   │       └── empleado.model.ts       # Modelo que mapea la tabla de empleados
│   ├── routes/                         # Definición de rutas y endpoints
│   │   └── ofiplan.route.ts           # Rutas y validaciones de la API
│   ├── services/                       # Lógica de negocio
│   │   └── ofiplan.service.ts         # Servicios para operaciones de OFIPLAN
│   ├── tests/                          # Pruebas unitarias
│   │   ├── mocks/                      # Objetos mock para testing
│   │   │   ├── context.mock.ts       # Mock del contexto
│   │   │   ├── database.mock.ts      # Mock de base de datos
│   │   │   ├── entities.mock.ts      # Mock de entidades
│   │   │   ├── logger.mock.ts        # Mock del logger
│   │   │   ├── ts-mapper.mock.ts     # Mock de mappers
│   │   │   └── index.ts              # Exportaciones de mocks
│   │   ├── paynova-api-ofiplan.service.test.ts  # Tests del servicio
│   │   └── setup.ts                   # Configuración de tests
│   ├── utils/                          # Utilidades generales
│   │   ├── database.ts                # Configuración y conexión a base de datos
│   │   ├── environment.ts             # Gestión de variables de entorno
│   │   └── logger.ts                  # Configuración del logger
│   └── index.ts                       # Punto de entrada de la aplicación
├── dist/                               # Archivos compilados (JavaScript)
├── docs/                               # Documentación del proyecto
│   └── openapi.json                   # Especificación OpenAPI de la API
├── node_modules/                       # Dependencias instaladas
├── test-result/                        # Resultados de pruebas unitarias
│   └── test-report.html               # Reporte HTML de tests
├── Dockerfile                          # Configuración para contenedorización
├── nodemon.json                        # Configuración de nodemon para desarrollo
├── package.json                        # Configuración del proyecto y dependencias
├── tsconfig.json                       # Configuración de TypeScript
├── runLocal.bat                        # Script para ejecutar en Windows
├── runLocal.sh                         # Script para ejecutar en Linux/Mac
└── README.md                           # Este archivo de documentación
```

## Quickstart

Para levantar el servicio en ambiente local:

1. **Instalar dependencias:**
```bash
npm install
```

2. **Configurar variables de entorno:**
Crear archivo `.env` en la raíz del proyecto con las variables necesarias (ver sección de Configuración esencial).

3. **Compilar el proyecto:**
```bash
npm run build
```

4. **Ejecutar el servicio:**
```bash
# Opción 1: Modo desarrollo (con hot reload)
npm run dev

# Opción 2: Modo producción
npm start
```

5. **Verificar que el servicio está funcionando:**
```bash
# Liveness check
curl http://localhost:8080/liveness

# Readiness check
curl http://localhost:8080/readiness
```

## Configuración esencial

Crear un archivo `.env` en la raíz del proyecto con las siguientes variables:

```env
# Configuración del servidor
HOST=0.0.0.0
PORT=8080
LOG_LEVEL=info

# Configuración de la base de datos OFIPLAN
OFIPLAN_HOST=localhost
OFIPLAN_PORT=1433
OFIPLAN_DB=nombre_base_datos
OFIPLAN_USER=usuario
OFIPLAN_PASSWORD=contraseña

# Nota: La configuración de seguridad de BD está optimizada para desarrollo local
# En producción, considera habilitar encrypt: true y configurar certificados apropiados
```

## Despliegue

Dónde vive: GCP Cloud Run

Ambientes: Dev / Stg / Prod → docs/deployment.md
