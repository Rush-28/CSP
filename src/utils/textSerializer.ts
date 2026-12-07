import { ContentBlock, Practical, PracticalSection, SectionCategory } from '../types/practical';

function formatPlainTable(
  headers: string[],
  rows: string[][],
  title?: string,
  footerNote?: string
): string {
  const lines: string[] = [];
  if (title) {
    lines.push(title);
  }

  const allRows = [headers, ...rows];
  const colWidths = headers.map((_, colIdx) => {
    const maxLen = Math.max(
      ...allRows.map((row) => (row[colIdx] ?? '').length),
      8
    );
    return Math.min(maxLen, 48);
  });

  const padCell = (val: string, width: number) => {
    const clean = val.replace(/\s+/g, ' ').trim();
    if (clean.length <= width) {
      return clean.padEnd(width, ' ');
    }
    return clean;
  };

  const formatRow = (row: string[]) =>
    '| ' +
    headers
      .map((_, i) => padCell(row[i] ?? '', colWidths[i]))
      .join(' | ') +
    ' |';

  const separator =
    '+-' + colWidths.map((w) => '-'.repeat(w)).join('-+-') + '-+';

  lines.push(separator);
  lines.push(formatRow(headers));
  lines.push(separator);
  for (const row of rows) {
    lines.push(formatRow(row));
  }
  lines.push(separator);

  if (footerNote) {
    lines.push(footerNote);
  }

  return lines.join('\n');
}

function serializeBlock(block: ContentBlock): string {
  switch (block.type) {
    case 'paragraph':
      return block.leadLabel ? `${block.leadLabel}: ${block.text}` : block.text;

    case 'subheading':
      return `\n${block.text}\n${'-'.repeat(Math.min(block.text.length, 60))}`;

    case 'numberedSteps': {
      const isStep = block.labelStyle !== 'number';
      return block.items
        .map((item) => {
          const prefix = isStep ? `Step ${item.num}: ` : `${item.num}. `;
          const base = `${prefix}${item.text}`;
          if (item.command) {
            return `${base}\n   Command:\n${item.command
              .split('\n')
              .map((l) => `     ${l}`)
              .join('\n')}`;
          }
          return base;
        })
        .join('\n');
    }

    case 'bullets':
      return block.items
        .map((item) =>
          item.lead ? `- ${item.lead}: ${item.text}` : `- ${item.text}`
        )
        .join('\n');

    case 'table':
      return formatPlainTable(
        block.headers,
        block.rows,
        block.title,
        block.footerNote
      );

    case 'code': {
      const parts: string[] = [];
      if (block.title) {
        parts.push(`[${block.title}]`);
      }
      parts.push(block.code);
      if (block.note) {
        parts.push(block.note);
      }
      return parts.join('\n\n');
    }

    case 'image':
      return `[Diagram: ${block.caption}]`;

    case 'qa':
      return block.items
        .map((item) => {
          const prefix = item.num ? `${item.num}. ` : '• ';
          const lines = [`${prefix}${item.question}`];
          if (item.answer) {
            lines.push(`   ${item.answer}`);
          }
          if (item.bullets) {
            for (const b of item.bullets) {
              lines.push(b.lead ? `   - ${b.lead}: ${b.text}` : `   - ${b.text}`);
            }
          }
          return lines.join('\n');
        })
        .join('\n\n');

    case 'note':
      return block.text;
  }
}

export function serializeSection(section: PracticalSection): string {
  const heading = section.title;
  const underline = '-'.repeat(Math.min(heading.length, 72));
  const body = section.blocks.map(serializeBlock).join('\n\n');
  return `${heading}\n${underline}\n${body}`;
}

export function serializeCategory(
  practical: Practical,
  category: SectionCategory
): string {
  const matching = practical.sections.filter((s) => s.category === category);
  if (matching.length === 0) return '';
  return matching.map(serializeSection).join('\n\n');
}

export function serializePractical(practical: Practical): string {
  const divider = '='.repeat(78);
  const headerLines = [
    divider,
    practical.numberLabel.toUpperCase(),
    practical.title,
  ];
  if (practical.manualSubtitle) {
    headerLines.push(practical.manualSubtitle);
  }
  headerLines.push(divider);

  const sectionsText = practical.sections.map(serializeSection).join('\n\n\n');
  return `${headerLines.join('\n')}\n\n${sectionsText}\n`;
}

export function serializeAllPracticals(practicals: Practical[]): string {
  const banner = [
    '==============================================================================',
    'CLOUD COMPUTING PRACTICAL JOURNAL',
    'Complete Collection of All 11 Practicals',
    '==============================================================================',
  ].join('\n');

  return `${banner}\n\n${practicals.map(serializePractical).join('\n\n')}`;
}
