# 📊 ESTRUCTURA DE BASE DE DATOS - SISTEMA DE CONVENIOS EDUCATIVOS

## 🗂️ HOJAS DEL ARCHIVO GOOGLE SHEETS

**ID**: `1LfAlWwcfJPMtpm521KtSST3KvRwl_h0AKykJ_sk9TI8`

---

## 1️⃣ HOJA: DATOS_CONVENIOS_CENTROS (Datos Maestros)

**Propósito**: Almacena información de todos los centros educativos en convenio con sus datos actuales.

### Estructura de Columnas:

| # | Columna | Tipo | Descripción | Ejemplo |
|---|---------|------|-------------|---------|
| A | Timestamp | DateTime | Fecha de últimas actualización | 19/03/2026 14:30 |
| B | Regional | Text | Nombre de la regional educativa (18 regionales) | Regional 01 |
| C | Distrito | Text | Nombre del distrito educativo | Distrito San Juan |
| D | Centro Educativo | Text | Nombre del centro educativo | Liceo José María Montes de Oca |
| E | Código | Text | Código único del convenio | CON-2026-001 |
| F | Matrícula | Number | Total de estudiantes matriculados | 450 |
| G | Nómina Docente | Number | Cantidad de docentes | 25 |
| H | Nómina Administrativa | Number | Cantidad de personal administrativo | 8 |
| I | Total Presupuesto Nómina Admin | Currency | Total presupuesto para nómina administrativa | 150000 |
| J | Total Presupuesto Nómina Docente | Currency | Total presupuesto para nómina docente | 500000 |
| K | Total General | Currency | Total presupuesto general (I + J) | 650000 |
| L | Nivel Educativo | Text | Inicial / Primaria / Secundaria | Primaria |
| M | Modalidad | Text | Presencial / Virtual / Híbrida | Presencial |
| N | Fecha Inicio | Date | Fecha de inicio del convenio | 01/01/2026 |
| O | Estado | Text | Suscrito / Vigente / Vencido / Pendiente | Vigente |

### 📍 IDs de Hojas:
- **DATOS_CONVENIOS_CENTROS**: gid=0
- **NUEVOS_CONVENIOS**: gid=1381582378

---

## 2️⃣ HOJA: NUEVOS_CONVENIOS (Registro de Solicitudes)

**Propósito**: Almacena los nuevos convenios que están en estado pendiente de aprobación.

### Estructura de Columnas:

| # | Columna | Tipo | Descripción | Ejemplo |
|---|---------|------|-------------|---------|
| A | Timestamp | DateTime | Fecha de registro de solicitud | 19/03/2026 10:15 |
| B | Código | Text | Código del nuevo convenio | CON-2026-045 |
| C | Nombre Institución | Text | Nombre de la institución solicitante | Instituto Técnico Nueva Esperanza |
| D | Regional | Text | Regional donde se ubicaría | Regional 05 |
| E | Distrito | Text | Distrito administrativo | Distrito San Felipe |
| F | Nivel Educativo | Text | Inicial / Primaria / Secundaria / Especial | Secundaria |
| G | Modalidad | Text | Presencial / Virtual / Híbrida | Híbrida |
| H | Matrícula | Number | Estudiantes proyectados | 320 |
| I | Nómina Docente | Number | Docentes proyectados | 18 |
| J | Nómina Administrativa | Number | Administrativos proyectados | 5 |
| K | Fecha Inicio | Date | Fecha proyectada de inicio | 01/04/2026 |
| L | Descripción | Text | Detalles adicionales del convenio | Convenio para fortalecimiento de educación técnica |
| M | Estado | Text | Pendiente / Aprobado / Rechazado | Pendiente |

---

## 3️⃣ REFERENCIA: 18 REGIONALES EDUCATIVAS (República Dominicana)

