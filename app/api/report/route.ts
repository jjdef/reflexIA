import { NextRequest, NextResponse } from 'next/server';
import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
} from 'docx';

interface ReportSections {
  descripcion: string;
  objetivo: string;
  fortalezas: string;
  debilidades: string;
  causas: string;
  preguntas: string;
  objetivosAprendizaje: string;
  mecanismos: string;
}

/**
 * Parsea el bloque Markdown generado por ReflexIA y extrae cada sección.
 * Es tolerante a pequeñas variaciones de formato (mayúsculas, espacios, guiones).
 */
function parseDraft(markdown: string): ReportSections {
  const clean = markdown.replace(/\r\n/g, '\n');

  const extract = (label: string, nextLabels: string[]): string => {
    const labelRegex = new RegExp(
      `${label}\\s*:?\\s*\\n?([\\s\\S]*?)(?=${nextLabels
        .map((l) => l.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
        .join('|')}|$)`,
      'i'
    );
    const match = clean.match(labelRegex);
    return match ? match[1].trim() : '';
  };

  const allLabels = [
    'DESCRIPCIÓN DE LA SITUACIÓN',
    'Objetivo Esperable/Deseable',
    'Puntos Fuertes',
    'Puntos Débiles',
    'Causas de los puntos débiles',
    'Elaboración de la/s Pregunta/s',
    'Objetivos de Aprendizaje',
    'Mecanismo/s para alcanzar el aprendizaje',
    'FIN DEL BORRADOR',
  ];

  return {
    descripcion: extract('DESCRIPCIÓN DE LA SITUACIÓN', allLabels.slice(1)),
    objetivo: extract('Objetivo Esperable/Deseable', allLabels.slice(2)),
    fortalezas: extract('Puntos Fuertes', allLabels.slice(3)),
    debilidades: extract('Puntos Débiles', allLabels.slice(4)),
    causas: extract('Causas de los puntos débiles', allLabels.slice(5)),
    preguntas: extract('Elaboración de la/s Pregunta/s', allLabels.slice(6)),
    objetivosAprendizaje: extract('Objetivos de Aprendizaje', allLabels.slice(7)),
    mecanismos: extract(
      'Mecanismo/s para alcanzar el aprendizaje',
      allLabels.slice(8)
    ),
  };
}

/** Convierte líneas tipo "- texto" en párrafos con viñeta; el resto en párrafo normal */
function buildContentParagraphs(text: string): Paragraph[] {
  if (!text) {
    return [new Paragraph({ text: '(Sin información)', italics: true } as any)];
  }

  const lines = text
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  return lines.map((line) => {
    const isBullet = /^[-*•]\s*/.test(line);
    const content = line.replace(/^[-*•]\s*/, '');

    if (isBullet) {
      return new Paragraph({
        text: content,
        bullet: { level: 0 },
        spacing: { after: 100 },
      });
    }

    return new Paragraph({
      children: [new TextRun(content)],
      spacing: { after: 100 },
    });
  });
}

function sectionHeading(text: string): Paragraph {
  return new Paragraph({
    text,
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 240, after: 120 },
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const draft: string = body.draft || '';
    const residentName: string = body.residentName || '';
    const date: string = body.date || '';

    if (!draft.trim()) {
      return NextResponse.json(
        { error: 'No se ha recibido contenido del borrador.' },
        { status: 400 }
      );
    }

    const sections = parseDraft(draft);

    const doc = new Document({
      sections: [
        {
          properties: {},
          children: [
            new Paragraph({
              text: 'Análisis de Incidente Crítico',
              heading: HeadingLevel.TITLE,
              alignment: AlignmentType.CENTER,
              spacing: { after: 80 },
            }),
            new Paragraph({
              text: 'Unidad Docente Multiprofesional de Salud Mental (UDMSM-IB)',
              alignment: AlignmentType.CENTER,
              spacing: { after: 240 },
              children: [
                new TextRun({
                  text: 'Unidad Docente Multiprofesional de Salud Mental (UDMSM-IB)',
                  italics: true,
                  color: '595959',
                }),
              ],
            }),

            new Paragraph({
              children: [
                new TextRun({ text: 'Residente: ', bold: true }),
                new TextRun(residentName || '_______________________'),
              ],
              spacing: { after: 60 },
            }),
            new Paragraph({
              children: [
                new TextRun({ text: 'Fecha: ', bold: true }),
                new TextRun(date || '_______________________'),
              ],
              spacing: { after: 60 },
            }),
            new Paragraph({
              children: [
                new TextRun({ text: 'Tutor/a (revisión): ', bold: true }),
                new TextRun('_______________________'),
              ],
              spacing: { after: 200 },
            }),

            sectionHeading('Descripción de la situación'),
            ...buildContentParagraphs(sections.descripcion),

            sectionHeading('Análisis de lo sucedido'),
            new Paragraph({
              children: [new TextRun({ text: 'Objetivo esperable/deseable', bold: true })],
              spacing: { after: 60 },
            }),
            ...buildContentParagraphs(sections.objetivo),

            new Paragraph({
              children: [new TextRun({ text: 'Puntos fuertes', bold: true })],
              spacing: { before: 120, after: 60 },
            }),
            ...buildContentParagraphs(sections.fortalezas),

            new Paragraph({
              children: [new TextRun({ text: 'Puntos débiles', bold: true })],
              spacing: { before: 120, after: 60 },
            }),
            ...buildContentParagraphs(sections.debilidades),

            new Paragraph({
              children: [new TextRun({ text: 'Causas de los puntos débiles', bold: true })],
              spacing: { before: 120, after: 60 },
            }),
            ...buildContentParagraphs(sections.causas),

            sectionHeading('Acciones de mejora'),
            new Paragraph({
              children: [new TextRun({ text: 'Pregunta(s) formulada(s)', bold: true })],
              spacing: { after: 60 },
            }),
            ...buildContentParagraphs(sections.preguntas),

            new Paragraph({
              children: [new TextRun({ text: 'Objetivos de aprendizaje', bold: true })],
              spacing: { before: 120, after: 60 },
            }),
            ...buildContentParagraphs(sections.objetivosAprendizaje),

            new Paragraph({
              children: [new TextRun({ text: 'Mecanismo(s) para alcanzar el aprendizaje', bold: true })],
              spacing: { before: 120, after: 60 },
            }),
            ...buildContentParagraphs(sections.mecanismos),

            new Paragraph({
              spacing: { before: 400 },
              children: [
                new TextRun({
                  text: 'Recuerda discutir este análisis con tu tutor/a y completar la fecha de revisión.',
                  italics: true,
                  color: '595959',
                }),
              ],
            }),
          ],
        },
      ],
    });

    const buffer = await Packer.toBuffer(doc);

    return new NextResponse(new Uint8Array(buffer), {
      status: 200,
      headers: {
        'Content-Type':
          'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'Content-Disposition': 'attachment; filename="incidente_critico.docx"',
      },
    });
  } catch (err: any) {
    console.error('Error en /api/report:', err);
    return NextResponse.json(
      { error: 'Error al generar el documento.' },
      { status: 500 }
    );
  }
}
