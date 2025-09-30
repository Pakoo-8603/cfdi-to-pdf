import { type XmlNodeInterface } from '@nodecfdi/cfdi-core/types';
import { type Content, type TableCell } from 'pdfmake/interfaces.js';
import { toCurrency } from '../../src/utils/currency.js';
import { getCfdi32Attribute } from '../utils/cfdi32_attribute.js';

const genericCfdi32DetailsInfoContent = (
  comprobante: XmlNodeInterface,
  primaryColor: string,
): Content => {
  const total = getCfdi32Attribute(comprobante, 'Total');
  const moneda = getCfdi32Attribute(comprobante, 'Moneda');
  const metodoDePago = getCfdi32Attribute(comprobante, 'MetodoDePago', 'metodoDePago');
  const formaDePago = getCfdi32Attribute(comprobante, 'FormaDePago', 'formaDePago');
  const tipoCambio = getCfdi32Attribute(comprobante, 'TipoCambio', 'tipoCambio');

  const detailsInfo: TableCell[][] = [
    [
      {
        text: ['Importe con letra: ', toCurrency(total === '' ? 0 : Number(total), moneda === '' ? 'MXN' : moneda)],
        alignment: 'center',
        colSpan: 4,
        style: ['tableSubtitleHeader'],
      },
      '',
      '',
      '',
    ],
  ];

  const comprobanteInfo: TableCell[] = [
    {
      text: [
        { text: 'Método de Pago: ', color: primaryColor, bold: true },
        { text: metodoDePago },
      ],
      alignment: 'center',
    },
    {
      text: [
        { text: 'Forma de Pago: ', color: primaryColor, bold: true },
        { text: formaDePago },
      ],
      alignment: 'center',
    },
  ];

  comprobanteInfo.push(
    {
      text: [{ text: 'Moneda: ', color: primaryColor, bold: true }, { text: moneda }],
      alignment: 'center',
    },
    {
      text: [{ text: 'Tipo cambio: ', color: primaryColor, bold: true }, { text: tipoCambio }],
      alignment: 'center',
    },
  );

  detailsInfo.push(comprobanteInfo);

  return {
    table: {
      widths: ['38%', '38%', '12%', '12%'],
      body: detailsInfo,
      dontBreakRows: true,
    },
    layout: 'tableLayout',
  };
};

export default genericCfdi32DetailsInfoContent;