```
1. Regional 01 - Santo Domingo (Sede Central)
2. Regional 02 - San Cristóbal
3. Regional 03 - La Romana
4. Regional 04 - San Pedro de Macorís
5. Regional 05 - Manila (Espaillat)
6. Regional 06 - Moca (Espaillat)
7. Regional 07 - Santiago
8. Regional 08 - La Vega
9. Regional 09 - Mao (Valverde)
10. Regional 10 - Salcedo (Hermanas Mirabal)
11. Regional 11 - Azua
12. Regional 12 - San Juan
13. Regional 13 - Barahona
14. Regional 14 - Dajabón
15. Regional 15 - Monte Plata
16. Regional 16 - Sánchez Ramírez
17. Regional 17 - Puerto Plata
18. Regional 18 - Independencia
```

---

## 🎯 LÓGICA DE LA PLATAFORMA

### SECCIÓN 1: INICIO (Dashboard Estático)

- **Tablero dinámico** que muestra información agregada de:
  - Total general de 18 regionales
  - Cantidad de centros en convenios
  - Totales de: Matrícula, Docentes, Administrativos
  - Presupuestos totales (Admin + Docente)
  - Gráficos de distribución general

**Datos mostrados**: Resumen consolidado de toda la plataforma

---

### SECCIÓN 2: CONGESTIÓN (Dashboard Interactivo)

- **Filtros en cascada**:
  1. Seleccionar **Regional** → Carga distritos de esa regional
  2. Seleccionar **Distrito** → Carga centros de ese distrito
  3. Seleccionar **Centro Educativo** → Muestra datos específicos

- **Visualización de resultados**:
  - Tabla detallada con información del/los centro(s) seleccionado(s)
  - Gráficos Pie/Pastel de:
    - Distribución de Matrícula
    - Comparativa Docentes vs Administrativos
    - Distribución Presupuestaria

- **Datos dinámicos** según filtros aplicados

---

### SECCIÓN 3: NUEVO CONVENIO (Formulario)

- **Formulario para registrar nuevos convenios**
- **Campos del formulario**:
  - Código del Convenio (auto o manual)
  - Nombre de Institución
  - Regional (select de 18)
  - Distrito (dinamico según regional)
  - Centro Educativo (dinamico)
  - Nivel Educativo (select)
  - Modalidad (select)
  - Matrícula
  - Nómina Docente
  - Nómina Administrativa
  - Fecha de Inicio
  - Descripción

- **Guardado**: En hoja **NUEVOS_CONVENIOS** con estado "Pendiente"

---

## 🔗 API ENDPOINTS (Google Apps Script)

### GET Endpoints (via parameter):

```javascript
action=getRegionales              // Obtiene lista de 18 regionales
action=getDistritos&regional=X    // Obtiene distritos de regional X
action=getCentros&regional=X&distrito=Y  // Obtiene centros
action=getConveniosFiltrados&regional=X&distrito=Y&centro=Z  // Datos filtrados
action=getEstadisticasPorRegional&regional=X  // Estadísticas de regional
action=getAllConvenios            // Todos los convenios
```

### POST Endpoint:

```javascript
action=saveConvenio  // Guarda nuevo convenio (JSON Body)
```

---

## ✅ VALIDACIONES REQUERIDAS

1. **DATOS_CONVENIOS_CENTROS**:
   - Regional: Debe ser una de las 18 regionales
   - Centro Educativo: No puede estar vacío
   - Matrícula, Nómina: Validar números >= 0
   - Presupuestos: Deben ser Currency válidas
   - Estado: Solo valores permitidos (Suscrito/Vigente/Vencido/Pendiente)

2. **NUEVOS_CONVENIOS**:
   - Código: Único (no duplicados)
   - Regional: Debe existir en DATOS_CONVENIOS_CENTROS
   - Matrícula: >= 10 (mínimo)
   - Estado: Inician en "Pendiente"

---

## 📈 INDICADORES CALCULADOS

### Dashboard INICIO (Consolidado):
- Total Centros en Convenio
- Total Matrícula General
- Total Docentes
- Total Administrativos
- Total Presupuesto Nómina Docente
- Total Presupuesto Nómina Administrativa
- Total Presupuesto General

### Dashboard CONGESTIÓN (Por filtro):
- Total Centros (en filtro)
- Total Matrícula (en filtro)
- Porcentaje por Nivel Educativo
- Relación Estudiantes/Docente
- Distribución Presupuestaria

---

## 🗓️ ÚLTIMA ACTUALIZACIÓN
**19 de marzo de 2026** - Estructura inicial

