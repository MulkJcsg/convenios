# ✅ Guía de Pruebas - Sistema de Convenios v3.0

**Objetivo**: Verificar que todos los datos de LISTADO_GENERAL se muestran correctamente en la plataforma.

---

## 🔍 Prueba 1: Verificar Indicadores Generales (Inicio)

### Paso 1: Abrir la plataforma
1. Ve a Google Apps Script: https://script.google.com/home
2. Abre el proyecto "Sistema de Convenios Educativos"
3. Click en **Implementar** → **Probar implementaciones**
4. Click en la URL de la aplicación web

### Paso 2: Verificar KPIs de Inicio
La página de Inicio debe mostrar **11 indicadores**:

| Indicador | Debe mostrar | Verificar |
|-----------|--------------|-----------|
| Total Centros | Número de filas en LISTADO_GENERAL | ☐ |
| Total Matrícula | Suma de columna "Matrícula Total" | ☐ |
| Nivel Inicial | Suma de columna "Inicial" | ☐ |
| Nivel Primaria | Suma de columna "Primaria" | ☐ |
| Nivel Secundaria | Suma de columna "Secundaria" | ☐ |
| Personal Docente | Suma de columna "Nómina Docente" | ☐ |
| Personal Admin | Suma de columna "Nómina Administrativa" | ☐ |
| Total Personal | Docentes + Admin | ☐ |
| Presup. Docente | Suma de "Presupuesto Nómina Docente" | ☐ |
| Presup. Admin | Suma de "Presupuesto Nómina Admin" | ☐ |
| Presup. Total | Suma de "Total General" | ☐ |

### Paso 3: Validar formato
- ✅ Los números deben tener formato con comas: `2,959`
- ✅ Los presupuestos deben tener prefijo: `RD$1,234,567`
- ✅ No debe haber valores `NaN` o `undefined`

---

## 🔍 Prueba 2: Filtros de Congestión

### Paso 1: Ir a sección Congestión
1. Click en el botón **"Congestión"** en el sidebar
2. Esperar a que cargue la página

### Paso 2: Verificar filtros en cascada

#### 2.1 Filtro Regional
- ☐ El dropdown "Regional" debe mostrar todas las regionales únicas de LISTADO_GENERAL
- ☐ Debe estar ordenado alfabéticamente
- ☐ Debe incluir opción "-- Todas las regionales --"

#### 2.2 Filtro Distrito
- ☐ Selecciona una Regional
- ☐ El dropdown "Distrito" debe cargarse automáticamente
- ☐ Debe mostrar solo los distritos de esa regional
- ☐ Debe estar ordenado alfabéticamente

#### 2.3 Filtro Centro
- ☐ Selecciona un Distrito
- ☐ El dropdown "Centro Educativo" debe cargarse automáticamente
- ☐ Debe mostrar solo los centros de ese distrito
- ☐ Debe estar ordenado alfabéticamente

### Paso 3: Verificar actualización de KPIs

Después de seleccionar filtros, los **11 KPIs** deben actualizarse:

| Indicador | Debe mostrar | Verificar |
|-----------|--------------|-----------|
| Centros | Cantidad de centros filtrados | ☐ |
| Total Matrícula | Suma de matrícula filtrada | ☐ |
| Inicial | Suma de inicial filtrada | ☐ |
| Primaria | Suma de primaria filtrada | ☐ |
| Secundaria | Suma de secundaria filtrada | ☐ |
| Nómina Docente | Suma de docentes filtrados | ☐ |
| Nómina Admin | Suma de admin filtrados | ☐ |
| Total Personal | Docentes + Admin filtrados | ☐ |
| Presup. Docente | Suma de presupuesto docente filtrado | ☐ |
| Presup. Admin | Suma de presupuesto admin filtrado | ☐ |
| Presup. Total | Suma de presupuesto total filtrado | ☐ |

---

## 🔍 Prueba 3: Gráficos de Congestión

