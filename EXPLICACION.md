# Problema 1 — Clasificación de Nivel de Compromiso de Clientes

## Descripción del Problema

Se tiene una **matriz** que almacena datos de sesiones de clientes con el formato:

```
[ID_Cliente, Duración (segundos), Eventos_Clics]
```

Se necesita evaluar el **nivel de compromiso** de cada sesión y generar un informe con la clasificación final.

---

## Reglas de Clasificación (Lógica de Negocio)

| Clasificación | Condición                              |
|---------------|----------------------------------------|
| **Alto**      | Duración > 180s **Y** Clics > 8       |
| **Bajo**      | Duración < 60s **O** Clics < 3        |
| **Medio**     | Todos los demás casos                  |

> **Nota:** El orden de evaluación importa. Primero se verifica si es "Alto", luego si es "Bajo", y si no cumple ninguna de las dos condiciones, se clasifica como "Medio".

---

## Explicación del Algoritmo

### 1. Estructura de datos
Se utiliza una **lista de listas** (matriz) donde cada fila contiene:
- `ID_Cliente`: Identificador único del cliente (ej: `"CLI-001"`)
- `Duración`: Tiempo de la sesión en segundos (ej: `250`)
- `Clics`: Número de eventos de clic (ej: `12`)

### 2. Función `clasificar_compromiso(duracion, clics)`
Esta es la función principal (módulo) que recibe la duración y los clics de una sesión y devuelve la clasificación:

```python
def clasificar_compromiso(duracion, clics):
    if duracion > 180 and clics > 8:
        return "Alto"
    elif duracion < 60 or clics < 3:
        return "Bajo"
    else:
        return "Medio"
```

**Flujo de decisión:**
1. Si la duración es **mayor a 180** segundos **Y** los clics son **más de 8** → `"Alto"`
2. Si la duración es **menor a 60** segundos **O** los clics son **menos de 3** → `"Bajo"`
3. En cualquier otro caso → `"Medio"`

### 3. Función `generar_informe(datos_sesiones)`
Recorre cada fila de la matriz, extrae los datos del cliente, llama a `clasificar_compromiso()` y construye una lista de resultados.

### 4. Función `imprimir_informe(informe)`
Formatea y muestra los resultados en una tabla legible por consola, incluyendo un resumen estadístico.

---

## Instrucciones para Ejecutar en Local

### Prerrequisitos
- Tener **Python 3.x** instalado. Verificar con:
  ```bash
  python --version
  ```

### Pasos

1. **Abrir una terminal** (CMD, PowerShell o terminal de VS Code)

2. **Navegar al directorio del proyecto:**
   ```bash
   cd "C:\Users\MIGUEL ANGEL\Desktop\fase5\fase5-evaluacionfinal"
   ```

3. **Ejecutar el script:**
   ```bash
   python clasificacion_compromiso.py
   ```

---

## Ejemplo de Salida Esperada

```
============================================================
  INFORME DE CLASIFICACIÓN DE COMPROMISO DE CLIENTES
============================================================
ID Cliente     Duración (s)   Clics     Clasificación  
------------------------------------------------------------
CLI-001        250            12        Alto           
CLI-002        45             2         Bajo           
CLI-003        120            5         Medio          
CLI-004        30             10        Bajo           
CLI-005        200            9         Alto           
CLI-006        90             1         Bajo           
CLI-007        150            7         Medio          
CLI-008        300            15        Alto           
------------------------------------------------------------

  Resumen: 8 sesiones analizadas
  - Alto:  3 (37.5%)
  - Medio: 2 (25.0%)
  - Bajo:  3 (37.5%)
============================================================
```

---

## Aplicación Web

Además del script de consola, se incluye una **aplicación web** en la raíz del repositorio (HTML/CSS/JS puro), que permite:

- Visualizar la tabla de clasificación de clientes
- Agregar nuevos clientes y ver su clasificación en tiempo real
- Desplegar automáticamente en **Vercel**

### Ejecutar la web en local

```bash
cd "C:\Users\MIGUEL ANGEL\Desktop\fase5\fase5-evaluacionfinal"
python -m http.server 8080
```
Luego abre `http://localhost:8080` en tu navegador.

### Despliegue en Vercel (automático)

1. Subir los cambios a un repositorio de **GitHub**
2. Ir a [vercel.com](https://vercel.com) e iniciar sesión
3. Hacer clic en **"New Project"** → Importar el repositorio
4. Hacer clic en **Deploy** (no se necesita configurar nada adicional, el `vercel.json` ya está incluido)
