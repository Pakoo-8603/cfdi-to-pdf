import { type XmlNodeInterface } from '@nodecfdi/cfdi-core/types';
import { type Content, type TableCell } from 'pdfmake/interfaces.js';
import { formatCurrency } from '../../src/utils/currency.js';
import { getCfdi32Attribute } from '../utils/cfdi32_attribute.js';

const genericCfdi32ConceptosContent = (
  comprobante: XmlNodeInterface,
  primaryColor: string,
): Content => {
  const conceptos = comprobante.searchNodes('cfdi:Conceptos', 'cfdi:Concepto');
  const rowsConceptos: TableCell[][] = [];
  const headerCells = [
    'No. Identificación',
    'Unidad',
    'Descripción',
    'Valor Unitario',
    'Cantidad',
    { text: 'Importe', alignment: 'center' },
    'Descuento',
  ];

  const styledHeaderCells = headerCells.map((cell) => ({
    text: cell,
    style: 'tableHeader',
    fillColor: primaryColor,
    margin: [0, 3, 0, 3],
  }));
  rowsConceptos.push(styledHeaderCells);

  for (const concepto of conceptos) {
    const cantidad = getCfdi32Attribute(concepto, 'Cantidad');
    const valorUnitario = getCfdi32Attribute(concepto, 'ValorUnitario');
    const importe = getCfdi32Attribute(concepto, 'Importe');
    const descuento = getCfdi32Attribute(concepto, 'Descuento');

    rowsConceptos.push([
      { text: getCfdi32Attribute(concepto, 'NoIdentificacion') || '---' },
      { text: getCfdi32Attribute(concepto, 'Unidad') },
      { text: getCfdi32Attribute(concepto, 'Descripcion') },
      { text: formatCurrency(valorUnitario), alignment: 'right' },
      { text: cantidad, alignment: 'center' },
      { text: formatCurrency(importe), alignment: 'right' },
      { text: descuento === '' ? '' : formatCurrency(descuento), alignment: 'right' },
    ]);
  }

  return {
    table: {
      widths: ['15%', '10%', '*', '15%', '10%', '15%', '15%'],
      body: rowsConceptos,
      dontBreakRows: true,
      headerRows: 1,
    },
    layout: 'conceptosLayout',
  };
};

export default genericCfdi32ConceptosContent;
