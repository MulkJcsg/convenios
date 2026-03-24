const SPREADSHEET_ID = '1LfAlWwcfJPMtpm521KtSST3KvRwl_h0AKykJ_sk9TI8';
const SHEET_LISTADO_GENERAL = 'LISTADO_GENERAL';
const SHEET_NUEVOS_CONVENIOS = 'NUEVOS_CONVENIOS';
const SHEET_COGESTION = 'COGESTION';
const HEADER_ROW = 2;

// TEST FUNCTION - Remove after debugging
function testBackend() {
  Logger.log('[TEST] testBackend called');
  return { test: true, message: 'Backend is responding', timestamp: new Date().toString() };
}

function testSimple() {
  return 'SIMPLE TEST OK';
}

function testObject() {
  return {ok: true, date: new Date().toString()};
}

function doGet(e) {
  try {
    if (e && e.parameter) {
      Logger.log('=== doGet called with parameters: ' + JSON.stringify(e.parameter));
    } else {
      Logger.log('=== doGet called without parameters (e is ' + (e ? 'null/empty' : 'undefined') + ')');
    }
  } catch (err) {
    Logger.log('Error logging parameters: ' + err);
  }
  return HtmlService.createTemplateFromFile('index').evaluate().setTitle('Sistema de Convenios');
}

function logSheetStructure() {
  try {
    const sheet = obtenerSheet();
    const data = sheet.getRange(1, 1, Math.min(5, sheet.getLastRow()), Math.min(25, sheet.getLastColumn())).getValues();
    Logger.log('=== SHEET STRUCTURE ===');
    Logger.log('Total rows: ' + sheet.getLastRow() + ', Total cols: ' + sheet.getLastColumn());
    Logger.log('Row 1 (first line): ' + JSON.stringify(data[0]));
    Logger.log('Row 2 (headers): ' + JSON.stringify(data[1]));
    if (data.length > 2) {
      Logger.log('Row 3 (first data): ' + JSON.stringify(data[2]));
    }
  } catch (error) {
    Logger.log('Error in logSheetStructure: ' + error);
  }
}

function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

function guardarConvenio(convenio) {
  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    let sheet = ss.getSheetByName(SHEET_NUEVOS_CONVENIOS);
    if (!sheet) {
      sheet = ss.getSheetByName(SHEET_LISTADO_GENERAL) || ss.getSheets()[0];
    }
    const fecha = new Date();
    const fila = [
      convenio.codigo || '',
      convenio.nombreInstitucion || '',
      convenio.regional || '',
      convenio.distrito || '',
      convenio.nivelEducativo || '',
      convenio.modalidad || '',
      convenio.matricula || 0,
      convenio.docentesNomina || 0,
      convenio.adminNomina || 0,
      convenio.fechaInicio || '',
      convenio.centroEducativo || '',
      convenio.descripcion || '',
      'Pendiente',
      Utilities.formatDate(fecha, Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm:ss')
    ];
    sheet.appendRow(fila);
    return { success: true, codigo: convenio.codigo, timestamp: fila[13] };
  } catch (error) {
    Logger.log('Error en guardarConvenio: ' + error.toString());
    return { success: false, message: error.toString() };
  }
}

