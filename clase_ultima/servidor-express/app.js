const express = require('express');
const app = express();
const PORT = 3000;

// Middleware para interpretar JSON y datos de formularios
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Base de datos en memoria (actividades por fecha)
const actividades = {};

// Ruta raíz: muestra el calendario y las actividades
app.get('/', (req, res) => {
  // Obtener mes y año actuales (desde query params o por defecto)
  const hoy = new Date();
  const mes = parseInt(req.query.mes) || hoy.getMonth();
  const año = parseInt(req.query.año) || hoy.getFullYear();

  // Generar el HTML con el calendario
  const html = generarCalendarioHTML(mes, año, actividades);
  res.send(html);
});

// Endpoint para agregar actividad (vía POST)
app.post('/actividad', (req, res) => {
  const { fecha, actividad } = req.body;
  if (!fecha || !actividad) {
    return res.status(400).json({ error: 'Faltan datos' });
  }
  if (!actividades[fecha]) {
    actividades[fecha] = [];
  }
  actividades[fecha].push(actividad);
  res.json({ mensaje: 'Actividad agregada', fecha, actividad });
});

// Endpoint para obtener actividades de una fecha (vía GET)
app.get('/actividades/:fecha', (req, res) => {
  const fecha = req.params.fecha;
  const lista = actividades[fecha] || [];
  res.json({ fecha, actividades: lista });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
});

