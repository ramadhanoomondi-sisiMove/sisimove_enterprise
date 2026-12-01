
'use client';

export interface AccountingReportExportColumn<Row> {
  readonly id: string;
  readonly header: string;
  readonly value: (
    row: Row,
  ) => string | number | boolean | null | undefined;
}

export interface AccountingReportExportProps<Row> {
  readonly filename: string;
  readonly title: string;
  readonly columns: readonly AccountingReportExportColumn<Row>[];
  readonly rows: readonly Row[];
  readonly disabled?: boolean;
  readonly className?: string;
}

function escapeCsvValue(
  value: string | number | boolean | null | undefined,
): string {
  if (value === null || value === undefined) {
    return '';
  }

  const text = String(value);

  if (/[",\r\n]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }

  return text;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function normalizeFilename(filename: string): string {
  const sanitized = filename
    .trim()
    .replace(/[^a-zA-Z0-9-_]+/g, '-')
    .replace(/^-+|-+$/g, '');

  return sanitized || 'accounting-report';
}

export function AccountingReportExport<Row>({
  filename,
  title,
  columns,
  rows,
  disabled = false,
  className,
}: AccountingReportExportProps<Row>) {
  const canExport =
    !disabled &&
    columns.length > 0 &&
    rows.length > 0;

  function handleCsvExport() {
    if (!canExport) {
      return;
    }

    const headerRow = columns
      .map((column) => escapeCsvValue(column.header))
      .join(',');

    const dataRows = rows.map((row) =>
      columns
        .map((column) => escapeCsvValue(column.value(row)))
        .join(','),
    );

    const csvContent = [
      headerRow,
      ...dataRows,
    ].join('\r\n');

    const blob = new Blob(
      ['\uFEFF', csvContent],
      { type: 'text/csv;charset=utf-8;' },
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = `${normalizeFilename(filename)}.csv`;
    link.style.display = 'none';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  }

  function handlePdfExport() {
    if (!canExport) {
      return;
    }

    const printWindow = window.open('', '_blank');

    if (!printWindow) {
      return;
    }

    const headerCells = columns
      .map(
        (column) =>
          `<th>${escapeHtml(column.header)}</th>`,
      )
      .join('');

    const bodyRows = rows
      .map((row) => {
        const cells = columns
          .map((column) => {
            const value = column.value(row);

            return `<td>${escapeHtml(
              value === null || value === undefined
                ? ''
                : String(value),
            )}</td>`;
          })
          .join('');

        return `<tr>${cells}</tr>`;
      })
      .join('');

    const documentTitle = escapeHtml(title);

    printWindow.document.write(`
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="UTF-8" />
          <meta
            name="viewport"
            content="width=device-width, initial-scale=1.0"
          />
          <title>${documentTitle}</title>

          <style>
            :root {
              --brand: #2563eb;
              --background: #ffffff;
              --background-subtle: #f8fafc;
              --surface: #ffffff;
              --foreground: #0f172a;
              --foreground-secondary: #475569;
              --border: #e2e8f0;
              --radius-md: 0.75rem;
            }

            *,
            *::before,
            *::after {
              box-sizing: border-box;
            }

            body {
              margin: 32px;
              background: var(--background);
              color: var(--foreground);
              font-family:
                Inter,
                ui-sans-serif,
                system-ui,
                -apple-system,
                BlinkMacSystemFont,
                "Segoe UI",
                sans-serif;
              font-size: 11px;
              line-height: 1.5;
            }

            h1 {
              margin: 0 0 6px;
              color: var(--foreground);
              font-size: 20px;
              font-weight: 700;
            }

            .report-meta {
              margin-bottom: 24px;
              color: var(--foreground-secondary);
              font-size: 10px;
            }

            .report-table-wrapper {
              width: 100%;
              overflow: visible;
              border: 1px solid var(--border);
              border-radius: var(--radius-md);
            }

            table {
              width: 100%;
              border-collapse: collapse;
              background: var(--surface);
            }

            th,
            td {
              padding: 8px;
              border-bottom: 1px solid var(--border);
              text-align: left;
              vertical-align: top;
              overflow-wrap: anywhere;
            }

            th {
              background: var(--background-subtle);
              color: var(--foreground-secondary);
              font-size: 10px;
              font-weight: 700;
            }

            tbody tr:last-child td {
              border-bottom: none;
            }

            tr {
              page-break-inside: avoid;
              break-inside: avoid;
            }

            thead {
              display: table-header-group;
            }

            @page {
              size: landscape;
              margin: 15mm;
            }

            @media print {
              body {
                margin: 0;
              }

              .report-table-wrapper {
                border-radius: 0;
              }

              th {
                print-color-adjust: exact;
                -webkit-print-color-adjust: exact;
              }
            }
          </style>
        </head>

        <body>
          <h1>${documentTitle}</h1>

          <div class="report-meta">
            ${escapeHtml(normalizeFilename(filename))}
          </div>

          <div class="report-table-wrapper">
            <table>
              <thead>
                <tr>${headerCells}</tr>
              </thead>

              <tbody>
                ${bodyRows}
              </tbody>
            </table>
          </div>
        </body>
      </html>
    `);

    printWindow.document.close();

    printWindow.onload = () => {
      printWindow.focus();
      printWindow.print();
    };

    printWindow.onafterprint = () => {
      printWindow.close();
    };
  }

  const buttonClassName = [
    'inline-flex items-center justify-center',
    'rounded-[var(--radius-md)]',
    'border border-[var(--border)]',
    'bg-[var(--surface)]',
    'px-4 py-2',
    'text-sm font-medium',
    'text-[var(--foreground)]',
    'transition-colors',
    'hover:bg-[var(--background-subtle)]',
    'focus-visible:outline-2',
    'focus-visible:outline-[var(--brand)]',
    'focus-visible:outline-offset-2',
    'disabled:cursor-not-allowed',
    'disabled:opacity-50',
  ].join(' ');

  return (
    <div
      className={[
        'flex flex-wrap items-center gap-2',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <button
        type="button"
        onClick={handleCsvExport}
        disabled={!canExport}
        className={buttonClassName}
      >
        Export CSV
      </button>

      <button
        type="button"
        onClick={handlePdfExport}
        disabled={!canExport}
        className={buttonClassName}
      >
        Export PDF
      </button>
    </div>
  );
}