function obtenerInfoDashboardInicio() {
  try {
    const sheet = obtenerSheet();
    const data = sheet.getDataRange().getValues();
    if (data.length <= HEADER_ROW) {
      Logger.log('⚠ Datos insuficientes: ' + data.length + ' filas');
      return { success: false, indicadores: {} };
    }

    const headers = data[HEADER_ROW - 1];
    const idx = getColIndexes(headers);
    
    let totalCentros = 0;
    let totalMatricula = 0;
    let totalDocentes = 0;
    let totalAdministrativos = 0;
    
    // Objetos para desglose
    const nivelesDesglose = {};
    const unidadesDesglose = {};

    for (let i = HEADER_ROW; i < data.length; i++) {
      const row = data[i];
      if (!row.some(v => v !== '' && v !== null)) continue;
      
      totalCentros++;
      totalMatricula += parseFloat(row[idx.matriculaTotal] || 0) || 0;
      totalDocentes += parseFloat(row[idx.docentesQuantity] || 0) || 0;
      totalAdministrativos += parseFloat(row[idx.adminQuantity] || 0) || 0;
      
      // Desglose de Niveles (Columna R)
      const nivelValue = row[idx.niveles] ? String(row[idx.niveles]).trim().toLowerCase() : 'Sin especificar';
      nivelesDesglose[nivelValue] = (nivelesDesglose[nivelValue] || 0) + 1;
      
      // Desglose de Unidades Operativas (Columna P)
      const unidadValue = row[idx.unidadOperativa] ? String(row[idx.unidadOperativa]).trim() : 'Sin especificar';
      if (!unidadesDesglose[unidadValue]) {
        unidadesDesglose[unidadValue] = {
          centros: 0,
          instituciones: []
        };
      }
      unidadesDesglose[unidadValue].centros++;
      
      // Agregar institución única a la unidad operativa
      const institucion = row[idx.institucion] ? String(row[idx.institucion]).trim() : 'Sin especificar';
      if (!unidadesDesglose[unidadValue].instituciones.includes(institucion)) {
        unidadesDesglose[unidadValue].instituciones.push(institucion);
      }
    }

    // Debug - mostrar resultados
    Logger.log('=== RESULTADOS CONSULTA obtenerInfoDashboardInicio ===');
    Logger.log('Total Centros: ' + totalCentros);
    Logger.log('Total Matrícula: ' + totalMatricula);
    Logger.log('Total Docentes: ' + totalDocentes);
    Logger.log('Total Administrativos: ' + totalAdministrativos);
    Logger.log('Unidades Operativas encontradas: ' + JSON.stringify(Object.keys(unidadesDesglose)));
    Logger.log('Niveles encontrados: ' + JSON.stringify(Object.keys(nivelesDesglose)));

    return {
      success: true,
      indicadores: {
        totalCentros,
        totalMatricula,
        totalDocentes,
        totalAdministrativos,
        totalPersonal: totalDocentes + totalAdministrativos,
        nivelesDesglose,
        unidadesDesglose
      }
    };
  } catch (error) {
    Logger.log('❌ Error en obtenerInfoDashboardInicio: ' + error.toString());
    return { success: false, message: error.toString() };
  }
}

function obtenerSheet() {
  try {
    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    let sheet = spreadsheet.getSheetByName(SHEET_LISTADO_GENERAL);
    if (sheet) {
      Logger.log('✓ Sheet LISTADO_GENERAL encontrada');
      return sheet;
    }
    
    sheet = spreadsheet.getSheetByName(SHEET_COGESTION);
    if (sheet) {
      Logger.log('✓ Sheet COGESTION encontrada');
      return sheet;
    }
    
    const sheets = spreadsheet.getSheets();
    if (sheets && sheets.length > 0) {
      Logger.log('✓ Usando primera sheet disponible');
      return sheets[0];
    }
    
    Logger.log('❌ ERROR: No se encontró ninguna sheet');
    return null;
  } catch (error) {
    Logger.log('❌ ERROR in obtenerSheet: ' + error.toString());
    return null;
  }
}

function normalizarValor(val) {
  if (!val) return '';
  return String(val).toLowerCase().trim().replace(/\s+/g, ' ');
}