// ---------- FUNCIÓN PARA GENERAR EL HTML DEL CALENDARIO ----------
function generarCalendarioHTML(mes, año, actividades) {
  const meses = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
  const nombreMes = meses[mes];
  const primerDia = new Date(año, mes, 1).getDay(); // 0=domingo
  const diasEnMes = new Date(año, mes + 1, 0).getDate();

  // Navegación entre meses
  const mesAnterior = mes === 0 ? 11 : mes - 1;
  const añoAnterior = mes === 0 ? año - 1 : año;
  const mesSiguiente = mes === 11 ? 0 : mes + 1;
  const añoSiguiente = mes === 11 ? año + 1 : año;

  let diasHTML = '';
  // Celdas vacías hasta el primer día
  for (let i = 0; i < primerDia; i++) {
    diasHTML += `<div class="dia vacio"></div>`;
  }
  // Días del mes
  for (let d = 1; d <= diasEnMes; d++) {
    const fecha = `${año}-${String(mes+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
    const tieneActividad = actividades[fecha] && actividades[fecha].length > 0;
    const actividadesDia = actividades[fecha] || [];
    const listaActividades = actividadesDia.map(a => `<li>${a}</li>`).join('');
    diasHTML += `
      <div class="dia ${tieneActividad ? 'con-actividad' : ''}" data-fecha="${fecha}">
        <span class="numero">${d}</span>
        <div class="actividades">
          <ul>${listaActividades}</ul>
          <button class="btn-agregar" data-fecha="${fecha}">+</button>
        </div>
      </div>
    `;
  }

  return `
  <!DOCTYPE html>
  <html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Calendario - Express</title>
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      body {
        font-family: 'Segoe UI', Arial, sans-serif;
        background: #007bff; /* Color de fondo */
        min-height: 100vh;
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 20px;
      }
      .contenedor {
        background: rgba(255,255,255,0.9);
        border-radius: 16px;
        padding: 25px 30px;
        max-width: 700px;
        width: 100%;
        box-shadow: 0 8px 20px rgba(0,0,0,0.2);
      }
      h1 {
        text-align: center;
        color: #1a202c;
        font-weight: 400;
        font-size: 1.8rem;
        margin-bottom: 10px;
      }
      .navegacion {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 20px;
      }
      .navegacion a {
        text-decoration: none;
        background: #007bff;
        color: white;
        padding: 8px 16px;
        border-radius: 8px;
        font-weight: 500;
        transition: background 0.2s;
      }
      .navegacion a:hover { background: #0056b3; }
      .navegacion span { font-size: 1.2rem; font-weight: 500; color: #2d3748; }
      .calendario {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        gap: 6px;
      }
      .nombre-dia {
        text-align: center;
        font-weight: 600;
        color: #4a5568;
        font-size: 0.8rem;
        padding: 8px 0;
        background: #e2e8f0;
        border-radius: 6px;
      }
      .dia {
        background: white;
        border-radius: 8px;
        padding: 8px 4px;
        min-height: 70px;
        box-shadow: 0 1px 4px rgba(0,0,0,0.05);
        display: flex;
        flex-direction: column;
        align-items: center;
        transition: 0.2s;
        border: 1px solid #e2e8f0;
      }
      .dia.vacio { background: transparent; box-shadow: none; border: none; }
      .dia .numero {
        font-weight: 500;
        color: #2d3748;
        font-size: 0.9rem;
      }
      .dia.con-actividad { border-color: #28a745; background: #f0fff4; }
      .actividades {
        font-size: 0.6rem;
        width: 100%;
        margin-top: 4px;
        text-align: center;
        max-height: 50px;
        overflow-y: auto;
      }
      .actividades ul {
        list-style: none;
        padding: 0;
        margin: 0;
      }
      .actividades ul li {
        background: #48bb78;
        color: white;
        border-radius: 4px;
        padding: 0 4px;
        margin-bottom: 2px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        font-size: 0.6rem;
      }
      .btn-agregar {
        background: #007bff;
        border: none;
        color: white;
        width: 20px;
        height: 20px;
        border-radius: 50%;
        font-size: 1rem;
        line-height: 1;
        cursor: pointer;
        margin-top: 2px;
        transition: 0.2s;
      }
      .btn-agregar:hover { background: #0056b3; transform: scale(1.1); }
      .modal {
        display: none;
        position: fixed;
        top: 0; left: 0;
        width: 100%; height: 100%;
        background: rgba(0,0,0,0.5);
        justify-content: center;
        align-items: center;
      }
      .modal.activo { display: flex; }
      .modal-contenido {
        background: white;
        padding: 30px;
        border-radius: 16px;
        max-width: 400px;
        width: 100%;
        text-align: center;
      }
      .modal-contenido h2 { margin-bottom: 15px; color: #2d3748; }
      .modal-contenido input {
        width: 100%;
        padding: 10px;
        border: 1px solid #cbd5e0;
        border-radius: 8px;
        margin-bottom: 15px;
        font-size: 1rem;
      }
      .modal-contenido button {
        padding: 10px 20px;
        border: none;
        border-radius: 8px;
        font-weight: 500;
        cursor: pointer;
        transition: 0.2s;
      }
      .btn-guardar { background: #28a745; color: white; margin-right: 10px; }
      .btn-guardar:hover { background: #218838; }
      .btn-cancelar { background: #dc3545; color: white; }
      .btn-cancelar:hover { background: #c82333; }
      .footer {
        text-align: center;
        margin-top: 20px;
        font-size: 0.75rem;
        color: #718096;
      }
    </style>
  </head>
  <body>
    <div class="contenedor">
      <h1>📅 Calendario</h1>
      <div class="navegacion">
        <a href="?mes=${mesAnterior}&año=${añoAnterior}">◀</a>
        <span>${nombreMes} ${año}</span>
        <a href="?mes=${mesSiguiente}&año=${añoSiguiente}">▶</a>
      </div>
      <div class="calendario">
        <div class="nombre-dia">Dom</div>
        <div class="nombre-dia">Lun</div>
        <div class="nombre-dia">Mar</div>
        <div class="nombre-dia">Mié</div>
        <div class="nombre-dia">Jue</div>
        <div class="nombre-dia">Vie</div>
        <div class="nombre-dia">Sáb</div>
        ${diasHTML}
      </div>
      <div class="footer">Hecho con ❤️ para la clase 4</div>
    </div>

    <!-- Modal para agregar actividad -->
    <div id="modal" class="modal">
      <div class="modal-contenido">
        <h2>Agregar actividad</h2>
        <p><strong>Fecha:</strong> <span id="fecha-modal"></span></p>
        <input type="text" id="actividad-input" placeholder="Escribe la actividad..." />
        <div>
          <button class="btn-guardar" id="guardar-actividad">Guardar</button>
          <button class="btn-cancelar" id="cancelar-modal">Cancelar</button>
        </div>
      </div>
    </div>

    <script>
      // Manejo del modal
      const modal = document.getElementById('modal');
      const fechaSpan = document.getElementById('fecha-modal');
      const inputActividad = document.getElementById('actividad-input');
      let fechaSeleccionada = '';

      document.querySelectorAll('.btn-agregar').forEach(btn => {
        btn.addEventListener('click', function(e) {
          e.stopPropagation();
          fechaSeleccionada = this.dataset.fecha;
          fechaSpan.textContent = fechaSeleccionada;
          inputActividad.value = '';
          modal.classList.add('activo');
        });
      });

      document.getElementById('cancelar-modal').addEventListener('click', () => {
        modal.classList.remove('activo');
      });

      document.getElementById('guardar-actividad').addEventListener('click', async () => {
        const actividad = inputActividad.value.trim();
        if (!actividad) return alert('Escribe una actividad');

        const response = await fetch('/actividad', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ fecha: fechaSeleccionada, actividad })
        });

        if (response.ok) {
          // Recargar la página para ver el cambio
          window.location.reload();
        } else {
          alert('Error al guardar');
        }
      });

      // Cerrar modal al hacer clic fuera del contenido
      modal.addEventListener('click', function(e) {
        if (e.target === this) this.classList.remove('activo');
      });
    </script>
  </body>
  </html>
  `;
}