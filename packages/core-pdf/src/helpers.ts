import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

export interface DocLine {
  label?: string;
  value: string;
}

export interface DocSection {
  heading?: string;
  lines: DocLine[];
}

/**
 * Minimal, dependency-light PDF builder shared by all renderers. Produces a
 * clean single-page (auto-paginating) document with a title and labelled
 * sections. Pixel-faithful legal templates are a later milestone.
 */
export async function renderSimpleDocument(opts: {
  title: string;
  subtitle?: string;
  sections: DocSection[];
}): Promise<Uint8Array> {
  const pdf = await PDFDocument.create();
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);

  let page = pdf.addPage([612, 792]); // US Letter
  const margin = 56;
  let y = 792 - margin;

  const newPageIfNeeded = (needed: number) => {
    if (y - needed < margin) {
      page = pdf.addPage([612, 792]);
      y = 792 - margin;
    }
  };

  const draw = (
    text: string,
    size: number,
    f = font,
    color = rgb(0.1, 0.1, 0.12)
  ) => {
    newPageIfNeeded(size + 6);
    page.drawText(text, { x: margin, y, size, font: f, color });
    y -= size + 8;
  };

  draw(opts.title, 20, bold, rgb(0.11, 0.21, 0.34));
  if (opts.subtitle) draw(opts.subtitle, 11, font, rgb(0.4, 0.4, 0.45));
  y -= 8;

  for (const section of opts.sections) {
    if (section.heading) {
      y -= 4;
      draw(section.heading, 13, bold, rgb(0.11, 0.21, 0.34));
    }
    for (const line of section.lines) {
      const text = line.label ? `${line.label}: ${line.value}` : line.value;
      draw(text, 11);
    }
    y -= 6;
  }

  return pdf.save();
}
