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

## Estrategia de despliegue GitOps

El despliegue se realizará con GitOps usando Argo CD y Kubernetes. Kubernetes
alojará los contenedores del frontend, el API Gateway y Book API. Los manifiestos
de Kubernetes están en [`../../k8s/`](../../k8s/), y representan el estado
deseado de las aplicaciones en el clúster.

Argo CD se configurará para observar el repositorio y sincronizar esos
manifiestos con el clúster. Así, los cambios de despliegue se gestionarán en Git
y Argo CD reconciliará el entorno de Kubernetes para que coincida con la
configuración versionada. El flujo de CI valida el código; la publicación de
imágenes y la actualización de sus referencias en los manifiestos deben
completarse antes de que Argo CD pueda desplegar una nueva versión.
