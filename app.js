/**
 * Clasificación de Compromiso de Clientes
 * ========================================
 * Lógica de la aplicación web interactiva.
 */

// ─── Datos iniciales ────────────────────────────────────────
const datosIniciales = [
    { id: "CLI-001", duracion: 250, clics: 12 },
    { id: "CLI-002", duracion: 45,  clics: 2  },
    { id: "CLI-003", duracion: 120, clics: 5  },
    { id: "CLI-004", duracion: 30,  clics: 10 },
    { id: "CLI-005", duracion: 200, clics: 9  },
    { id: "CLI-006", duracion: 90,  clics: 1  },
    { id: "CLI-007", duracion: 150, clics: 7  },
    { id: "CLI-008", duracion: 300, clics: 15 },
];

let clientes = [];

// ─── Función de clasificación (misma lógica que Python) ─────
function clasificarCompromiso(duracion, clics) {
    if (duracion > 180 && clics > 8) {
        return "Alto";
    } else if (duracion < 60 || clics < 3) {
        return "Bajo";
    } else {
        return "Medio";
    }
}

// ─── Renderizar tabla ───────────────────────────────────────
function renderTable() {
    const tbody = document.getElementById("table-body");
    tbody.innerHTML = "";

    clientes.forEach((cliente, index) => {
        const clasificacion = clasificarCompromiso(cliente.duracion, cliente.clics);
        const tr = document.createElement("tr");
        tr.style.animationDelay = `${index * 0.05}s`;

        const badgeClass = `badge-${clasificacion.toLowerCase()}`;

        tr.innerHTML = `
            <td>${index + 1}</td>
            <td class="td-id">${cliente.id}</td>
            <td>${cliente.duracion.toLocaleString()}s</td>
            <td>${cliente.clics}</td>
            <td><span class="td-badge ${badgeClass}">${clasificacion}</span></td>
            <td><button class="btn-delete" onclick="deleteClient(${index})">Eliminar</button></td>
        `;

        tbody.appendChild(tr);
    });

    updateStats();
}

// ─── Actualizar estadísticas ────────────────────────────────
function updateStats() {
    const clasificaciones = clientes.map(c => clasificarCompromiso(c.duracion, c.clics));
    const alto = clasificaciones.filter(c => c === "Alto").length;
    const medio = clasificaciones.filter(c => c === "Medio").length;
    const bajo = clasificaciones.filter(c => c === "Bajo").length;
    const total = clientes.length;

    animateNumber("stat-alto", alto);
    animateNumber("stat-medio", medio);
    animateNumber("stat-bajo", bajo);
    animateNumber("stat-total", total);
}

// ─── Animación de números ───────────────────────────────────
function animateNumber(elementId, target) {
    const el = document.getElementById(elementId);
    const current = parseInt(el.textContent) || 0;

    if (current === target) return;

    const duration = 400;
    const startTime = performance.now();

    function step(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = Math.round(current + (target - current) * eased);

        el.textContent = value;

        if (progress < 1) {
            requestAnimationFrame(step);
        }
    }

    requestAnimationFrame(step);
}

// ─── Agregar cliente ────────────────────────────────────────
function addClient(id, duracion, clics) {
    clientes.push({ id, duracion, clics });
    renderTable();
    showToast(`✅ Cliente ${id} agregado — ${clasificarCompromiso(duracion, clics)}`);
}

// ─── Eliminar cliente ───────────────────────────────────────
function deleteClient(index) {
    const id = clientes[index].id;
    clientes.splice(index, 1);
    renderTable();
    showToast(`🗑️ Cliente ${id} eliminado`);
}

// ─── Reiniciar datos ────────────────────────────────────────
function resetData() {
    clientes = JSON.parse(JSON.stringify(datosIniciales));
    renderTable();
    showToast("🔄 Datos reiniciados a valores originales");
}

// ─── Toast notification ─────────────────────────────────────
function showToast(message) {
    const existing = document.querySelector(".toast");
    if (existing) existing.remove();

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => toast.remove(), 3000);
}

// ─── Copiar código ──────────────────────────────────────────
function copyCode() {
    const code = document.querySelector(".code-block code").textContent;
    navigator.clipboard.writeText(code).then(() => {
        const btn = document.getElementById("btn-copy");
        btn.textContent = "✓ Copiado";
        setTimeout(() => btn.textContent = "Copiar", 2000);
    });
}

// ─── Preview en tiempo real ─────────────────────────────────
function updatePreview() {
    const duracion = parseFloat(document.getElementById("input-duracion").value);
    const clics = parseFloat(document.getElementById("input-clics").value);
    const previewBox = document.getElementById("preview-box");
    const previewValue = document.getElementById("preview-value");

    if (isNaN(duracion) && isNaN(clics)) {
        previewBox.className = "preview-box";
        previewValue.textContent = "—";
        return;
    }

    const d = isNaN(duracion) ? 0 : duracion;
    const c = isNaN(clics) ? 0 : clics;
    const clasificacion = clasificarCompromiso(d, c);

    previewBox.className = `preview-box preview-${clasificacion.toLowerCase()}`;
    previewValue.textContent = clasificacion;
}

// ─── Partículas de fondo ────────────────────────────────────
function createParticles() {
    const container = document.getElementById("bg-particles");
    const colors = ["#6366f1", "#a855f7", "#10b981", "#f59e0b"];

    for (let i = 0; i < 20; i++) {
        const particle = document.createElement("div");
        particle.className = "particle";
        const size = Math.random() * 6 + 2;
        const color = colors[Math.floor(Math.random() * colors.length)];

        particle.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${Math.random() * 100}%;
            background: ${color};
            animation-duration: ${Math.random() * 15 + 10}s;
            animation-delay: ${Math.random() * 10}s;
        `;

        container.appendChild(particle);
    }
}

// ─── Inicialización ─────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
    // Crear partículas de fondo
    createParticles();

    // Cargar datos iniciales
    clientes = JSON.parse(JSON.stringify(datosIniciales));
    renderTable();

    // Form submit
    const form = document.getElementById("client-form");
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const id = document.getElementById("input-id").value.trim();
        const duracion = parseInt(document.getElementById("input-duracion").value);
        const clics = parseInt(document.getElementById("input-clics").value);

        if (!id || isNaN(duracion) || isNaN(clics)) return;

        addClient(id, duracion, clics);
        form.reset();
        updatePreview();
    });

    // Live preview
    document.getElementById("input-duracion").addEventListener("input", updatePreview);
    document.getElementById("input-clics").addEventListener("input", updatePreview);
});