function getColIndexes(headers) {
  const indexes = {};
  for (let i = 0; i < headers.length; i++) {
    const h = String(headers[i]).toLowerCase().trim();
    if (h.includes('regional')) indexes.regional = i;
    else if (h.includes('distrito')) indexes.distrito = i;
    else if (h.includes('codigo') && h.includes('centro')) indexes.codigoCentro = i;
    else if (h.includes('centro') && h.includes('educativo')) indexes.centroEducativo = i;
    else if (h.includes('firma')) indexes.firmaConvenio = i;
    else if (h.includes('vencimiento')) indexes.vencimientoConvenio = i;
    else if (h.includes('matricula') || h.includes('matrícula')) indexes.matriculaTotal = i;
    else if (h.includes('codigo') && h.includes('plantel')) indexes.codigoPlantel = i;
    else if (h.includes('docente') && (h.includes('cantidad') || h.includes('nomina') || h.includes('nómina'))) indexes.docentesQuantity = i;
    else if (h.includes('administrativ') && (h.includes('cantidad') || h.includes('nomina') || h.includes('nómina'))) indexes.adminQuantity = i;
    else if (h.includes('nomina') && h.includes('docente')) indexes.docentesQuantity = i;
    else if (h.includes('nomina') && h.includes('admin')) indexes.adminQuantity = i;
    else if (h.includes('deficit') || h.includes('déficit')) indexes.deficit = i;
    else if (h.includes('superavit')) indexes.superavit = i;
    else if (h.includes('tanda')) indexes.tanda = i;
    else if (h.includes('convenio') && h.includes('numero')) indexes.numeroConvenio = i;
    else if (h.includes('unidad') && h.includes('operativa')) indexes.unidadOperativa = i;
    else if (h.includes('institucion') || h.includes('institución')) indexes.institucion = i;
    else if (h.includes('nivel')) indexes.niveles = i;
    else if (h.includes('situacion') || h.includes('situación')) indexes.situacion = i;
    else if (h.includes('status') || h.includes('estado')) indexes.status = i;
  }
  
  // Valores por defecto basados en estructura estándar
  if (indexes.regional === undefined) indexes.regional = 1; // Columna B
  if (indexes.distrito === undefined) indexes.distrito = 2; // Columna C
  if (indexes.codigoCentro === undefined) indexes.codigoCentro = 0; // Columna A
  if (indexes.centroEducativo === undefined) indexes.centroEducativo = 3; // Columna D
  if (indexes.firmaConvenio === undefined) indexes.firmaConvenio = 4; // Columna E
  if (indexes.vencimientoConvenio === undefined) indexes.vencimientoConvenio = 5; // Columna F
  if (indexes.matriculaTotal === undefined) indexes.matriculaTotal = 6; // Columna G
  if (indexes.codigoPlantel === undefined) indexes.codigoPlantel = 7; // Columna H
  if (indexes.docentesQuantity === undefined) indexes.docentesQuantity = 8; // Columna I
  if (indexes.adminQuantity === undefined) indexes.adminQuantity = 9; // Columna J
  if (indexes.deficit === undefined) indexes.deficit = 10; // Columna K
  if (indexes.tanda === undefined) indexes.tanda = 11; // Columna L
  if (indexes.unidadOperativa === undefined) indexes.unidadOperativa = 12; // Columna M
  if (indexes.niveles === undefined) indexes.niveles = 13; // Columna N
  if (indexes.situacion === undefined) indexes.situacion = 14; // Columna O
  if (indexes.status === undefined) indexes.status = 15; // Columna P
  
  // Debug logging
  Logger.log('=== ÍNDICES DETECTADOS ===');
  Logger.log('Total headers: ' + headers.length);
  Logger.log('Headers encontrados: ' + Object.keys(indexes).join(', '));
  Logger.log('codigoCentro: ' + indexes.codigoCentro + ' (' + (headers[indexes.codigoCentro] || 'N/A') + ')');
  Logger.log('matriculaTotal: ' + indexes.matriculaTotal + ' (' + (headers[indexes.matriculaTotal] || 'N/A') + ')');
  Logger.log('docentesQuantity: ' + indexes.docentesQuantity + ' (' + (headers[indexes.docentesQuantity] || 'N/A') + ')');
  Logger.log('adminQuantity: ' + indexes.adminQuantity + ' (' + (headers[indexes.adminQuantity] || 'N/A') + ')');
  Logger.log('unidadOperativa: ' + indexes.unidadOperativa + ' (' + (headers[indexes.unidadOperativa] || 'N/A') + ')');
  Logger.log('institucion: ' + indexes.institucion + ' (' + (headers[indexes.institucion] || 'N/A') + ')');
  Logger.log('niveles: ' + indexes.niveles + ' (' + (headers[indexes.niveles] || 'N/A') + ')');
  
  return indexes;
}

