"""
Problema 1 - Clasificación de Nivel de Compromiso de Clientes
==============================================================
Una matriz almacena datos de sesiones de clientes con el formato:
[ID_Cliente, Duración (segundos), Eventos_Clics]

Se clasifica el nivel de compromiso según:
- Alto:  Duración > 180s Y Clics > 8
- Bajo:  Duración < 60s O Clics < 3
- Medio: Todos los demás casos
"""


def clasificar_compromiso(duracion, clics):
    """
    Clasifica el nivel de compromiso de un cliente
    basándose en la duración de su sesión y la cantidad de clics.

    Parámetros:
        duracion (int/float): Duración de la sesión en segundos.
        clics (int): Número de eventos de clic realizados.

    Retorna:
        str: "Alto", "Medio" o "Bajo" según las reglas de negocio.
    """
    if duracion > 180 and clics > 8:
        return "Alto"
    elif duracion < 60 or clics < 3:
        return "Bajo"
    else:
        return "Medio"


def generar_informe(datos_sesiones):
    """
    Genera un informe con la clasificación de compromiso
    de cada cliente en la matriz de datos.

    Parámetros:
        datos_sesiones (list): Matriz con filas [ID_Cliente, Duración, Clics].

    Retorna:
        list: Lista de diccionarios con id_cliente y clasificación.
    """
    informe = []
    for sesion in datos_sesiones:
        id_cliente = sesion[0]
        duracion = sesion[1]
        clics = sesion[2]
        clasificacion = clasificar_compromiso(duracion, clics)
        informe.append({
            "id_cliente": id_cliente,
            "duracion": duracion,
            "clics": clics,
            "clasificacion": clasificacion
        })
    return informe


def imprimir_informe(informe):
    """
    Imprime el informe de clasificación en formato de tabla.
    """
    print("=" * 60)
    print("  INFORME DE CLASIFICACIÓN DE COMPROMISO DE CLIENTES")
    print("=" * 60)
    print(f"{'ID Cliente':<15}{'Duración (s)':<15}{'Clics':<10}{'Clasificación':<15}")
    print("-" * 60)
    for registro in informe:
        print(
            f"{registro['id_cliente']:<15}"
            f"{registro['duracion']:<15}"
            f"{registro['clics']:<10}"
            f"{registro['clasificacion']:<15}"
        )
    print("-" * 60)

    # Resumen estadístico
    total = len(informe)
    altos = sum(1 for r in informe if r["clasificacion"] == "Alto")
    medios = sum(1 for r in informe if r["clasificacion"] == "Medio")
    bajos = sum(1 for r in informe if r["clasificacion"] == "Bajo")

    print(f"\n  Resumen: {total} sesiones analizadas")
    print(f"  - Alto:  {altos} ({altos/total*100:.1f}%)")
    print(f"  - Medio: {medios} ({medios/total*100:.1f}%)")
    print(f"  - Bajo:  {bajos} ({bajos/total*100:.1f}%)")
    print("=" * 60)


# ─── Datos iniciales (matriz con al menos 5 filas) ──────────────────
# Formato: [ID_Cliente, Duración_segundos, Eventos_Clics]
datos_sesiones = [
    ["CLI-001", 250, 12],   # Alto  → duración > 180 y clics > 8
    ["CLI-002", 45, 2],     # Bajo  → duración < 60  y clics < 3
    ["CLI-003", 120, 5],    # Medio → no cumple Alto ni Bajo
    ["CLI-004", 30, 10],    # Bajo  → duración < 60
    ["CLI-005", 200, 9],    # Alto  → duración > 180 y clics > 8
    ["CLI-006", 90, 1],     # Bajo  → clics < 3
    ["CLI-007", 150, 7],    # Medio → no cumple Alto ni Bajo
    ["CLI-008", 300, 15],   # Alto  → duración > 180 y clics > 8
]

# ─── Ejecución principal ────────────────────────────────────────────
if __name__ == "__main__":
    informe = generar_informe(datos_sesiones)
    imprimir_informe(informe)
