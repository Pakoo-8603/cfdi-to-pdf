import { type XmlNodeInterface } from '@nodecfdi/cfdi-core/types';
import { type Content, type TableCell } from 'pdfmake/interfaces.js';
import { formatCurrency } from '../../src/utils/currency.js';
import { getCfdi32Attribute, getCfdi32SearchAttribute } from '../utils/cfdi32_attribute.js';

const buildTaxesTable = (
  impuestos: XmlNodeInterface[],
  primaryColor: string,
  bgGrayColor: string,
): TableCell => {
  return {
    table: {
      widths: ['40%', '30%', '30%'],
      body: [
        [
          { text: 'Impuesto', style: ['tableSubtitleHeader'], color: primaryColor },
          { text: 'Tasa', style: ['tableSubtitleHeader'], color: primaryColor },
          { text: 'Importe', style: ['tableSubtitleHeader'], color: primaryColor },
        ],
        ...impuestos.map((impuesto) => {
          return [
            { text: getCfdi32Attribute(impuesto, 'Impuesto'), fillColor: bgGrayColor },
            {
              text: getCfdi32Attribute(impuesto, 'Tasa') || getCfdi32Attribute(impuesto, 'TasaOCuota'),
              fillColor: bgGrayColor,
            },
            {
              text: formatCurrency(getCfdi32Attribute(impuesto, 'Importe')),
              alignment: 'right',
              fillColor: bgGrayColor,
            },
          ];
        }),
      ],
      dontBreakRows: true,
    },
    layout: 'tableLayout',
  };
};

const genericCfdi32TotalesContent = (
  comprobante: XmlNodeInterface,
  primaryColor: string,
  bgGrayColor: string,
): Content => {
  const totalesContent: TableCell[][] = [];
  const totalImpuestosTrasladados = getCfdi32SearchAttribute(
    comprobante,
    'cfdi:Impuestos',
    'TotalImpuestosTrasladados',
  );
  const totalImpuestosRetenidos = getCfdi32SearchAttribute(
    comprobante,
    'cfdi:Impuestos',
    'TotalImpuestosRetenidos',
  );

  const traslados = comprobante.searchNodes('cfdi:Impuestos', 'cfdi:Traslados', 'cfdi:Traslado');
  const retenciones = comprobante.searchNodes('cfdi:Impuestos', 'cfdi:Retenciones', 'cfdi:Retencion');

  const tableTotales: TableCell[][] = [
    [
      { text: 'Subtotal', alignment: 'right' },
      { text: '$', color: primaryColor, alignment: 'center', bold: true },
      { text: formatCurrency(getCfdi32Attribute(comprobante, 'SubTotal')), alignment: 'right' },
    ],
    [
      { text: 'Descuento', alignment: 'right' },
      { text: '$', color: primaryColor, alignment: 'center', bold: true },
      { text: formatCurrency(getCfdi32Attribute(comprobante, 'Descuento')), alignment: 'right' },
    ],
    [
      { text: 'Traslados', alignment: 'right' },
      { text: '$', color: primaryColor, alignment: 'center', bold: true },
      { text: formatCurrency(totalImpuestosTrasladados), alignment: 'right' },
    ],
    [
      { text: 'Retenciones', alignment: 'right' },
      { text: '$', color: primaryColor, alignment: 'center', bold: true },
      { text: formatCurrency(totalImpuestosRetenidos), alignment: 'right' },
    ],
  ];

  const taxesTables: (TableCell | '')[] = [];
  if (traslados.length > 0) {
    taxesTables.push(buildTaxesTable(traslados, primaryColor, bgGrayColor));
  }

  if (retenciones.length > 0) {
    taxesTables.push(buildTaxesTable(retenciones, primaryColor, bgGrayColor));
  }

  if (taxesTables.length === 0) {
    taxesTables.push('');
  }

  totalesContent.push([
    {
      table: {
        widths: ['*', '10%', 'auto'],
        body: tableTotales,
        dontBreakRows: true,
      },
      layout: 'tableLayout',
      fillColor: bgGrayColor,
      border: [false, false, false, true],
    },
    taxesTables[0] ?? '',
    taxesTables[1] ?? '',
  ]);

  totalesContent.push([
    '',
    {
      style: 'tableHeader',
      text: `Total ${getCfdi32Attribute(comprobante, 'Moneda')}`,
      alignment: 'right',
      margin: [2, 5, 2, 2],
      fillColor: primaryColor,
      fontSize: 14,
    },
    {
      text: formatCurrency(getCfdi32Attribute(comprobante, 'Total')),
      alignment: 'right',
      fillColor: primaryColor,
      style: 'tableHeader',
    },
  ]);

  return {
    table: {
      widths: ['38%', '28%', '34%'],
      body: totalesContent,
      dontBreakRows: true,
    },
    layout: 'tableLayout',
  };
};

export default genericCfdi32TotalesContent;