function obtenerTodosLosConvenios() {
  try {
    const sheet = obtenerSheet();
    const data = sheet.getDataRange().getValues();
    
    if (data.length < HEADER_ROW) {
      return { success: false, message: 'No data found', data: [] };
    }
    
    const headers = data[HEADER_ROW - 1];
    const resultado = [];
    
    for (let i = HEADER_ROW; i < data.length; i++) {
      const row = data[i];
      if (!row.some(v => v !== '' && v !== null)) continue;
      
      const obj = {};
      for (let j = 0; j < headers.length; j++) {
        const headerName = headers[j] ? String(headers[j]).trim() : '';
        if (headerName) obj[headerName] = row[j];
      }
      
      if (Object.keys(obj).length > 0) resultado.push(obj);
    }
    
    return { success: true, data: resultado, total: resultado.length };
  } catch (error) {
    Logger.log('Error in obtenerTodosLosConvenios: ' + error.toString());
    return { success: false, message: 'Error: ' + error.toString(), data: [] };
  }
}

function obtenerRegionales() {
  try {
    const sheet = obtenerSheet();
    const data = sheet.getDataRange().getValues();
    
    if (data.length < HEADER_ROW) {
      return { success: false, data: [], message: 'No headers' };
    }
    
    const headers = data[HEADER_ROW - 1];
    const idx = getColIndexes(headers);
    const colR = idx.regional !== undefined ? idx.regional : 0;
    
    const regionales = new Set();
    for (let i = HEADER_ROW; i < data.length; i++) {
      const row = data[i];
      if (!row.some(v => v !== '' && v !== null)) continue;
      
      const val = row[colR];
      if (val && val !== '') {
        const normalized = String(val).trim();
        if (normalized) regionales.add(normalized);
      }
    }
    
    return { success: true, data: Array.from(regionales).sort(), count: regionales.size };
  } catch (error) {
    Logger.log('Error in obtenerRegionales: ' + error.toString());
    return { success: false, data: [], message: 'Error: ' + error.toString() };
  }
}

function obtenerDistritosPorRegional(regional) {
  try {
    const sheet = obtenerSheet();
    const data = sheet.getDataRange().getValues();
    
    if (data.length < HEADER_ROW) {
      return { success: false, data: [], message: 'No headers' };
    }
    
    const headers = data[HEADER_ROW - 1];
    const idx = getColIndexes(headers);
    const colR = idx.regional !== undefined ? idx.regional : 0;
    const colD = idx.distrito !== undefined ? idx.distrito : 1;
    
    const distritos = new Set();
    const regionalNorm = normalizarValor(regional);
    
    for (let i = HEADER_ROW; i < data.length; i++) {
      const row = data[i];
      if (!row.some(v => v !== '' && v !== null)) continue;
      
      const rowRegional = normalizarValor(row[colR]);
      if (regionalNorm && rowRegional !== regionalNorm) continue;
      
      const val = row[colD];
      if (val && val !== '') {
        const normalized = String(val).trim();
        if (normalized) distritos.add(normalized);
      }
    }
    
    return { success: true, data: Array.from(distritos).sort(), count: distritos.size };
  } catch (error) {
    Logger.log('Error in obtenerDistritosPorRegional: ' + error.toString());
    return { success: false, data: [], message: 'Error: ' + error.toString() };
  }
}

function obtenerCentrosPorDistrito(regional, distrito) {
  try {
    const sheet = obtenerSheet();
    const data = sheet.getDataRange().getValues();
    
    if (data.length < HEADER_ROW) {
      return { success: false, data: [], message: 'No headers' };
    }
    
    const headers = data[HEADER_ROW - 1];
    const idx = getColIndexes(headers);
    const colR = idx.regional !== undefined ? idx.regional : 0;
    const colD = idx.distrito !== undefined ? idx.distrito : 1;
    const colC = idx.centroEducativo !== undefined ? idx.centroEducativo : 3;
    
    const centros = new Set();
    const regionalNorm = normalizarValor(regional);
    const distritoNorm = normalizarValor(distrito);
    
    for (let i = HEADER_ROW; i < data.length; i++) {
      const row = data[i];
      if (!row.some(v => v !== '' && v !== null)) continue;
      
      const rowRegional = normalizarValor(row[colR]);
      if (regionalNorm && rowRegional !== regionalNorm) continue;
      
      const rowDistrito = normalizarValor(row[colD]);
      if (distritoNorm && rowDistrito !== distritoNorm) continue;
      
      const val = row[colC];
      if (val && val !== '') {
        const normalized = String(val).trim();
        if (normalized) centros.add(normalized);
      }
    }
    
    return { success: true, data: Array.from(centros).sort(), count: centros.size };
  } catch (error) {
    Logger.log('Error in obtenerCentrosPorDistrito: ' + error.toString());
    return { success: false, data: [], message: 'Error: ' + error.toString() };
  }
}

