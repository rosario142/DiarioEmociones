
import { useState } from "react";
import "./App.css";

type Emotion = {
  emoji: string;
  name: string;
  color: string;
};

const emotions: Emotion[] = [
  { emoji: "😊", name: "Feliz", color: "#d9f7be" },
  { emoji: "😢", name: "Triste", color: "#dbeafe" },
  { emoji: "😡", name: "Enojado/a", color: "#fee2e2" },
  { emoji: "😰", name: "Ansioso/a", color: "#fef3c7" },
  { emoji: "😌", name: "En calma", color: "#d1fae5" },
  { emoji: "🥰", name: "Amado/a", color: "#fce7f3" },
];

function App() {
  const [fecha, setFecha] = useState(new Date());
  const [diaSeleccionado, setDiaSeleccionado] = useState(
    new Date().getDate(),
  );
  const [registros, setRegistros] = useState<
    Record<string, { emotion: Emotion; nota: string }>
  >(() => {
    try {
      return JSON.parse(localStorage.getItem("emociones") || "{}");
    } catch {
      return {};
    }
  });
  const [nota, setNota] = useState("");
  const [emocionElegida, setEmocionElegida] = useState<Emotion | null>(null);
  const [mensaje, setMensaje] = useState("");

  const anio = fecha.getFullYear();
  const mes = fecha.getMonth();
  const diasMes = new Date(anio, mes + 1, 0).getDate();
  const primerDia = new Date(anio, mes, 1).getDay();
  const clave = `${anio}-${String(mes + 1).padStart(2, "0")}-${String(
    diaSeleccionado,
  ).padStart(2, "0")}`;

  const registroActual = registros[clave];

  function cambiarMes(cambio: number) {
    const nuevaFecha = new Date(anio, mes + cambio, 1);
    setFecha(nuevaFecha);
    setDiaSeleccionado(1);
    setEmocionElegida(null);
    setNota("");
    setMensaje("");
  }

  function seleccionarDia(dia: number) {
    setDiaSeleccionado(dia);
    const llave = `${anio}-${String(mes + 1).padStart(2, "0")}-${String(
      dia,
    ).padStart(2, "0")}`;
    const registro = registros[llave];
    setEmocionElegida(registro?.emotion ?? null);
    setNota(registro?.nota ?? "");
    setMensaje("");
  }

  function guardarRegistro() {
    if (!emocionElegida) {
      setMensaje("Primero elige una emoción 💜");
      return;
    }

    const nuevosRegistros = {
      ...registros,
      [clave]: { emotion: emocionElegida, nota },
    };

    setRegistros(nuevosRegistros);
    localStorage.setItem("emociones", JSON.stringify(nuevosRegistros));
    setMensaje("¡Tu emoción se guardó correctamente! ✨");
  }

  const nombreMes = fecha.toLocaleDateString("es-ES", {
    month: "long",
    year: "numeric",
  });

  const totalMes = Object.keys(registros).filter((dia) =>
    dia.startsWith(`${anio}-${String(mes + 1).padStart(2, "0")}-`),
  ).length;

  return (
    <main className="app">
      <header className="encabezado">
        <div className="logo">💜</div>
        <div>
          <p className="subtitulo">MI ESPACIO PERSONAL</p>
          <h1>Calendario de emociones</h1>
          <p className="descripcion">
            Escucha tu corazón, comprende tus emociones.
          </p>
        </div>
      </header>

      <section className="bienvenida">
        <div>
          <p className="subtitulo">UN MOMENTO PARA TI</p>
          <h2>¿Cómo te sientes hoy? 🌷</h2>
          <p>Todos tus sentimientos merecen ser escuchados.</p>
        </div>
        <div className="ilustracion">🌈 ☁️ 🌸</div>
      </section>

      <section className="contenido">
        <div className="panel calendario">
          <div className="mes-cabecera">
            <button
              className="flecha"
              onClick={() => cambiarMes(-1)}
              aria-label="Mes anterior"
            >
              ‹
            </button>
            <h2>{nombreMes.charAt(0).toUpperCase() + nombreMes.slice(1)}</h2>
            <button
              className="flecha"
              onClick={() => cambiarMes(1)}
              aria-label="Mes siguiente"
            >
              ›
            </button>
          </div>

          <div className="dias-semana">
            {["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"].map((dia) => (
              <div key={dia}>{dia}</div>
            ))}
          </div>

          <div className="rejilla">
            {Array.from({ length: primerDia }, (_, i) => (
              <div className="dia-vacio" key={`vacio-${i}`} />
            ))}

            {Array.from({ length: diasMes }, (_, i) => {
              const dia = i + 1;
              const llave = `${anio}-${String(mes + 1).padStart(2, "0")}-${String(
                dia,
              ).padStart(2, "0")}`;
              const registro = registros[llave];

              return (
                <button
                  key={dia}
                  className={`dia ${
                    dia === diaSeleccionado ? "dia-seleccionado" : ""
                  }`}
                  style={
                    registro
                      ? { backgroundColor: registro.emotion.color }
                      : undefined
                  }
                  onClick={() => seleccionarDia(dia)}
                >
                  <span>{dia}</span>
                  {registro && <span className="emoji-dia">{registro.emotion.emoji}</span>}
                </button>
              );
            })}
          </div>

          <div className="leyenda">
            <span>😊 Feliz</span>
            <span>😢 Triste</span>
            <span>😌 En calma</span>
          </div>
        </div>

        <div className="panel registro">
          <p className="subtitulo">TU DIARIO EMOCIONAL</p>
          <h2>
            Día {diaSeleccionado} de{" "}
            {fecha.toLocaleDateString("es-ES", { month: "long" })}
          </h2>
          <p className="pregunta">¿Qué emoción te acompaña hoy?</p>

          <div className="emociones">
            {emotions.map((emocion) => (
              <button
                key={emocion.name}
                className={`emocion ${
                  emocionElegida?.name === emocion.name ? "emocion-activa" : ""
                }`}
                style={{ backgroundColor: emocion.color }}
                onClick={() => {
                  setEmocionElegida(emocion);
                  setMensaje("");
                }}
              >
                <span className="emoji-grande">{emocion.emoji}</span>
                <span>{emocion.name}</span>
              </button>
            ))}
          </div>

          <label htmlFor="nota">Cuéntame un poquito más</label>
          <textarea
            id="nota"
            value={nota}
            onChange={(e) => setNota(e.target.value)}
            placeholder="¿Qué pasó hoy? ¿Qué te hizo sentir así?"
            rows={4}
          />

          <button className="guardar" onClick={guardarRegistro}>
            Guardar mi emoción 💜
          </button>

          {mensaje && <p className="mensaje">{mensaje}</p>}

          {registroActual && !emocionElegida && (
            <p>Emoción registrada: {registroActual.emotion.emoji}</p>
          )}
        </div>
      </section>

      <section className="resumen">
        <div className="resumen-icono">📔</div>
        <div>
          <h3>Mi progreso emocional</h3>
          <p>Este mes has registrado tus emociones {totalMes} día(s).</p>
        </div>
        <div className="contador">{totalMes} / {diasMes}</div>
      </section>

      <footer>Hecho con 💜 para cuidar de ti, un día a la vez.</footer>
    </main>
  );
}

export default App;
