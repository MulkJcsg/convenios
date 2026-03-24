# 🔍 GUÍA DE DEBUG - VALIDAR DATOS REALES DEL XLSX

## Objetivo
Verificar que INICIO está leyendo datos reales del archivo `DATOS_CONVENIOS_CENTROS.xlsx` (LISTADO_GENERAL sheet) y NO usando datos demo hardcoded.

---

## 📋 PASOS PARA PROBAR

### 1. **Limpiar Cache del Navegador**
- Abre la aplicación
- Presiona `Ctrl + Shift + Delete` (o Cmd + Shift + Delete en Mac)
- Selecciona "Limpiar todo" o "Vaciar caché"
- Recarga la página (F5)

### 2. **Abrir la Consola de Desarrollador**
- Presiona `F12` o `Ctrl + Shift + J`
- Verás una ventana con logs

### 3. **Clickear Pestaña INICIO**
- Si no estás en INICIO, haz click en el botón "INICIO" en la navegación superior

### 4. **BUSCAR ESTOS LOGS** (en orden)

#### ✅ **Si todo funciona correctamente, deberías ver:**

```
📂 Iniciando carga de DATOS_CONVENIOS_CENTROS.xlsx...
✅ XLSX library disponible
📡 Respuesta del fetch: 200 OK
✅ Archivo descargado: XX.XX KB
📊 Hojas disponibles en workbook: LISTADO_GENERAL
✅ Hoja "LISTADO_GENERAL" encontrada
📋 Total de filas en hoja: XXX
🔍 Primeras 3 filas crudas: [Array]
🔍 Índice de fila de encabezados (con 'regional'): 1
📋 Encabezados encontrados (XX): [...]
✅ Registros válidos después de filtrar: XX
🔍 Primer registro después de canonicalización: {
  Regional: "...",
  Distrito: "...",
  "Centro Educativo": "...",
  ...
}
✅ Data guardada en App.localData (XX registros)
```

Entonces verás:

```
📊 ========== INICIANDO CÁLCULO DE INDICADORES ==========
📊 Total de registros a procesar: XX
🔍 PRIMER REGISTRO: {...}
🔑 CLAVES DISPONIBLES EN DATOS: [...]
🔍 CLAVES DETECTADAS:
   ├─ Matrícula: "Matrícula" (o el nombre de columna real)
   ├─ Docentes: "Docentes"
   ├─ Admin: "Admin"
   ├─ Niveles: "Niveles"
   ├─ Unidad Operativa: "Unidad Operativa"
   └─ Institución: "Centro Educativo"
📋 PRIMEROS 10 REGISTROS (valores usados para cálculo):
  [0] Centro: "Centro 1", Matrícula: 120, Docentes: 25, Admin: 5, ...
  [1] Centro: "Centro 2", Matrícula: 250, Docentes: 18, Admin: 4, ...
  ...
📈 TOTALES CALCULADOS:
   ├─ Total Centros: 2
   ├─ Total Matrícula: 370 (valores: 120, 250)
   ├─ Total Docentes: 43 (valores: 25, 18)
   └─ Total Admin: 9 (valores: 5, 4)
```

Y finalmente:

```
📚 DESGLOSE DE NIVELES: {inicial: 1, primaria: 1}
🏢 DESGLOSE DE UNIDADES: {UO1: {...}, UO2: {...}}
✅ ========== INDICADORES INICIO FINALES ==========
{
  "totalCentros": 2,
  "totalMatricula": 370,
  "totalDocentes": 43,
  "totalAdministrativos": 9,
  ...
}
```

---

#### ❌ **Si FALLA, busca estos indicadores de error:**

**Error 1: XLSX library no disponible**
```
❌ XLSX library no disponible
```
**Solución:** El script CDN de XLSX no cargó. Recarga la página.

---

**Error 2: No se puede descargar el archivo XLSX**
```
❌ No se pudo cargar el archivo de datos local. Status: 404
```
**Solución:** 
- El servidor web no está sirviendo el archivo
- Verifica que XAMPP/Apache está ejecutándose
- Accede a http://localhost/sistemaconvenio/DATOS_CONVENIOS_CENTROS.xlsx en el navegador para confirmar

---

**Error 3: Hoja LISTADO_GENERAL no encontrada**
```
❌ Hoja "LISTADO_GENERAL" no encontrada. Hojas disponibles: Hoja1, Sheet2
```
**Solución:**
- El nombre de la hoja en el Excel NO es "LISTADO_GENERAL"
- Abre el archivo DATOS_CONVENIOS_CENTROS.xlsx manualmente
- Verifica el nombre exacto de la hoja
- Actualiza `const sheetName = 'LISTADO_GENERAL'` en el código si el nombre es diferente

---

**Error 4: Encabezados no detectados**
```
🔍 Índice de fila de encabezados (con 'regional'): -1
❌ No se encontró fila de encabezados con "regional"
```
**Solución:**
- La primera columna no tiene "regional" como encabezado
- Los datos pueden estar en formato diferente
- Abre el Excel y verifica qué encabezados tiene la primera fila

---

## 📊 VALIDACIÓN FINAL

**Los totales que deberías ver en las cards INICIO son:**
- **Total Centros:** Cantidad exacta de centros en LISTADO_GENERAL
- **Personal Docente:** Suma de columna de docentes
- **Personal Admin:** Suma de columna administrativa
- **Total Matrícula:** Suma de columna de matrícula

Si ves:
- ✅ Totales que coinciden con el Excel → **DATOS REALES SE CARGAN CORRECTAMENTE**
- ✅ Desglose de nivel y unidades completo → **TODO FUNCIONA**
- ❌ Totales: Centros=2, Docentes=43, Admin=9, Matrícula=370 → **ESTÁ USANDO DATOS DEMO, INVESTIGAR**

---

## 🔧 INFORMACIÓN PARA REPORT

Si algo no funciona, incluye en el reporte:
1. El contenido completo de la consola (copiar todo)
2. Qué ves en las cards INICIO (los números totales)
3. Las tablas"Desglose de Niveles" y "Desglose de Unidades" 
4. Si hay algún mensaje de error rojo

---

## 💡 QUICK CHECK

En la consola, escribe:
```javascript
console.log('App.localData:', App.localData ? App.localData.length + ' registros' : 'NULL');
console.log('App.demoData:', App.demoData ? App.demoData.length + ' registros' : 'NULL');
console.log('getDataSource():', App.getDataSource().length + ' registros');
```

**Esto debería mostrar:**
- `App.localData: XXX registros` (número mayor de 2)
- `App.demoData: 2 registros`
- `getDataSource(): XXX registros` (debe coincidir con localData)