function obtenerDatosConFiltros(regional, distrito, centro) {
  try {
    Logger.log('>>> obtenerDatosConFiltros START - params: r=' + regional + ', d=' + distrito + ', c=' + centro);
    
    // STEP 1: Get sheet
    const sheet = obtenerSheet();
    Logger.log('>>> STEP 1 - Sheet: ' + (sheet ? 'OK' : 'FAIL'));
    if (!sheet) {
      Logger.log('>>> ERROR: No sheet');
      return { success: false, headersJSON: '[]', dataJSON: '[]', message: 'No sheet' };
    }
    
    // STEP 2: Get dimensions
    const lastRow = sheet.getLastRow();
    const lastCol = sheet.getLastColumn();
    Logger.log('>>> STEP 2 - Dimensions: ' + lastRow + 'x' + lastCol);
    
    if (lastRow < HEADER_ROW) {
      Logger.log('>>> ERROR: Not enough rows');
      return { success: true, headersJSON: '[]', dataJSON: '[]', total: 0 };
    }
    
    // STEP 3: Read all data
    const data = sheet.getRange(1, 1, lastRow, lastCol).getValues();
    Logger.log('>>> STEP 3 - Data read: ' + data.length + ' rows');
    
    // STEP 4: Extract headers
    const headerRowIndex = HEADER_ROW - 1;
    const headers = data[headerRowIndex];
    Logger.log('>>> STEP 4 - Headers: ' + headers.length + ' cols');
    
    // STEP 5: Detect columns
    let colR = 0, colD = 1, colCodigo = 2, colC = 3, colDoc = 8, colAdm = 9;
    for (let i = 0; i < headers.length; i++) {
      const h = String(headers[i] || '').toLowerCase().trim();
      Logger.log('Col ' + i + ': "' + h + '"');
      
      if (h.includes('regional')) {
        colR = i;
        Logger.log('  -> REGIONAL found at index ' + i);
      }
      if (h.includes('distrito') && !h.includes('educativo')) {
        colD = i;
        Logger.log('  -> DISTRITO found at index ' + i);
      }
      if (h.includes('código') && h.includes('centro') && !h.includes('educativo')) {
        colCodigo = i;
        Logger.log('  -> CÓDIGO CENTRO found at index ' + i);
      }
      if (h.includes('centro') && h.includes('educativo')) {
        colC = i;
        Logger.log('  -> CENTRO EDUCATIVO found at index ' + i);
      }
      if (h.includes('docente') && !h.includes('cantidad')) {
        colDoc = i;
        Logger.log('  -> DOCENTES found at index ' + i);
      }
      if (h.includes('admin') && !h.includes('docente') && !h.includes('cantidad')) {
        colAdm = i;
        Logger.log('  -> ADMIN found at index ' + i);
      }
    }
    Logger.log('>>> STEP 5 - Final Columns: R=' + colR + ', D=' + colD + ', Codigo=' + colCodigo + ', Centro=' + colC + ', Doc=' + colDoc + ', Adm=' + colAdm);
    
    // STEP 6: Filter data
    const resultado = [];
    let rowsProcessed = 0, rowsMatched = 0;
    
    Logger.log('>>> STEP 6 - Starting filter loop from row ' + (headerRowIndex + 1));
    
    for (let i = headerRowIndex + 1; i < data.length; i++) {
      const row = data[i];
      
      // Must have data
      let hasData = false;
      for (let j = 0; j < Math.min(5, row.length); j++) {
        if (row[j] !== '' && row[j] !== null && row[j] !== undefined) {
          hasData = true;
          break;
        }
      }
      if (!hasData) continue;
      
      rowsProcessed++;
      
      // Apply filters
      const rVal = row[colR] ? String(row[colR]).trim() : '';
      const dVal = row[colD] ? String(row[colD]).trim() : '';
      
      if (regional && rVal !== regional) continue;
      if (distrito && dVal !== distrito) continue;
      
      // Center filter
      if (centro) {
        const cVal = row[colCodigo] ? String(row[colCodigo]).trim() : '';
        const cNameVal = row[colC] ? String(row[colC]).trim() : '';
        
        let centerMatches = false;
        if (cVal === centro || cNameVal === centro || cVal.includes(centro) || cNameVal.includes(centro)) {
          centerMatches = true;
        }
        if (!centerMatches) continue;
      }
      
      rowsMatched++;
      
      // Build row
      const rowOut = [];
      for (let j = 0; j < headers.length; j++) {
        rowOut.push(row[j] || '');
      }
      
      // Add budgets
      const doc = parseFloat(row[colDoc]) || 0;
      const adm = parseFloat(row[colAdm]) || 0;
      rowOut.push(doc * 25000);
      rowOut.push(adm * 20000);
      rowOut.push((doc * 25000) + (adm * 20000));
      
      resultado.push(rowOut);
    }
    
    Logger.log('>>> STEP 6 - Filter complete: processed=' + rowsProcessed + ', matched=' + rowsMatched);
    
    // STEP 7: Build response
    const headersOut = headers.slice();
    headersOut.push('Presupuesto Docente');
    headersOut.push('Presupuesto Admin');
    headersOut.push('Presupuesto Total');
    
    // Create response with explicit serialization
    const responseData = {
      success: true,
      total: resultado.length,
      headerCount: headersOut.length,
      headersJSON: JSON.stringify(headersOut),
      dataJSON: JSON.stringify(resultado)
    };
    
    Logger.log('>>> STEP 7 - Response ready: success=true, total=' + resultado.length + ', headers=' + headersOut.length);
    Logger.log('>>> Response structure: ' + JSON.stringify({success: true, total: resultado.length, headerCount: headersOut.length}));
    Logger.log('>>> obtenerDatosConFiltros COMPLETE');
    
    return responseData;
    
  } catch (error) {
    Logger.log('!!! ERROR in obtenerDatosConFiltros: ' + error.toString());
    Logger.log('!!! Stack trace: ' + error.stack);
    return { success: false, headersJSON: '[]', dataJSON: '[]', total: 0, message: error.toString() };
  }
}

