# Sistema de Convenios Educativos 📊

## Descripción
Sistema integral de gestión y análisis de convenios educativos construido con Google Apps Script y diseño moderno minimalista.

---

## ✨ Mejoras Realizadas (v2.0)

### 🎨 Diseño Visual
- ✅ **Tema moderno y limpio**: Cambio de diseño oscuro a minimalista claro
- ✅ **Mejor jerarquía visual**: Headers mejorados con tipografía moderna
- ✅ **Cards rediseñadas**: Elementos visuales con bordes sutiles y efectos hover
- ✅ **Color scheme mejorado**: Paleta de colores profesional basada en azul (#3b82f6)
- ✅ **Transiciones suaves**: Animaciones elegantes en navegación
- ✅ **Espaciado consistente**: Padding y gaps uniformes en toda la plataforma

### 🏗️ Estructura y Funcionalidad
- ✅ **Nueva sección "Nuevo Convenio"**: Formulario completo para crear convenios
- ✅ **Campos mejorados**: 
  - Nombre de la Institución
  - Código del Convenio
  - Nivel Educativo (select)
  - Modalidad
  - Total de Estudiantes
  - Total de Docentes
  - Fecha de Inicio
  - Descripción del Convenio

### 📊 Gráficos Mejorados
- ✅ **Gráfico 1**: Distribución por Nivel Educativo (Doughnut)
- ✅ **Gráfico 2**: Personal por Categoría (Bar Chart - horizontal)
- ✅ **Gráfico 3**: Nómina por Régimen (Pie Chart)
- ✅ Mejores opciones de visualización con Chart.js v3

### 🧭 Navegación
- ✅ **Sidebar mejorado**: Botones de navegación con iconos y estados activos
- ✅ **Indicador visual**: Borde izquierdo azul en botón activo
- ✅ **Feedback interactivo**: Hover effects y transiciones suaves

### 📱 Responsividad
- ✅ **Grid responsive**: Layouts adaptativos para móvil y desktop
- ✅ **Media queries**: Estilos optimizados para pantallas pequeñas
- ✅ **Viewport configurado**: Meta tags para mejor visualización

### 💾 Backend Mejorado
- ✅ **Google Apps Script moderno**: Funciones organizadas y documentadas
- ✅ **Integración con Google Sheets**: Funciones para guardar y leer convenios
- ✅ **POST endpoints**: Rutas para manejar datos del formulario
- ✅ **Manejo de errores**: Try-catch en todas las funciones

### 📦 Configuración
- ✅ **package.json actualizado**: Metadata completa y scripts modernos
- ✅ **appsscript.json mejorado**: OAuth scopes y configuración V8

---

## 📁 Estructura de Archivos

```
sistemaconvenio/
├── index.html.html          # Archivo principal (HTML + estilos + JS)
├── app.html.html           # Funciones JavaScript avanzadas
├── Code.gs.js              # Backend en Google Apps Script
├── styles.html.html        # Utilidades CSS (fallback)
├── package.json            # Configuración Node.js
├── appsscript.json         # Configuración Google Apps Script
└── README.md               # Este archivo
```

---

## 🎯 Secciones Disponibles

### 1. **Inicio** 🏠
- Bienvenida con descripción general
- KPI cards con indicadores clave
- Overview visual del sistema

### 2. **Congestión** 📈
- Indicadores detallados por nivel
- 3 gráficos interactivos
- Análisis de personal docente y administrativo

### 3. **Nuevo Convenio** ➕
- Formulario completo para crear convenios
- Validación de campos requeridos
- Integración con Google Sheets

---

## 🎨 Paleta de Colores

| Color | Hex | Uso |
|-------|-----|-----|
| Azul Primario | #3b82f6 | Botones, links, highlights |
| Gris Claro | #f5f7fa | Fondo principal |
| Gris Oscuro | #1f2937 | Texto principal |
| Gris Neutro | #6b7280 | Texto secundario |
| Verde | #10b981 | Éxito, datos positivos |
| Naranja | #f59e0b | Advertencias |
| Rojo | #ef4444 | Errores, crítico |

---

## 🚀 Cómo Usar

### Configuración Inicial
1. Reemplaza `SPREADSHEET_ID` en `Code.gs.js` con tu ID de Google Sheet
2. Crea una hoja llamada "Convenios" en tu spreadsheet
3. Agrega headers en la primera fila:
   - Timestamp | Código | Institución | Nivel | Modalidad | Estudiantes | Docentes | Fecha Inicio | Descripción | Estado

### Funciones Disponibles

#### Guardar un Convenio
```javascript
guardarConvenio({
  nombreInstitucion: "Institución A",
  codigo: "CON-2026-001",
  nivelEducativo: "primaria",
  modalidad: "Presencial",
  totalEstudiantes: 250,
  totalDocentes: 15,
  fechaInicio: "2026-03-17",
  descripcion: "Convenio educativo..."
})
```

#### Obtener Convenios
```javascript
obtenerConvenios() // Retorna lista completa de convenios
```

#### Obtener Estadísticas
```javascript
obtenerEstadisticas() // Retorna totales y conteos generales
```

---

## ✨ Características Destacadas

- 🎨 **Diseño Minimalista**: Interface limpia sin distracciones
- 📊 **Gráficos Interactivos**: Charts.js con múltiples tipos
- 📱 **Responsive Design**: Funciona en desktop, tablet y móvil
- ⚡ **Transiciones Suaves**: Animaciones CSS fluidas
- 🔒 **Seguro**: Integración con Google Apps Script segura
- 📈 **Escalable**: Fácil agregar nuevas secciones y funcionalidades

---

## 🛠️ Mejoras Futuras

- [ ] Exportar reportes a PDF/Excel
- [ ] Gráficos comparativos mensuales
- [ ] Filtros avanzados por nivel y modalidad
- [ ] Alertas y notificaciones
- [ ] Dashboard móvil optimizado
- [ ] Integración con Google Calendar
- [ ] Autenticación mejorada

---

## 📝 Changelog

### v2.0 (Actual)
- Rediseño completo de interfaz
- Nuevo formulario de convenios
- Mejora en estructura de datos
- Backend moderno con GAS
- Documentación completa

### v1.0
- Versión inicial con gráficos básicos

---

## 📧 Soporte

Para reportar problemas o sugerencias, contactar al equipo de desarrollo.

---

**Última actualización**: 17 de marzo de 2026  
**Versión**: 2.0.0  
**Estado**: ✅ Producción
