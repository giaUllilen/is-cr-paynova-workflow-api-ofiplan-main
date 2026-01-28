# Variables de entorno

| Variable | Descripción | Valores |
|----------|-------------|---------|
| `HOST` | Dirección IP o hostname donde se ejecutará el servidor | `0.0.0.0`, `localhost`, `127.0.0.1` |
| `PORT` | Puerto donde escuchará el servidor | `8080`, `3000`, `5000` |
| `LOG_LEVEL` | Nivel de registro para los logs de la aplicación | `info`, `debug`, `warn`, `error`, `trace` |
| `OFIPLAN_HOST` | Host o dirección IP del servidor de base de datos OFIPLAN | `localhost`, `192.168.1.100`, `sql-server.example.com` |
| `OFIPLAN_PORT` | Puerto del servidor de base de datos OFIPLAN (SQL Server) | `1433`, `1434` |
| `OFIPLAN_DB` | Nombre de la base de datos OFIPLAN | `OFIPLAN`, `ofplan_dev`, `ofplan_prod` |
| `OFIPLAN_USER` | Usuario para la conexión a la base de datos OFIPLAN | `sa`, `ofplan_user`, `db_user` |
| `OFIPLAN_PASSWORD` | Contraseña para la conexión a la base de datos OFIPLAN | `password123`, `SecurePassword` |

## Notas importantes

- **Seguridad**: La contraseña de la base de datos (`OFIPLAN_PASSWORD`) debe mantenerse confidencial y nunca debe ser incluida en el código fuente ni en el sistema de control de versiones.

- **Desarrollo local**: Para el ambiente local, la configuración de seguridad de la base de datos está optimizada con `encrypt: false` y `trustServerCertificate: true`. En producción, considera habilitar el cifrado y configurar certificados apropiados.

- **Valores por defecto**: Si no se configuran `HOST` y `PORT`, el servidor usará `0.0.0.0` y `8080` respectivamente.

- **Nivel de logging**: El valor por defecto de `LOG_LEVEL` es `info`. Para desarrollo, se recomienda usar `debug` para obtener más información sobre el funcionamiento de la aplicación.
