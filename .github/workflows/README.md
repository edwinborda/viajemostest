# Flujo de integración continua

El [flujo de CI](./ci.yml) se ejecuta cuando se envían cambios a la rama
`master`. Actualmente no se ejecuta en solicitudes de extracción ni admite la
ejecución manual. El flujo tiene acceso de solo lectura al contenido del
repositorio.

## Trabajos

Los siguientes trabajos se ejecutan de forma independiente en ejecutores Ubuntu
alojados por GitHub:

### Backend

1. Descarga el repositorio e instala el SDK de .NET 8.
2. Restaura las dependencias NuGet de `Viajemos.Test.sln`.
3. Compila la solución en modo Release sin volver a restaurar las dependencias.

Los proyectos del backend están dirigidos a .NET Core 3.1, que ya no recibe
soporte; usar el SDK de .NET 8 para compilarlos no cambia su versión de destino.

### Frontend

1. Descarga el repositorio y configura Node.js 20 con una caché de npm basada en
   `Viajemos.Test.Web/package-lock.json`.
2. Ejecuta `npm ci` en `Viajemos.Test.Web`.
3. Ejecuta ESLint con `npm run lint` y verifica los tipos con
   `npm run typecheck`.
4. Compila la aplicación Next.js con `npm run build`, utilizando
   `API_BASE_URL=http://localhost:5000` como valor de configuración durante la
   compilación.

### Análisis de SonarQube

El análisis descarga el historial completo de Git, almacena los paquetes de
Sonar en caché y ejecuta la acción de análisis de SonarSource. La configuración
del proyecto se encuentra en
[`sonar-project.properties`](../../sonar-project.properties). Configura el
secreto `SONAR_TOKEN` de GitHub Actions en el repositorio con un token autorizado
para analizar el proyecto de Sonar configurado.

## Alcance y resultados

La salida y el estado de los trabajos están disponibles en la pestaña
**Actions** del repositorio. Este flujo compila y analiza el proyecto; no
despliega la aplicación ni ejecuta pruebas automatizadas. La configuración no
espera explícitamente el resultado de la puerta de calidad de Sonar.

## Despliegue continuo en Azure

El flujo [cd.yml](./cd.yml) se inicia manualmente desde **Actions**, usando la
rama `master`. Solo continúa si existe una ejecución exitosa del flujo CI para
el mismo commit. Construye imágenes Linux etiquetadas con el SHA del commit,
las publica en Azure Container Registry (ACR) y despliega, en orden, Book API,
el gateway y el frontend en tres Azure Web Apps existentes. El entorno de
GitHub `production` puede configurarse con revisores para exigir aprobación.

### Proceso de despliegue

1. Verifica que la ejecución se haya iniciado desde `master` y que CI haya
   terminado correctamente para ese mismo commit.
2. Comprueba que las variables y los secretos necesarios estén configurados.
3. Descarga el código e inicia sesión en Azure mediante OpenID Connect (OIDC).
4. Construye las tres imágenes para Linux, las etiqueta con el SHA del commit y
   las publica en ACR.
5. Actualiza las Web Apps de Book API, el gateway y el frontend, en ese orden.

El flujo usa permisos de lectura para el código y las ejecuciones de Actions, y
el permiso `id-token: write` para la autenticación OIDC. Las ejecuciones
comparten un grupo de concurrencia para evitar despliegues simultáneos.

Para ejecutarlo, configura primero los requisitos siguientes. Después, en la
pestaña **Actions** de GitHub, selecciona **Deploy to Azure App Service**, haz
clic en **Run workflow** y selecciona `master`. Si el entorno `production`
requiere aprobación, un revisor deberá aprobar el trabajo antes de que continúe.

### Configuración pendiente en GitHub

En las variables del repositorio o del entorno `production`, define:

| Variable | Valor esperado |
| --- | --- |
| `ACR_NAME` | Nombre del registro de Azure Container Registry. |
| `ACR_LOGIN_SERVER` | Servidor de inicio de sesión del registro, por ejemplo `registro.azurecr.io`. |
| `API_APP_NAME` | Nombre de la Web App de Book API. |
| `GATEWAY_APP_NAME` | Nombre de la Web App del gateway. |
| `WEB_APP_NAME` | Nombre de la Web App del frontend. |

Configura los secretos `AZURE_CLIENT_ID`, `AZURE_TENANT_ID` y
`AZURE_SUBSCRIPTION_ID` con una identidad de Azure que tenga una credencial
federada de GitHub Actions para el entorno `production`. Dicha identidad necesita
permisos para publicar imágenes en ACR y actualizar las tres Web Apps. No
incluyas credenciales en el repositorio.

### Configuración pendiente en Azure

- Usa tres Web Apps Linux configuradas para ejecutar contenedores. Cada Web App
  debe poder descargar imágenes privadas del registro; por ejemplo, mediante una
  identidad administrada con el rol `AcrPull` y acceso a la red del registro.
- Configura `WEBSITES_PORT=8080` en cada Web App.
- En Book API, configura `ConnectionStrings__conn` con una cadena de conexión
  segura a SQL Server y asegúrate de que la base de datos y su red sean
  accesibles. Aplica las migraciones por separado: el flujo no las ejecuta.
- En el frontend, configura `API_BASE_URL` con la URL HTTPS del gateway, sin
  ruta adicional.
- En el gateway, reemplaza el destino local de **cada una** de las tres rutas
  mediante las siguientes opciones de aplicación, usando el hostname de Book
  API sin `https://`:

  | Opción | Valor |
  | --- | --- |
  | `Routes__0__DownstreamScheme`, `Routes__1__DownstreamScheme`, `Routes__2__DownstreamScheme` | `https` |
  | `Routes__0__DownstreamHostAndPorts__0__Host`, `Routes__1__DownstreamHostAndPorts__0__Host`, `Routes__2__DownstreamHostAndPorts__0__Host` | Hostname de Book API |
  | `Routes__0__DownstreamHostAndPorts__0__Port`, `Routes__1__DownstreamHostAndPorts__0__Port`, `Routes__2__DownstreamHostAndPorts__0__Port` | `443` |

El despliegue no crea ni configura recursos de Azure y no realiza comprobaciones
de salud ni rollback automático. Valida las aplicaciones después de cada
despliegue. Los contenedores del backend mantienen .NET Core 3.1, que está fuera
de soporte; planifica su actualización. El gateway no proporciona autenticación
ni autorización y requiere protección antes de exponerse públicamente.