// ==================== FUNCIÓN PARA CALCULAR INDICADORES ====================

function calcularIndicadoresCongestion(regional, distrito, centro) {
  try {
    const sheet = obtenerSheet();
    const data = sheet.getDataRange().getValues();
    
    if (data.length < HEADER_ROW) {
      return { success: false, indicadores: {} };
    }
    
    const headerRowIndex = HEADER_ROW - 1;
    const headers = data[headerRowIndex];
    const idx = getColIndexes(headers);
    
    let colR = idx.regional || 0;
    let colD = idx.distrito || 1;
    let colC = idx.centroEducativo || 3; // COLUMNA D (índice 3)
    let colMatricula = idx.matriculaTotal || 6;
    let colDocentes = idx.docentesQuantity || 7;
    let colAdmin = idx.adminQuantity || 8;
    
    const regionalNorm = normalizarValor(regional);
    const distritoNorm = normalizarValor(distrito);
    const centroNorm = normalizarValor(centro);
    
    let totalCentros = 0;
    let totalMatricula = 0;
    let totalDocentes = 0;
    let totalAdmin = 0;
    
    for (let i = headerRowIndex + 1; i < data.length; i++) {
      const row = data[i];
      
      if (!row.some(v => v !== '' && v !== null)) continue;
      
      const rowRegional = normalizarValor(row[colR] || '');
      const rowDistrito = normalizarValor(row[colD] || '');
      const rowCentro = normalizarValor(row[colC] || '');
      
      if (regionalNorm && rowRegional !== regionalNorm) continue;
      if (distritoNorm && rowDistrito !== distritoNorm) continue;
      if (centroNorm && rowCentro !== centroNorm) continue;
      
      totalCentros++;
      totalMatricula += parseFloat(row[colMatricula] || 0) || 0;
      totalDocentes += parseFloat(row[colDocentes] || 0) || 0;
      totalAdmin += parseFloat(row[colAdmin] || 0) || 0;
    }
    
    // Calcular déficit: (Matrícula / 30) - Docentes
    const docentesNecesarios = Math.ceil(totalMatricula / 30);
    const deficit = Math.max(0, docentesNecesarios - totalDocentes);
    
    // Calcular presupuestos (valores por defecto - se puede personalizar)
    const presupuestoPorDocente = 25000;
    const presupuestoPorAdmin = 20000;
    const presupuestoDocente = totalDocentes * presupuestoPorDocente;
    const presupuestoAdmin = totalAdmin * presupuestoPorAdmin;
    
    return {
      success: true,
      indicadores: {
        totalCentros: totalCentros,
        totalMatricula: Math.round(totalMatricula * 100) / 100,
        totalDocentes: Math.round(totalDocentes * 100) / 100,
        totalAdmin: Math.round(totalAdmin * 100) / 100,
        totalPersonal: Math.round((totalDocentes + totalAdmin) * 100) / 100,
        deficit: Math.round(deficit * 100) / 100,
        presupuestoDocente: Math.round(presupuestoDocente * 100) / 100,
        presupuestoAdmin: Math.round(presupuestoAdmin * 100) / 100,
        presupuestoTotal: Math.round((presupuestoDocente + presupuestoAdmin) * 100) / 100
      }
    };
  } catch (error) {
    Logger.log('Error in calcularIndicadoresCongestion: ' + error.toString());
    return { success: false, message: error.toString(), indicadores: {} };
  }
}