### Gráfico 1: Matrícula por Nivel Educativo (Doughnut)
- ☐ Debe mostrar 3 segmentos: Inicial, Primaria, Secundaria
- ☐ Los valores deben coincidir con los KPIs
- ☐ Colores: Morado (Inicial), Azul (Primaria), Verde (Secundaria)
- ☐ Leyenda debe estar en la parte inferior

### Gráfico 2: Nómina por Distrito (Bar Chart Horizontal)
- ☐ Debe mostrar barras horizontales
- ☐ Dos barras por distrito: Docentes (azul) y Administrativos (naranja)
- ☐ Debe mostrar máximo 10 distritos (Top 10)
- ☐ Leyenda debe estar en la parte inferior

### Gráfico 3: Presupuesto Total por Regional (Pie Chart)
- ☐ Debe mostrar un segmento por cada regional
- ☐ Los valores deben ser presupuestos totales
- ☐ Colores diferenciados por regional
- ☐ Leyenda debe estar a la derecha

---

## 🔍 Prueba 4: Sincronización en Tiempo Real

### Paso 1: Modificar datos en LISTADO_GENERAL
1. Abre el Google Sheet: [DATOS_CONVENIOS_CENTROS](https://docs.google.com/spreadsheets/d/1LfAlWwcfJPMtpm521KtSST3KvRwl_h0AKykJ_sk9TI8/edit?gid=1530554527#gid=1530554527)
2. Ve a la hoja **LISTADO_GENERAL**
3. Modifica un valor de matrícula (ej: cambia 100 por 200)
4. Guarda el cambio

### Paso 2: Verificar en la plataforma
1. Recarga la plataforma (F5)
2. Ve a la sección **Inicio**
3. ☐ El KPI "Total Matrícula" debe reflejar el cambio (+100)
4. Ve a la sección **Congestión**
5. Filtra por la regional/distrito del centro modificado
6. ☐ Los KPIs deben mostrar el nuevo valor

### Paso 3: Revertir cambio
1. Vuelve al Google Sheet
2. Restaura el valor original
3. Recarga la plataforma
4. ☐ Los valores deben volver a los originales

---

## 🔍 Prueba 5: Formulario Nuevo Convenio

### Paso 1: Ir a Nuevo Convenio
1. Click en **"Nuevo Convenio"** en el sidebar
2. Verificar que el formulario se muestra correctamente

### Paso 2: Llenar formulario
- ☐ Código del Convenio: `TEST-2026-001`
- ☐ Nombre de la Institución: `Centro de Prueba`
- ☐ Regional: Seleccionar una regional
- ☐ Distrito: Seleccionar un distrito (debe cargarse automáticamente)
- ☐ Nivel Educativo: `Primaria`
- ☐ Modalidad: `Presencial`
- ☐ Matrícula: `100`
- ☐ Nómina Docente: `5`
- ☐ Nómina Administrativa: `2`
- ☐ Fecha de Inicio: Seleccionar fecha actual
- ☐ Descripción: `Convenio de prueba`

### Paso 3: Guardar
1. Click en **"Guardar Convenio"**
2. ☐ Debe mostrar mensaje de éxito
3. ☐ El formulario debe limpiarse

### Paso 4: Verificar en Google Sheets
1. Abre el Google Sheet
2. Ve a la hoja **NUEVOS_CONVENIOS**
3. ☐ Debe aparecer una nueva fila con los datos ingresados
4. ☐ El estado debe ser "Pendiente"

---

## 🔍 Prueba 6: Tema Oscuro/Claro

### Paso 1: Cambiar tema
1. Click en el botón de tema (🌙/☀️) en la esquina superior derecha
2. ☐ El tema debe cambiar inmediatamente
3. ☐ Todos los elementos deben ser legibles

### Paso 2: Verificar persistencia
1. Recarga la página (F5)
2. ☐ El tema seleccionado debe mantenerse

---

## 🔍 Prueba 7: Responsive Design

### Desktop (1920x1080)
- ☐ Los KPIs deben mostrarse en 4 columnas
- ☐ Los gráficos deben verse completos
- ☐ El sidebar debe estar visible

### Tablet (768x1024)
- ☐ Los KPIs deben mostrarse en 3 columnas
- ☐ Los gráficos deben ajustarse al ancho

### Mobile (375x667)
- ☐ Los KPIs deben mostrarse en 2 columnas
- ☐ Los gráficos deben ser scrolleables
- ☐ El formulario debe ser usable

---

## 🐛 Problemas Comunes y Soluciones

### Problema 1: Los KPIs muestran "..."
**Causa**: La plataforma no puede conectarse a Google Apps Script  
**Solución**:
1. Verifica que estás accediendo desde la URL correcta de Google Apps Script
2. Revisa la consola del navegador (F12) para ver errores
3. Asegúrate de que el script está desplegado como "Web app"

### Problema 2: Los filtros no cargan datos
**Causa**: La hoja LISTADO_GENERAL no tiene datos o tiene formato incorrecto  
**Solución**:
1. Verifica que la hoja se llama exactamente "LISTADO_GENERAL"
2. Verifica que la primera fila tiene los headers correctos
3. Verifica que hay al menos una fila de datos

### Problema 3: Los gráficos no se muestran
**Causa**: No hay datos para graficar  
**Solución**:
1. Verifica que los filtros están seleccionados correctamente
2. Verifica que hay datos en las columnas de matrícula y nómina
3. Abre la consola del navegador para ver errores de Chart.js

### Problema 4: Los presupuestos muestran "RD$NaN"
**Causa**: Las columnas de presupuesto tienen valores no numéricos  
**Solución**:
1. Verifica que las columnas de presupuesto solo tienen números
2. Elimina cualquier símbolo de moneda o texto de esas columnas
3. Asegúrate de que las celdas vacías están realmente vacías (no tienen espacios)

---

## ✅ Checklist Final

Antes de considerar la plataforma lista para producción:

### Datos
- ☐ Todos los KPIs de Inicio muestran valores correctos
- ☐ Todos los KPIs de Congestión se actualizan al filtrar
- ☐ Los 3 gráficos muestran datos reales
- ☐ Los presupuestos tienen formato de moneda correcto

### Funcionalidad
- ☐ Los filtros en cascada funcionan correctamente
- ☐ El formulario de Nuevo Convenio guarda datos
- ☐ El tema oscuro/claro funciona
- ☐ La sincronización en tiempo real funciona

### Diseño
- ☐ La plataforma se ve bien en desktop
- ☐ La plataforma se ve bien en tablet
- ☐ La plataforma se ve bien en mobile
- ☐ No hay elementos superpuestos o cortados

### Performance
- ☐ La página carga en menos de 3 segundos
- ☐ Los filtros responden en menos de 1 segundo
- ☐ Los gráficos se renderizan correctamente

---

## 📊 Reporte de Pruebas

**Fecha de prueba**: _______________  
**Probado por**: _______________  
**Versión**: 3.0.0

### Resultados

| Prueba | Estado | Observaciones |
|--------|--------|---------------|
| Indicadores Generales | ☐ Pasó ☐ Falló | |
| Filtros de Congestión | ☐ Pasó ☐ Falló | |
| Gráficos | ☐ Pasó ☐ Falló | |
| Sincronización | ☐ Pasó ☐ Falló | |
| Formulario | ☐ Pasó ☐ Falló | |
| Tema | ☐ Pasó ☐ Falló | |
| Responsive | ☐ Pasó ☐ Falló | |

### Conclusión

☐ **Aprobado para producción**  
☐ **Requiere ajustes menores**  
☐ **Requiere ajustes mayores**

---

**Notas adicionales**:
_______________________________________________________
_______________________________________________________
_______________________________________________________
