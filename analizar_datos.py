import pandas as pd
import requests
import json
from datetime import datetime

# IDs de Google Sheets
SPREADSHEET_ID = '1LfAlWwcfJPMtpm521KtSST3KvRwl_h0AKykJ_sk9TI8'
GID_LISTADO_GENERAL = '1530554527'  # DATOS_CONVENIOS_CENTROS

# Descargar CSV directamente desde Google Sheets
def descargar_sheet_csv(sheet_id, gid):
    """Descarga un sheet específico como CSV desde Google Sheets"""
    url = f'https://docs.google.com/spreadsheets/d/{sheet_id}/export?format=csv&gid={gid}'
    print(f"📥 Descargando datos desde: {url}")
    response = requests.get(url)
    response.encoding = 'utf-8'
    
    if response.status_code == 200:
        print("✅ Descarga exitosa")
        return response.text
    else:
        print(f"❌ Error al descargar: {response.status_code}")
        return None

# Análisis completo del archivo
def analizar_datos_convenios():
    print("\n" + "="*80)
    print("🔍 ANÁLISIS COMPLETO - DATOS_CONVENIOS_CENTROS")
    print("="*80)
    
    # Descargar datos
    csv_data = descargar_sheet_csv(SPREADSHEET_ID, GID_LISTADO_GENERAL)
    
    if not csv_data:
        print("❌ No se pudieron descargar los datos")
        return
    
    # Cargar en pandas
    from io import StringIO
    df = pd.read_csv(StringIO(csv_data))
    
    print(f"\n📊 INFORMACIÓN GENERAL")
    print(f"{'='*80}")
    print(f"Filas totales: {len(df)}")
    print(f"Columnas totales: {len(df.columns)}")
    print(f"Fecha de análisis: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    
    # ========== ESTRUCTURA DE COLUMNAS ==========
    print(f"\n📋 ESTRUCTURA DE COLUMNAS")
    print(f"{'='*80}")
    print("\nColumnas encontradas:")
    for i, col in enumerate(df.columns, 1):
        print(f"  {i:2d}. {col}")
    
    # ========== ANÁLISIS DE DATOS ==========
    print(f"\n📈 ANÁLISIS DE DATOS POR COLUMNA")
    print(f"{'='*80}")
    
    analisis = []
    for col in df.columns:
        total_filas = len(df)
        valores_llenos = df[col].notna().sum()
        valores_vacios = df[col].isna().sum()
        porcentaje_lleno = (valores_llenos / total_filas * 100) if total_filas > 0 else 0
        
        # Obtener tipo de dato
        dtype = str(df[col].dtype)
        
        # Valores únicos
        valores_unicos = df[col].nunique()
        
        analisis.append({
            'Columna': col,
            'Tipo': dtype,
            'Total': total_filas,
            'Llenos': valores_llenos,
            'Vacíos': valores_vacios,
            '% Completo': f"{porcentaje_lleno:.1f}%",
            'Únicos': valores_unicos
        })
    
    analisis_df = pd.DataFrame(analisis)
    print(analisis_df.to_string(index=False))
    
    # ========== COLUMNAS VACÍAS O INCOMPLETAS ==========
    print(f"\n⚠️ COLUMNAS VACÍAS O INCOMPLETAS (< 100%)")
    print(f"{'='*80}")
    
    incompletas = [col for col in df.columns if df[col].notna().sum() < len(df)]
    
    if incompletas:
        for col in incompletas:
            vacios = df[col].isna().sum()
            porcentaje = (vacios / len(df) * 100)
            print(f"❌ {col}: {vacios} vacíos ({porcentaje:.1f}%)")
    else:
        print("✅ Todas las columnas están completas")
    
    # ========== ANÁLISIS POR FILTRO ==========
    print(f"\n🔍 ANÁLISIS POR FILTRO (REGIONAL)")
    print(f"{'='*80}")
    
    # Buscar columna de regional
    col_regional = None
    for col in df.columns:
        if 'regional' in col.lower():
            col_regional = col
            break
    
    if col_regional:
        regionales = df[col_regional].value_counts()
        print(f"\nRegionales encontradas: {len(regionales)}")
        print(regionales.to_string())
    else:
        print("❌ No se encontró columna de Regional")
    
    # ========== ANÁLISIS POR DISTRITO ==========
    print(f"\n🔍 ANÁLISIS POR FILTRO (DISTRITO)")
    print(f"{'='*80}")
    
    col_distrito = None
    for col in df.columns:
        if 'distrito' in col.lower():
            col_distrito = col
            break
    
    if col_distrito:
        distritos = df[col_distrito].value_counts()
        print(f"\nDistritos encontrados: {len(distritos)}")
        print(distritos.to_string())
    else:
        print("❌ No se encontró columna de Distrito")
    
    # ========== ANÁLISIS DE DATOS NUMÉRICOS ==========
    print(f"\n📊 ANÁLISIS ESTADÍSTICO DE DATOS NUMÉRICOS")
    print(f"{'='*80}")
    
    numeric_cols = df.select_dtypes(include=['number']).columns
    if len(numeric_cols) > 0:
        print("\nColumnas numéricas encontradas:")
        for col in numeric_cols:
            print(f"\n{col}:")
            print(f"  Total: {df[col].sum():.2f}")
            print(f"  Promedio: {df[col].mean():.2f}")
            print(f"  Máximo: {df[col].max():.2f}")
            print(f"  Mínimo: {df[col].min():.2f}")
    else:
        print("❌ No se encontraron columnas numéricas")
    
    # ========== VALIDACIÓN DE FILTROS ==========
    print(f"\n🎯 VALIDACIÓN DE FILTROS PARA LA PLATAFORMA")
    print(f"{'='*80}")
    
    requerimiento_filtros = {
        'Regional': col_regional,
        'Distrito': col_distrito,
        'Centro Educativo': None,
        'Nivel Educativo': None,
        'Modalidad': None,
        'Estado': None
    }
    
    for filtro, col in requerimiento_filtros.items():
        if col:
            print(f"✅ {filtro}: ENCONTRADO ({col})")
        else:
            # Buscar alternativas
            match_found = False
            for c in df.columns:
                if filtro.lower().replace(' ', '') in c.lower().replace(' ', ''):
                    print(f"✅ {filtro}: ENCONTRADO ({c})")
                    requerimiento_filtros[filtro] = c
                    match_found = True
                    break
            if not match_found:
                print(f"❌ {filtro}: NO ENCONTRADO")
    
    # ========== VALIDACIÓN DE GRÁFICOS ==========
    print(f"\n📊 VALIDACIÓN DE GRÁFICOS PARA LA PLATAFORMA")
    print(f"{'='*80}")
    
    graficos_requeridos = {
        'Distribución por Nivel Educativo': 'Necesita columna de Nivel',
        'Distribución por Modalidad': 'Necesita columna de Modalidad',
        'Presupuesto por Regional': 'Necesita columnas numéricas',
        'Matrícula por Regional': 'Necesita columna de Matrícula',
        'Personal (Docentes vs Admin)': 'Necesita columnas numéricas'
    }
    
    for grafico, requisito in graficos_requeridos.items():
        # Verificar si hay datos suficientes
        print(f"⏳ {grafico}: {requisito}")
    
    # ========== GENERAR REPORTE EXPORTABLE ==========
    print(f"\n💾 GENERANDO REPORTE JSON")
    print(f"{'='*80}")
    
    reporte = {
        'fecha_analisis': datetime.now().isoformat(),
        'total_filas': len(df),
        'total_columnas': len(df.columns),
        'columnas': list(df.columns),
        'columnas_incompletas': incompletas,
        'regionales_encontradas': int(len(regionales)) if col_regional else 0,
        'distritos_encontrados': int(len(distritos)) if col_distrito else 0,
        'filtros_validados': requerimiento_filtros,
        'primera_fila': df.iloc[0].to_dict() if len(df) > 0 else {},
        'ultima_fila': df.iloc[-1].to_dict() if len(df) > 0 else {}
    }
    
    # Guardar reporte
    with open('ANALISIS_DATOS_CONVENIOS.json', 'w', encoding='utf-8') as f:
        json.dump(reporte, f, ensure_ascii=False, indent=2, default=str)
    
    print("✅ Reporte guardado: ANALISIS_DATOS_CONVENIOS.json")
    
    # ========== MUESTRA DE DATOS ==========
    print(f"\n👀 MUESTRA DE DATOS (Primeras 5 filas)")
    print(f"{'='*80}")
    print(df.head().to_string())
    
    return df, reporte

if __name__ == '__main__':
    df, reporte = analizar_datos_convenios()
    
    print(f"\n{'='*80}")
    print("✅ ANÁLISIS COMPLETADO")
    print(f"{'='*80}\n")

