# 🔍 Botones de Filtro - v3.2

**Fecha**: 19 de marzo de 2026  
**Estado**: ✅ Desplegado

---

## 🎯 Nuevas Funcionalidades

Se agregaron **2 botones** en la sección de Filtros de Búsqueda:

### 1. 🔍 Botón **FILTRAR**
- **Función**: Aplica los filtros seleccionados
- **Icono**: 🔍
- **Color**: Azul primario
- **Acción**: Carga datos según Regional, Distrito y Centro seleccionados

### 2. 🗑️ Botón **LIMPIAR**
- **Función**: Limpia todos los filtros y muestra todos los datos
- **Icono**: 🗑️
- **Color**: Gris secundario
- **Acción**: Resetea los 3 selectores y cierra el contenedor de detalle

---

## 🔄 Flujo de Uso

### Opción 1: Filtrar por Regional
```
1. Selecciona una Regional
2. Click en "Filtrar" 🔍
3. ✅ Muestra datos de esa regional
```

### Opción 2: Filtrar por Regional + Distrito
```
1. Selecciona una Regional
2. Selecciona un Distrito (se carga automáticamente)
3. Click en "Filtrar" 🔍
4. ✅ Muestra datos de ese distrito
```

### Opción 3: Filtrar por Centro Específico
```
1. Selecciona una Regional
2. Selecciona un Distrito
3. Click en "Filtrar" 🔍 (carga los centros)
4. Selecciona un Centro
5. Click en "Filtrar" 🔍
6. ✨ Aparece el contenedor con 16 campos detallados
```

### Opción 4: Limpiar Filtros
```
1. Click en "Limpiar" 🗑️
2. ✅ Todos los filtros se resetean
3. ✅ Muestra todos los datos
4. ✅ Cierra el contenedor de detalle
```

---

## 💻 Funciones JavaScript

### `onFiltroChange()`
Se ejecuta cuando cambias la Regional:
- Carga los distritos de esa regional
- Limpia el selector de centros
- **NO aplica filtros automáticamente**

### `aplicarFiltros()`
Se ejecuta al hacer click en "Filtrar":
- Lee los valores de Regional, Distrito y Centro
- Si hay Distrito pero no Centro, carga los centros
- Aplica los filtros y actualiza KPIs y gráficos
- Si hay un centro específico, muestra el contenedor de detalle

### `limpiarFiltros()`
Se ejecuta al hacer click en "Limpiar":
- Resetea Regional a vacío
- Limpia Distrito y Centro
- Cierra el contenedor de detalle
- Carga todos los datos sin filtros

---

## 🎨 Diseño de los Botones

### Estilos
```css
- Altura: 42px
- Padding: 10px 20px
- Border-radius: 8px
- Font-weight: 600
- Transiciones suaves
```

### Botón Filtrar
- Background: #3b82f6 (azul)
- Hover: #2563eb (azul oscuro)
- Icono: 🔍

### Botón Limpiar
- Background: #f3f4f6 (gris claro)
- Hover: #e5e7eb (gris)
- Icono: 🗑️

---

## ✅ Ventajas del Nuevo Sistema

| Antes | Ahora |
|-------|-------|
| Filtros se aplicaban automáticamente | Usuario controla cuándo filtrar |
| No había forma de limpiar fácilmente | Botón "Limpiar" resetea todo |
| Múltiples llamadas al servidor | Una sola llamada al hacer click |
| Confuso para el usuario | Flujo claro y controlado |

---

## 📊 Comportamiento Detallado

### Carga de Distritos
- Se activa al cambiar Regional
- Muestra "Cargando..." mientras espera
- Llena el selector con los distritos

### Carga de Centros
- Se activa al hacer click en "Filtrar" con Regional + Distrito
- Muestra "Cargando..." mientras espera
- Llena el selector con los centros

### Contenedor de Detalle
- Solo aparece cuando:
  - Hay un centro específico seleccionado
  - Se hace click en "Filtrar"
  - El resultado tiene exactamente 1 centro

---

## 🐛 Solución de Problemas

### Problema: El botón "Filtrar" no hace nada
**Solución**: Verifica que al menos una Regional esté seleccionada

### Problema: Los centros no se cargan
**Solución**: Asegúrate de seleccionar Regional + Distrito y hacer click en "Filtrar"

### Problema: El contenedor no aparece
**Solución**: Debes seleccionar un centro específico y hacer click en "Filtrar"

---

## 📱 Responsive

### Desktop
- Botones lado a lado
- Ancho: 50% cada uno

### Mobile
- Botones apilados verticalmente
- Ancho: 100% cada uno

---

## 🎯 Resumen

✅ **Botón Filtrar**: Aplica filtros seleccionados  
✅ **Botón Limpiar**: Resetea todo  
✅ **Control total**: Usuario decide cuándo filtrar  
✅ **Mejor UX**: Flujo claro y predecible  
✅ **Menos llamadas**: Optimización de servidor  

---

**Versión**: 3.2.0  
**Estado**: ✅ Producción  
**Última actualización**: 19 de marzo de 2026, 15:15
