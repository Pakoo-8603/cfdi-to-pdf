import { type Content } from 'pdfmake/interfaces.js';
import CfdiData from '../../src/cfdi_data.js';
import { getCfdi32Attribute } from '../utils/cfdi32_attribute.js';

const genericCfdi32EmisorContent = (
  data: CfdiData,
  primaryColor: string,
  bgGrayColor: string,
): Content => {
  const comprobante = data.comprobante();
  const emisor = data.emisor();
  const regimen = emisor.searchNode('cfdi:RegimenFiscal');

  const razonSocial = getCfdi32Attribute(emisor, 'Nombre');
  const rfc = getCfdi32Attribute(emisor, 'Rfc');
  const numCertificado = getCfdi32Attribute(comprobante, 'NoCertificado');
  const regimenFiscal = regimen ? getCfdi32Attribute(regimen, 'Regimen') : '';

  return {
    table: {
      widths: ['49.5%', '*', '49.5%'],
      body: [
        [
          { text: 'Datos del emisor', style: ['tableSubtitleHeader'], color: primaryColor },
          '',
          { text: 'Datos adicionales emisor', style: ['tableSubtitleHeader'], color: primaryColor },
        ],
        [
          {
            fillColor: bgGrayColor,
            table: {
              widths: ['*'],
              body: [
                [{ text: razonSocial, style: ['subHeader'], color: primaryColor }],
                [
                  {
                    text: [
                      { text: 'RFC: ', color: primaryColor, bold: true },
                      { text: rfc },
                    ],
                  },
                ],
              ],
            },
            layout: 'tableLayout',
            border: [false, false, false, true],
          },
          '',
          {
            fillColor: bgGrayColor,
            table: {
              widths: ['*'],
              body: [
                [
                  {
                    text: [
                      { text: 'Número de certificado: ', color: primaryColor, bold: true },
                      { text: numCertificado },
                    ],
                  },
                ],
                [
                  {
                    text: [
                      { text: 'Régimen fiscal: ', color: primaryColor, bold: true },
                      { text: regimenFiscal },
                    ],
                  },
                ],
              ],
            },
            layout: 'tableLayout',
            border: [false, false, false, true],
          },
        ],
      ],
    },
    layout: 'tableLayout',
  };
};

export default genericCfdi32EmisorContent;
