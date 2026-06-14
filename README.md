# ReflexIA — Asistente de Incidentes Críticos

Chatbot para que residentes de formación sanitaria especializada reflexionen
sobre incidentes críticos siguiendo un marco socrático/coach, y descarguen al
final un documento Word con el borrador estructurado para su portafolio.

---

## 1. Requisitos previos

- [Node.js](https://nodejs.org) versión 18 o superior instalado.
- Una cuenta de Google y una **API key de Gemini** gratuita, obtenida en
  [Google AI Studio](https://aistudio.google.com/app/apikey).
- Cuenta de [GitHub](https://github.com) (para guardar el código).
- Cuenta de [Vercel](https://vercel.com) (para desplegar la app gratis,
  puedes registrarte con tu cuenta de GitHub).

---

## 2. Probarlo en tu ordenador (local)

1. Abre una terminal en la carpeta del proyecto (`reflexia-app`).
2. Instala las dependencias:

   ```bash
   npm install
   ```

3. Crea el archivo de configuración con tu clave de API:

   ```bash
   cp .env.local.example .env.local
   ```

   Abre `.env.local` y sustituye `tu_api_key_aqui` por tu clave real de Gemini.

4. Arranca el servidor de desarrollo:

   ```bash
   npm run dev
   ```

5. Abre el navegador en [http://localhost:3000](http://localhost:3000).

   Deberías ver el chat de ReflexIA. Prueba una conversación completa de
   principio a fin (acogida → descripción → análisis → plan de acción →
   borrador) y comprueba que el botón de descarga genera un `.docx` correcto.

---

## 3. Subir el código a GitHub

1. Crea un repositorio nuevo en GitHub (puede ser privado).
2. Desde la carpeta del proyecto:

   ```bash
   git init
   git add .
   git commit -m "Primera versión de ReflexIA"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
   git push -u origin main
   ```

   > El archivo `.env.local` **no se subirá** (está en `.gitignore`), así que
   > tu API key no quedará expuesta en el repositorio.

---

## 4. Desplegar en Vercel (acceso público)

1. Entra en [vercel.com](https://vercel.com) y haz login con GitHub.
2. Pulsa **"Add New Project"** y selecciona el repositorio que has subido.
3. Vercel detectará automáticamente que es un proyecto Next.js. No cambies
   nada en la configuración de build.
4. Antes de pulsar "Deploy", ve a la sección **"Environment Variables"** y
   añade:

   - **Name:** `GEMINI_API_KEY`
   - **Value:** tu clave de API de Gemini

5. Pulsa **"Deploy"**. En 1-2 minutos tendrás una URL pública del tipo
   `https://reflexia-app.vercel.app` que puedes compartir con los residentes.

---

## 5. Estructura del proyecto

```
reflexia-app/
├── app/
│   ├── api/
│   │   ├── chat/route.ts      # Conecta con la API de Gemini
│   │   └── report/route.ts    # Genera el documento .docx
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   └── ChatInterface.tsx       # Interfaz de chat
├── lib/
│   ├── system_prompt.md        # Instrucciones y base teórica del mentor
│   └── systemPrompt.ts         # Carga el prompt para la API
├── package.json
└── .env.local.example
```

---

## 6. Personalización futura

- **Cambiar el tono o el flujo**: edita `lib/system_prompt.md`. No necesitas
  tocar código, solo ese archivo de texto.
- **Cambiar colores/diseño**: edita `tailwind.config.js` (paleta `brand`) y
  `components/ChatInterface.tsx`.
- **Cambiar el formato del documento Word**: edita
  `app/api/report/route.ts`.
- **Modelo de Gemini**: si quieres usar otro modelo (por ejemplo uno más
  potente o más barato), cámbialo en `app/api/chat/route.ts`, línea donde
  pone `model: 'gemini-2.5-flash'`.

---

## 7. Bibliografía y créditos

El marco teórico y metodológico que orienta a ReflexIA (definición de incidente
crítico, estructura del análisis, tipología de incertidumbre, técnicas de
debriefing y mentoría) se basa en la siguiente literatura especializada en
educación médica. El asistente no cita estas fuentes durante la conversación
(para mantener un tono de mentoría fluido), pero se documentan aquí por
transparencia académica y para quien quiera profundizar:

- Sarmiento Cruz, M. y Albaladejo Blanco, M. *Incidente Crítico*.
- Almendro Padilla, C. y Costa Alcaraz, A. M. (2017). *Análisis de incidentes
  críticos: una herramienta para aprender de los errores*.
- Costa Alcaraz, A. M. y Almendro Padilla, C. (2010). *Guía: Incidentes
  críticos*. Fisterra.
- Cervera Barba, E., Andrés Prado, M. J. y Cabello Ballesteros, L. (2016). *La
  evaluación de residentes en las Unidades Docentes de Atención Familiar y
  Comunitaria de Madrid: ¿qué opinan los residentes y sus tutores?*
- Flanagan, J. C. (1954). *The Critical Incident Technique*. Psychological
  Bulletin.
- González Anglada, M. I., Garmendia Fernández, C. y Moreno Núñez, L. (2019).
  *Una estrategia para la formación en seguridad del paciente durante la
  residencia: desde el incidente crítico hasta la simulación. Parte 1*.
- Hamui-Sutton, A., Vives-Varela, T., Gutiérrez-Barreto, S., Leenen, I. y
  Sánchez-Mendiola, M. (2015). *A typology of uncertainty derived from an
  analysis of critical incidents in medical residents: A mixed methods
  study*.
- Maestre, J. M. y Rudolph, J. W. (2014). *Teorías y estilos de debriefing: el
  método con buen juicio como herramienta de evaluación formativa en salud*.
- Morán-Barrios, J. (2016). *La evaluación del desempeño o de las competencias
  en la práctica clínica. 1.ª Parte: principios y métodos, ventajas y
  desventajas*.
- Rudolph, J. W., Simon, R., Raemer, D. B. y Eppich, W. J. (2008). *Debriefing
  as Formative Assessment: Closing Performance Gaps in Medical Education*.
  Academic Emergency Medicine.

> **Nota sobre derechos de autor:** el contenido de `lib/system_prompt.md` es
> una síntesis y reformulación propia de los conceptos y marcos de los
> trabajos anteriores, no una reproducción literal. Las ideas y metodologías
> citadas pertenecen al ámbito del conocimiento científico compartido; esta
> sección se incluye como buena práctica de atribución académica. Si vas a
> publicar o distribuir esta herramienta más allá de tu unidad docente, se
> recomienda revisar esta cuestión con el servicio jurídico o de propiedad
> intelectual de tu institución.

---

## 8. Notas importantes

- Esta herramienta **no debe usarse para introducir datos identificables de
  pacientes**. El propio asistente está instruido para redirigir si detecta
  esto, pero conviene recordarlo a los usuarios.
- El asistente está programado para detectar señales de malestar emocional
  significativo y orientar hacia recursos de apoyo (tutor, prevención de
  riesgos laborales, salud mental), sin sustituir en ningún caso la atención
  profesional.
- Revisa periódicamente el coste de uso de la API de Gemini si el volumen de
  uso crece mucho (el nivel gratuito tiene límites de peticiones por minuto/día).
