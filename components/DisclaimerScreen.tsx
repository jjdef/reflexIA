'use client';

interface DisclaimerScreenProps {
  onAccept: () => void;
}

export default function DisclaimerScreen({ onAccept }: DisclaimerScreenProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 py-8 bg-gray-100">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-sm p-6 space-y-5">
        <div className="text-center space-y-1">
          <h1 className="text-xl font-semibold text-brand-900">ReflexIA</h1>
          <p className="text-sm text-brand-600">
            Análisis de Incidentes Críticos · UDMSM-IB
          </p>
        </div>

        <div className="space-y-4 text-sm text-gray-700 leading-relaxed">
          <div>
            <p className="font-medium text-brand-900 mb-1">
              Antes de empezar, ten en cuenta:
            </p>
          </div>

          <div className="flex gap-3">
            <span className="text-brand-500 font-semibold">1.</span>
            <p>
              <span className="font-medium">No incluyas datos identificables de pacientes</span>{' '}
              (nombres, números de historia, fechas exactas combinadas con
              datos muy concretos, etc.). Describe las situaciones de forma
              anonimizada.
            </p>
          </div>

          <div className="flex gap-3">
            <span className="text-brand-500 font-semibold">2.</span>
            <p>
              Esta herramienta es un{' '}
              <span className="font-medium">apoyo para tu reflexión personal</span>{' '}
              y la elaboración de un borrador para tu portafolio. No sustituye
              la historia clínica ni la supervisión de tu tutor/a, con quien
              debes comentar el análisis final.
            </p>
          </div>

          <div className="flex gap-3">
            <span className="text-brand-500 font-semibold">3.</span>
            <p>
              Tu conversación es procesada por un modelo de inteligencia
              artificial (Gemini, de Google) para generar las respuestas.
              Evita compartir información sensible más allá de lo necesario
              para la reflexión.
            </p>
          </div>

          <div className="flex gap-3">
            <span className="text-brand-500 font-semibold">4.</span>
            <p>
              Si en algún momento sientes que necesitas más apoyo —por
              malestar, estrés o agotamiento— por favor, contacta con tu
              tutor/a o con la Unidad Docente. Esta herramienta no sustituye
              la atención profesional.
            </p>
          </div>
        </div>

        <button
          onClick={onAccept}
          className="w-full rounded-xl bg-brand-600 text-white px-4 py-3 text-sm font-medium hover:bg-brand-700 transition-colors"
        >
          Entendido, continuar
        </button>
      </div>
    </div>
  );
}