// ==================== FUNCIÓN PARA OBTENER DATOS DE FILTROS ====================

function obtenerDatosFiltroBusqueda(regional, distrito) {
  try {
    const sheet = obtenerSheet();
    const data = sheet.getDataRange().getValues();
    
    if (data.length < HEADER_ROW) {
      return { success: false, regionales: [], distritos: [], centros: [] };
    }
    
    const headers = data[HEADER_ROW - 1];
    const idx = getColIndexes(headers);
    
    let colR = idx.regional !== undefined ? idx.regional : 0;
    let colD = idx.distrito !== undefined ? idx.distrito : 1;
    let colC = idx.centroEducativo !== undefined ? idx.centroEducativo : 3;
    
    const regionales = new Set();
    const distritos = new Set();
    const centros = new Set();
    
    const regionalNorm = normalizarValor(regional);
    const distritoNorm = normalizarValor(distrito);
    
    for (let i = HEADER_ROW; i < data.length; i++) {
      const row = data[i];
      if (!row.some(v => v !== '' && v !== null)) continue;
      
      const valR = String(row[colR] || '').trim();
      if (valR) regionales.add(valR);
      
      const rowRegional = normalizarValor(row[colR] || '');
      if (regionalNorm && rowRegional !== regionalNorm) continue;
      
      const valD = String(row[colD] || '').trim();
      if (valD) distritos.add(valD);
      
      if (distritoNorm && normalizarValor(row[colD] || '') !== distritoNorm) continue;
      
      const valC = String(row[colC] || '').trim();
      if (valC) centros.add(valC);
    }
    
    return {
      success: true,
      regionales: Array.from(regionales).sort(),
      distritos: Array.from(distritos).sort(),
      centros: Array.from(centros).sort()
    };
  } catch (error) {
    Logger.log('Error in obtenerDatosFiltroBusqueda: ' + error.toString());
    return { success: false, regionales: [], distritos: [], centros: [], message: error.toString() };
  }
}
