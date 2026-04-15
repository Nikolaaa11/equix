import { useState } from "react";

const tabs = ["Diagnóstico Real", "Base de Datos", "Perfiles", "Estrategias", "Plan de Acción"];

const emailDB = [
  { id: 1, fecha: "18/02", hilo: "ADMINISTRACIÓN — Manuales v1", de: "Benjamín", para: "Equipo", resumen: "Benja crea manuales y planillas admin para las empresas", conflicto: false, tipo: "proceso", nota: "Egon elogia el trabajo. Nico los rediseña como v2 con B Corp." },
  { id: 2, fecha: "27/03", hilo: "Protocolo OC Folio 1248", de: "Egon", para: "Equipo Trongkai + Benja", resumen: "Egon escribe un protocolo de 15 pasos para OC y pagos de Trongkai", conflicto: true, tipo: "protocolo", nota: "José Cuevas pide flexibilidad. Claudia lo frena: 'han cambiado procedimientos 3-4 veces este mes'. Pide definir roles antes de imponer." },
  { id: 3, fecha: "06/04", hilo: "Gastos Marketing Marzo", de: "Benjamín", para: "Egon", resumen: "Solicita pago de gastos de diseño de Erick por AFIS", conflicto: true, tipo: "pago", nota: "Sin datos de transferencia de Benja." },
  { id: 4, fecha: "10/04", hilo: "Multas Camioneta Cenergy", de: "Benjamín", para: "Guido + equipo", resumen: "Reporta multas con capturas. Ofrece avisar cuenta para pago.", conflicto: true, tipo: "pago", nota: "Benja nunca responde con la cuenta." },
  { id: 5, fecha: "13/04", hilo: "Gastos Marketing (escalación)", de: "Benjamín → Erick → Egon", para: "Todos", resumen: "Benja presiona a Egon ('2 semanas tarde'). Egon pide monto en CLP. Erick se frustra. Egon dice 'no hay fondos en AFIS'.", conflicto: true, tipo: "bloqueo", nota: "Benja confirma monto con imagen pero no envía datos de transferencia completos." },
  { id: 6, fecha: "13/04", hilo: "BH-18 Nicolás Rietta", de: "Benjamín", para: "Egon", resumen: "Envía BH de honorarios marzo de Nico", conflicto: true, tipo: "pago", nota: "Sin datos de transferencia ni monto." },
  { id: 7, fecha: "13/04", hilo: "Pago atrasado Nicolás (Trongkai)", de: "Egon", para: "CEOs Trongkai", resumen: "Solicita autorización pago $1.750.000. Se salta protocolo de Benja.", conflicto: true, tipo: "bypass", nota: "Claudia pide documento adjunto. Egon dice 'Benjamín te lo envío'. José Cuevas paga." },
  { id: 8, fecha: "13/04", hilo: "DEVOLUCION NICO", de: "Johann", para: "Egon", resumen: "3 facturas internet + boleta para devolución a Nico", conflicto: true, tipo: "pago", nota: "Benja no envió datos de transferencia." },
  { id: 9, fecha: "13/04", hilo: "Dineros (Evoque)", de: "Egon", para: "Tomás Arias", resumen: "Confirma pago realizado", conflicto: false, tipo: "pago", nota: "Funciona bien cuando Egon tiene la info completa." },
  { id: 10, fecha: "14/04", hilo: "BOLETAS DEVOLUCION NICO", de: "Johann", para: "Egon + Benja", resumen: "Envía boletas para pagar a Nico", conflicto: true, tipo: "pago", nota: "Nico indica AFIS. Benja no responde." },
  { id: 11, fecha: "14/04", hilo: "Factura BIRUS marzo", de: "Nicolás", para: "Equipo", resumen: "Reenvía factura para pago", conflicto: true, tipo: "bypass", nota: "Egon procesa pero anota que Benja no activó protocolo." },
  { id: 12, fecha: "14/04", hilo: "OC Aminpro (Evoque)", de: "Egon", para: "Patricia Lillo", resumen: "Pide a Benja datos de transferencia", conflicto: true, tipo: "pago", nota: "Sin respuesta de Benja." },
  { id: 13, fecha: "14/04", hilo: "Info Proyecta Impacto", de: "Nicolás", para: "Benja + Egon", resumen: "Pide crear OC y pagar $695.032 por AFIS", conflicto: true, tipo: "pago", nota: "Egon pide a Benja hacer OC + datos." },
  { id: 14, fecha: "15/04", hilo: "WhatsApp Nico-Egon", de: "Nicolás", para: "Egon", resumen: "Nico le dice a Egon que deje de mandar correos así. Egon se niega.", conflicto: true, tipo: "personal", nota: "Nico: 'guido te va a mandar a la chucha'. Egon: 'que sea lo que tenga que ser'." },
  { id: 15, fecha: "15/04", hilo: "TODOS LOS HILOS — Ráfaga de constancias", de: "Egon", para: "Benja (CC Guido)", resumen: "9 correos en 17 min dejando constancia de fallas de Benja", conflicto: true, tipo: "escalación", nota: "Hecho DESPUÉS de que Nico le pidió por WhatsApp que no lo hiciera." },
  { id: 16, fecha: "15/04", hilo: "Plataforma financiera Rho", de: "Nicolás", para: "Victoria + equipo", resumen: "Pide datos para integrar a la plataforma que está construyendo", conflicto: false, tipo: "proyecto", nota: "Nico construyendo herramientas de control en paralelo." },
  { id: 17, fecha: "15/04", hilo: "DEVOLUCION NICOLAS", de: "Johann", para: "Egon + Benja + Nico", resumen: "Excel con todos los movimientos que se le deben a Nico", conflicto: true, tipo: "pago", nota: "4 movimientos que solo Egon puede verificar (acceso banco)." },
  { id: 18, fecha: "15/04", hilo: "Pago Nicolás (Trongkai seguimiento)", de: "Egon", para: "Claudia", resumen: "Pagos de Nico y MCG no se han realizado. Sube operación BCI.", conflicto: true, tipo: "pago", nota: "Egon sigue trabajando activamente en los pagos a pesar de su queja." },
];

