def clasificar_compromiso(duracion, clics):
    if duracion > 180 and clics > 8:
        return "Alto"
    elif duracion < 60 or clics < 3:
        return "Bajo"
    else:
        return "Medio"


def generar_informe(datos_sesiones):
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

    total = len(informe)
    altos = sum(1 for r in informe if r["clasificacion"] == "Alto")
    medios = sum(1 for r in informe if r["clasificacion"] == "Medio")
    bajos = sum(1 for r in informe if r["clasificacion"] == "Bajo")

    print(f"\n  Resumen: {total} sesiones analizadas")
    print(f"  - Alto:  {altos} ({altos/total*100:.1f}%)")
    print(f"  - Medio: {medios} ({medios/total*100:.1f}%)")
    print(f"  - Bajo:  {bajos} ({bajos/total*100:.1f}%)")
    print("=" * 60)


datos_sesiones = [
    ["CLI-001", 250, 12],
    ["CLI-002", 45, 2],
    ["CLI-003", 120, 5],
    ["CLI-004", 30, 10],
    ["CLI-005", 200, 9],
    ["CLI-006", 90, 1],
    ["CLI-007", 150, 7],
    ["CLI-008", 300, 15],
]

if __name__ == "__main__":
    informe = generar_informe(datos_sesiones)
    imprimir_informe(informe)