function Badge({ children, color }) {
  const colors = { red: "bg-red-100 text-red-800", yellow: "bg-amber-100 text-amber-800", green: "bg-emerald-100 text-emerald-800", blue: "bg-blue-100 text-blue-800", purple: "bg-violet-100 text-violet-800", gray: "bg-slate-100 text-slate-700" };
  return <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${colors[color] || colors.gray}`}>{children}</span>;
}

function Card({ children, accent, className = "" }) {
  const a = { red: "border-l-4 border-l-red-500", yellow: "border-l-4 border-l-amber-500", green: "border-l-4 border-l-emerald-500", blue: "border-l-4 border-l-blue-500", purple: "border-l-4 border-l-violet-500" };
  return <div className={`bg-white rounded-lg shadow-sm border border-slate-200 p-4 ${a[accent] || ""} ${className}`}>{children}</div>;
}

function DiagnosticoTab() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          ["9", "Correos de constancia en 17 min", "red"],
          ["3-4x", "Cambios de protocolo en marzo (según Claudia)", "yellow"],
          ["0", "Respuestas de Benja el 15/04", "blue"],
          ["0", "Caso que Egon hizo de tu consejo", "red"],
        ].map(([n, l, c], i) => (
          <div key={i} className="bg-white rounded-lg shadow-sm border p-3 text-center">
            <div className={`text-2xl font-black ${c === "red" ? "text-red-600" : c === "yellow" ? "text-amber-600" : "text-blue-600"}`}>{n}</div>
            <div className="text-xs text-slate-500 mt-1">{l}</div>
          </div>
        ))}
      </div>

      <Card accent="red">
        <h4 className="font-bold text-red-800 text-sm mb-2">CORRECCIÓN: Lo que realmente pasó el 15 de Abril</h4>
        <p className="text-sm text-slate-700 mb-2">
          Con el WhatsApp ya sabemos que <strong>tú le advertiste a Egon explícitamente</strong> que no mandara esos correos. Le dijiste que se juntaran en reunión, que lo hablaran en privado. Egon no solo no te hizo caso — mandó la ráfaga de 9 correos <strong>después</strong> de tu mensaje, a las 17:27.
        </p>
        <p className="text-sm text-slate-700 mb-2">
          Además, Egon admite en el WhatsApp que <strong>descubrió que la planilla que Benja le pasó a Johann, luego a Claudia, y finalmente a él, estaba "en su mayoría mala"</strong>. Esto confirma problemas de calidad de trabajo de Benja más allá del protocolo de pagos.
        </p>
        <p className="text-sm text-slate-700">
          <strong>Dato clave:</strong> Benja se tomó licencia para cuidar a su señora, por lo que la reunión del viernes no podía ocurrir. Egon usó eso como justificación para su ráfaga.
        </p>
      </Card>

      <Card accent="yellow">
        <h4 className="font-bold text-amber-800 text-sm mb-2">HALLAZGO HISTÓRICO: El protocolo del 27 de marzo</h4>
        <p className="text-sm text-slate-700 mb-2">
          Egon escribió un protocolo exhaustivo de 15 pasos para OC y pagos de Trongkai el 27 de marzo. La reacción fue reveladora:
        </p>
        <div className="space-y-2 text-xs">
          <div className="bg-amber-50 rounded p-2">
            <strong>José Cuevas (CEO Trongkai):</strong> Pide flexibilidad. Dice que es imposible seguir el protocolo al pie de la letra, hay que ser rápidos. Los procedimientos por correo se pierden.
          </div>
          <div className="bg-red-50 rounded p-2">
            <strong>Claudia Gotschlich (Trongkai):</strong> Freno directo. Dice que <strong>cambiaron los procedimientos 3-4 veces en un mes</strong>. Pide que definan funciones y entregables ANTES de imponer cambios. Pide propuestas, no instrucciones.
          </div>
          <div className="bg-blue-50 rounded p-2">
            <strong>Patrón:</strong> Egon tiene la razón técnica (se necesita protocolo), pero su forma de comunicar genera resistencia. Impone en vez de proponer. Tanto Trongkai como tú se lo han dicho.
          </div>
        </div>
      </Card>

      <Card accent="purple">
        <h4 className="font-bold text-violet-800 text-sm mb-2">DIAGNÓSTICO INTEGRADO — La verdad completa</h4>
        <div className="space-y-3 text-sm text-slate-700">
          <p><strong>El problema NO es solo Benjamín.</strong> Sí, Benja tiene un patrón de no completar la última milla (datos de transferencia, OC, seguimiento). Pero el cuadro completo muestra dos problemas paralelos:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-red-50 rounded-lg p-3">
              <h5 className="font-bold text-red-800 text-xs mb-1">PROBLEMA 1: Benja no termina</h5>
              <p className="text-xs">Reenvía sin procesar. No entrega datos completos. No responde seguimientos. La planilla que hizo tenía errores graves. No genera OC a tiempo.</p>
            </div>
            <div className="bg-orange-50 rounded-lg p-3">
              <h5 className="font-bold text-orange-800 text-xs mb-1">PROBLEMA 2: Egon autosabotea</h5>
              <p className="text-xs">Tiene razón en el fondo pero la caga en la forma. Ignora tus instrucciones directas. Escala públicamente con CC a Guido. Cambia protocolos unilateralmente. Claudia ya se lo dijo, tú ya se lo dijiste, y sigue igual.</p>
            </div>
          </div>
          <p className="text-xs bg-slate-50 rounded p-2"><strong>Lo que Guido ve:</strong> Dos cabros chicos peleando por correo, ninguno resuelve nada, y el COO (tú) no logra que le hagan caso. Este es el riesgo real — no es solo que se echen entre ellos, es que Guido pierda confianza en tu capacidad de manejar al equipo.</p>
        </div>
      </Card>
    </div>
  );
}

function BaseDatosTab() {
  const [filter, setFilter] = useState("todos");
  const filtered = filter === "todos" ? emailDB : filter === "conflicto" ? emailDB.filter(e => e.conflicto) : emailDB.filter(e => !e.conflicto);
  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {[["todos", emailDB.length, "slate"], ["conflicto", emailDB.filter(e=>e.conflicto).length, "red"], ["ok", emailDB.filter(e=>!e.conflicto).length, "green"]].map(([f, n, c]) => (
          <button key={f} onClick={() => setFilter(f)} className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${filter === f ? (c === "red" ? "bg-red-600 text-white" : c === "green" ? "bg-emerald-600 text-white" : "bg-slate-800 text-white") : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>
            {f === "todos" ? "Todos" : f === "conflicto" ? "Conflicto" : "OK"} ({n})
          </button>
        ))}
      </div>
      <div className="space-y-2 max-h-[600px] overflow-y-auto">
        {filtered.map(e => (
          <div key={e.id} className={`bg-white rounded-lg border p-3 text-sm ${e.conflicto ? "border-red-200" : "border-emerald-200"}`}>
            <div className="flex items-center justify-between flex-wrap gap-1 mb-1">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-slate-400">{e.fecha}</span>
                <span className="font-bold text-slate-800 text-xs">{e.hilo}</span>
              </div>
              <div className="flex gap-1">
                {e.conflicto ? <Badge color="red">Conflicto</Badge> : <Badge color="green">OK</Badge>}
                <Badge color={e.tipo === "escalación" ? "red" : e.tipo === "bypass" ? "purple" : e.tipo === "protocolo" ? "yellow" : e.tipo === "personal" ? "red" : "blue"}>{e.tipo}</Badge>
              </div>
            </div>
            <p className="text-xs text-slate-600"><strong>{e.de}</strong> → {e.para}: {e.resumen}</p>
            <p className="text-xs text-slate-500 mt-1 italic">{e.nota}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function PerfilesTab() {
  return (
    <div className="space-y-4">
      {[
        {
          name: "EGON NIKLISTCHEK", emoji: "⚡", color: "red",
          fortalezas: ["Ejecuta pagos rápido cuando tiene la info", "Tiene capacidad de diseñar protocolos detallados", "No se roba plata, es honesto con los números", "Trabaja horas extras genuinamente"],
          debilidades: ["Ignora instrucciones directas de su jefe (tú)", "Escala públicamente en vez de resolver en privado", "Impone protocolos unilateralmente sin consultar", "Cambia procedimientos demasiado seguido (3-4 veces/mes según Claudia)", "Tiene un estilo de comunicación 'dejar constancia' que genera resistencia"],
          diagnostico: "Egon tiene razón en muchas de sus quejas sobre Benja, pero su forma de actuar le está jugando más en contra que a favor. Es un buen técnico con pésimo manejo de relaciones. El patrón del WhatsApp es claro: tú le dices que no haga algo, y lo hace igual. Eso es un problema de respeto a la autoridad, no solo de frustración."
        },
        {
          name: "BENJAMÍN TORO", emoji: "📋", color: "yellow",
          fortalezas: ["Capaz de crear manuales y documentos (febrero)", "Genera OC cuando se lo piden directamente", "Tiene presencia de rol como Administrador Financiero", "Coordinó bien en el hilo del protocolo de marzo"],
          debilidades: ["No completa la 'última milla' (datos de transferencia, montos)", "No responde seguimientos por correo", "La planilla que entregó tenía errores significativos", "Delegó su trabajo a Johann y luego a Claudia sin supervisar", "Patrón de reenviar sin procesar"],
          diagnostico: "Benja tiene un problema de ejecución y accountability. Puede hacer el trabajo cuando lo estructura desde cero (manuales de febrero), pero falla en el día a día operativo. Es posible que esté sobrecargado (tiene contratos en múltiples empresas) o que simplemente no tenga la disciplina para el trabajo repetitivo de 'solicitud de pago completa'. El hecho de que pasó su trabajo por 3 manos (Johann → Claudia → Egon) y estaba mal, es una señal grave."
        },
        {
          name: "JOHANN DÍAZ", emoji: "🔧", color: "green",
          fortalezas: ["Genera documentación puntualmente (Excel, boletas)", "Actúa como puente efectivo", "Responde correos rápido", "Es operativo y ejecutor"],
          debilidades: ["Rol no definido formalmente", "Puede pisar territorio de Benja sin querer", "Recibió accesos bancarios y SII de Egon (posible riesgo de control)"],
          diagnostico: "Johann es el más funcional del equipo admin en este momento. Pero hay que cuidar que su eficiencia no se use como arma contra Benja ('mira, Johann sí hace la pega'). Su rol necesita definición formal urgente."
        },
      ].map((p, i) => (
        <Card key={i} accent={p.color}>
          <h4 className="font-bold text-sm mb-2">{p.emoji} {p.name}</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
            <div>
              <h5 className="text-xs font-bold text-emerald-700 mb-1">Fortalezas</h5>
              <div className="text-xs text-slate-600 space-y-0.5">{p.fortalezas.map((f, j) => <p key={j}>+ {f}</p>)}</div>
            </div>
            <div>
              <h5 className="text-xs font-bold text-red-700 mb-1">Debilidades</h5>
              <div className="text-xs text-slate-600 space-y-0.5">{p.debilidades.map((d, j) => <p key={j}>- {d}</p>)}</div>
            </div>
          </div>
          <div className="bg-slate-50 rounded p-2 text-xs text-slate-700"><strong>Diagnóstico:</strong> {p.diagnostico}</div>
        </Card>
      ))}
    </div>
  );
}

function EstrategiasTab() {
  return (
    <div className="space-y-5">
      <Card accent="red">
        <h4 className="font-bold text-sm text-red-800 mb-2">🎯 ESTRATEGIA A: "El Golpe de Autoridad" (Gerente)</h4>
        <p className="text-sm text-slate-700 mb-3">Tú eres el COO. Guido está en China. Esto lo tienes que resolver tú, y los dos tienen que sentir que hay un jefe al mando.</p>
        <div className="space-y-2 text-xs text-slate-700">
          <div className="bg-red-50 rounded p-2">
            <strong>Para Egon — conversación directa (hoy):</strong> "Egon, valoro tu trabajo y sé que estás sobrecargado. Pero te pedí que no mandaras esos correos y los mandaste igual. Eso es un problema conmigo, no con Benja. Necesito que entiendas que cuando yo te doy una instrucción, no es una sugerencia. Si sientes que no puedes con la carga, me lo dices a mí — no lo esparces por correo con CC a Guido. Desde ahora: cualquier problema con Benja me lo escales a mí por WhatsApp o en la reunión semanal. Se acabaron los correos de constancia."
          </div>
          <div className="bg-amber-50 rounded p-2">
            <strong>Para Benja — conversación directa (cuando vuelva de licencia):</strong> "Benja, necesito ser directo. Hay un patrón de solicitudes incompletas que está generando atrasos y presión sobre todo el equipo. No te estoy castigando — te estoy pidiendo que cada solicitud de pago incluya datos completos: cuenta, monto, empresa. Si no puedes con la carga actual, me lo dices y redistribuimos. Pero el estándar es este."
          </div>
          <div className="bg-blue-50 rounded p-2">
            <strong>Para ambos — en la reunión conjunta:</strong> "Voy a ser claro: Guido está harto de ver correos de pingpong entre ustedes. Si esto sigue, los van a echar a los dos. No exagero. Así que vamos a hacer un reset."
          </div>
        </div>
      </Card>

      <Card accent="purple">
        <h4 className="font-bold text-sm text-violet-800 mb-2">🧠 ESTRATEGIA B: "El Rediseño Silencioso" (Psicólogo)</h4>
        <p className="text-sm text-slate-700 mb-3">Cambiar el entorno para que el conflicto no pueda reproducirse, sin depender de que cambien como personas.</p>
        <div className="space-y-2 text-xs text-slate-700">
          <div className="bg-violet-50 rounded p-2">
            <strong>1. Google Form obligatorio de Solicitud de Pago:</strong> Benja no puede enviar nada a Egon que no pase por el formulario. Campos obligatorios = cuenta, monto, empresa, OC, adjuntos. Si falta un campo, no se envía. Egon solo procesa lo que llega por el Form. Eliminamos la dependencia de la disciplina individual.
          </div>
          <div className="bg-violet-50 rounded p-2">
            <strong>2. Regla de las 24h + escalamiento a ti:</strong> Si Benja no completa un requerimiento en 24h hábiles, Egon te avisa a ti por WhatsApp — NO manda correo de constancia. Tú intervienes directamente con Benja. Se elimina el circuito de correos tóxicos.
          </div>
          <div className="bg-violet-50 rounded p-2">
            <strong>3. Check-in lunes 15 min (mientras Guido esté en China):</strong> Egon + Benja + Johann + tú. No para pelear — para revisar el tablero de pagos pendientes y desbloquear lo que esté trabado. Si hay tensión, la resuelves ahí en vivo, no por correo.
          </div>
          <div className="bg-violet-50 rounded p-2">
            <strong>4. Separar los canales:</strong> Correo = comunicación formal y registro. WhatsApp = coordinación urgente y humana. Los correos de constancia se eliminan como práctica. Si alguien necesita dejar registro, lo hace en un Google Sheet compartido, no por correo masivo.
          </div>
        </div>
      </Card>

      <Card accent="green">
        <h4 className="font-bold text-sm text-emerald-800 mb-2">🏋️ ESTRATEGIA C: "El Upgrade Individual" (Coach)</h4>
        <p className="text-sm text-slate-700 mb-3">Cada uno necesita desarrollo en un área específica. No es "arreglar" a nadie — es que cada uno suba de nivel.</p>
        <div className="space-y-2 text-xs text-slate-700">
          <div className="bg-emerald-50 rounded p-2">
            <strong>Egon necesita: Inteligencia emocional + manejo de conflictos.</strong> Su trabajo técnico es bueno. Su problema es 100% comunicacional. Proponerle que antes de mandar cualquier correo que "deja constancia" de algo, lo pase por ti primero. Darle el canal directo contigo como válvula de escape. Reconocerle explícitamente su trabajo cuando lo hace bien.
          </div>
          <div className="bg-emerald-50 rounded p-2">
            <strong>Benja necesita: Sistema de accountability + checklists.</strong> No va a cambiar su estilo cognitivo. Pero sí puede usar herramientas que lo obliguen a completar (Google Form, template de solicitud). Darle metas semanales concretas y medibles. Si después de 30 días con herramientas no mejora, la conversación cambia a redistribución de roles.
          </div>
          <div className="bg-emerald-50 rounded p-2">
            <strong>Johann necesita: Definición formal de rol + reconocimiento.</strong> Está haciendo la pega sin que nadie le reconozca ni le defina los límites. Darle un cargo formal como "Asistente Administrativo Senior" o "Coordinador de Documentación" con responsabilidades escritas. Que no sea el que "hace la pega de Benja" — que tenga su propio dominio.
          </div>
        </div>
      </Card>

      <Card accent="blue">
        <h4 className="font-bold text-sm text-blue-800 mb-2">🛡️ ESTRATEGIA D: "Proteger tu posición con Guido" (Lo que nadie te dice)</h4>
        <p className="text-sm text-slate-700 mb-3">Esto es incómodo pero necesario: Guido está viendo todo este desastre y tú eres el COO. Si no muestras que tienes el control, el problema deja de ser de Egon y Benja y se convierte en tuyo.</p>
        <div className="space-y-2 text-xs text-slate-700">
          <div className="bg-blue-50 rounded p-2">
            <strong>1. Manda un mensaje a Guido HOY:</strong> Breve, de control. Algo como: "Guido, vi los correos de Egon. Ya hablé con él y le puse un alto. Esta semana implemento un nuevo sistema de solicitudes de pago que elimina el pingpong. Te mando el resumen el viernes." No te justifiques, no le cuentes el drama. Demuestra que estás al mando.
          </div>
          <div className="bg-blue-50 rounded p-2">
            <strong>2. El viernes mándale el resumen:</strong> Google Form implementado, roles definidos, check-in semanal armado. Con resultados, no con excusas. Guido quiere ver que esto se resuelve, no que entiendas por qué pasó.
          </div>
          <div className="bg-blue-50 rounded p-2">
            <strong>3. Conecta esto con el proyecto de automatización IA:</strong> Guido te dijo que quiere que la IA revise el trabajo de Benja y Egon. Perfecto — vincúlalo. "Estoy implementando controles de proceso + las herramientas de IA que discutimos. Es parte del mismo plan."
          </div>
        </div>
      </Card>
    </div>
  );
}

function PlanAccionTab() {
  const plan = [
    {
      fase: "HOY", color: "red", emoji: "🔴",
      items: [
        { accion: "WhatsApp a Guido", detalle: "Mensaje de control: 'Vi los correos. Ya hablé con Egon. Esta semana implemento nuevo sistema. Te mando resumen el viernes.' Corto, firme, sin drama.", quien: "Tú", prioridad: "CRÍTICA" },
        { accion: "Llamar a Egon", detalle: "Tono firme pero sin destruirlo. Reconoce su trabajo, pero sé claro: 'Te di una instrucción y no la seguiste. Eso es un problema conmigo. Desde ahora, cualquier tema con Benja me lo escales a mí. Se acabaron los correos de constancia.'", quien: "Tú", prioridad: "CRÍTICA" },
        { accion: "NO contactar a Benja hoy", detalle: "Está de licencia cuidando a su señora. Déjalo tranquilo. La conversación con él es cuando vuelva. Mostrar humanidad aquí te da puntos con todo el equipo.", quien: "—", prioridad: "IMPORTANTE" },
      ],
    },
    {
      fase: "MAÑANA-VIERNES", color: "yellow", emoji: "🟡",
      items: [
        { accion: "Crear Google Form de Solicitud de Pago", detalle: "Campos: beneficiario, RUT, banco, cuenta, monto, empresa, concepto, OC, adjuntos. Lo compartes con todo el equipo. Instrucción: 'Desde ahora, toda solicitud de pago pasa por este formulario. Sin formulario, no hay pago.'", quien: "Tú + Johann", prioridad: "ALTA" },
        { accion: "Armar Google Sheet de pagos pendientes", detalle: "Un tab compartido donde todos ven el estado de cada pago. Johann lo mantiene actualizado. Egon marca cuando procesa. Tú revisas en el check-in semanal.", quien: "Johann", prioridad: "ALTA" },
        { accion: "Mandar resumen a Guido el viernes", detalle: "Foto del Form, foto del Sheet, resumen de acciones. 'Implementado, equipo alineado, check-in semanal arrancando el lunes.' Guido necesita ver resultados, no explicaciones.", quien: "Tú", prioridad: "ALTA" },
      ],
    },
    {
      fase: "PRÓXIMA SEMANA", color: "blue", emoji: "🔵",
      items: [
        { accion: "Conversación 1:1 con Benja (cuando vuelva)", detalle: "Tono constructivo: 'Hay cosas que mejorar, y te voy a dar las herramientas para eso. Desde ahora toda solicitud pasa por el Form. También necesito que el trabajo que entregues esté correcto — la planilla tenía errores que nos costaron tiempo.'", quien: "Tú", prioridad: "ALTA" },
        { accion: "Primer check-in lunes 15 min", detalle: "Egon + Benja + Johann + tú. Revisar Sheet de pagos pendientes. Desbloquear lo trabado. Tono: operativo, no emocional.", quien: "Tú", prioridad: "ALTA" },
        { accion: "Definir rol formal de Johann por escrito", detalle: "Título + responsabilidades + límites. Que no sea 'el que hace lo que Benja no hace' — que tenga su propio dominio.", quien: "Tú", prioridad: "MEDIA" },
      ],
    },
    {
      fase: "30 DÍAS — EVALUACIÓN", color: "green", emoji: "🟢",
      items: [
        { accion: "Medir KPIs del nuevo sistema", detalle: "% de solicitudes completas al primer intento. Tiempo promedio de procesamiento. Cantidad de escalaciones. Si Benja sube a >80% completas → funciona. Si no → redistribuir roles.", quien: "Tú", prioridad: "MEDIA" },
        { accion: "Feedback formal con ambos", detalle: "Modelo SBI. Reconocer mejoras. Señalar lo que falta. Para Egon: 'Has mejorado tu comunicación — gracias.' Para Benja: 'El Form te está ayudando — estas son las áreas que quedan.'", quien: "Tú", prioridad: "MEDIA" },
        { accion: "Decisión sobre estructura", detalle: "Si a los 30 días con herramientas Benja no mejora, la conversación con Guido cambia a: 'Necesitamos redistribuir. Johann asume solicitudes de pago, Benja se enfoca en OC y contabilidad.' Si mejora: celebrar y consolidar.", quien: "Tú + Guido", prioridad: "ALTA" },
      ],
    },
  ];

  return (
    <div className="space-y-5">
      <Card accent="purple">
        <p className="text-sm text-slate-700">
          <strong>Nico, la verdad cruda:</strong> Los dos tienen culpa, pero la carga es distinta. Benja falla en la ejecución — eso se arregla con herramientas y supervisión. Egon falla en el juicio — eso es más difícil de arreglar porque incluye no respetarte a ti como jefe. Tu prioridad inmediata es (1) que Guido vea que tienes control, (2) que Egon entienda que tus instrucciones no son opcionales, y (3) que Benja tenga las herramientas para no fallar. En ese orden.
        </p>
      </Card>

      {plan.map((fase, fi) => (
        <div key={fi}>
          <h3 className="text-sm font-bold text-slate-800 mb-2">{fase.emoji} {fase.fase}</h3>
          <div className="space-y-2">
            {fase.items.map((item, ii) => (
              <Card key={ii} accent={fase.color}>
                <div className="flex justify-between items-start flex-wrap gap-2">
                  <h6 className="font-bold text-sm text-slate-800">{item.accion}</h6>
                  <div className="flex gap-1">
                    <Badge color={item.prioridad === "CRÍTICA" ? "red" : item.prioridad === "ALTA" ? "yellow" : "blue"}>{item.prioridad}</Badge>
                    {item.quien !== "—" && <Badge color="gray">{item.quien}</Badge>}
                  </div>
                </div>
                <p className="text-xs text-slate-600 mt-1">{item.detalle}</p>
              </Card>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

const tabComponents = { "Diagnóstico Real": DiagnosticoTab, "Base de Datos": BaseDatosTab, "Perfiles": PerfilesTab, "Estrategias": EstrategiasTab, "Plan de Acción": PlanAccionTab };

export default function App() {
  const [activeTab, setActiveTab] = useState("Diagnóstico Real");
  const Tab = tabComponents[activeTab];
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-3">
          <h1 className="text-lg font-black text-slate-900">Análisis Equipo Finanzas v2 — Con Contexto Real</h1>
          <p className="text-xs text-slate-500">Emails feb-abr 2026 + WhatsApp 15/04 + protocolo 27/03 • Nico en Chile, Guido en China</p>
        </div>
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex gap-1 overflow-x-auto pb-0 -mb-px">
            {tabs.map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} className={`px-3 py-2 text-xs font-medium whitespace-nowrap border-b-2 transition-all ${activeTab === tab ? "border-slate-800 text-slate-900" : "border-transparent text-slate-500 hover:text-slate-700"}`}>{tab}</button>
            ))}
          </div>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 py-6"><Tab /></div>
    </div>
  );
}
