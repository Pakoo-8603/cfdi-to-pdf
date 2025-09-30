import { type Content, type TableCell } from 'pdfmake/interfaces.js';
import CfdiData from '../../src/cfdi_data.js';
import { getCfdi32Attribute } from '../utils/cfdi32_attribute.js';

const titleCase = (value: string): string => {
  if (value === '') {
    return value;
  }

  return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
};

const genericCfdi32TopContent = (data: CfdiData, primaryColor: string): Content => {
  const logo = data.logo();
  const comprobante = data.comprobante();
  const tfd = data.timbreFiscalDigital();

  const version = getCfdi32Attribute(comprobante, 'Version');
  const tipoComprobante = getCfdi32Attribute(comprobante, 'TipoDeComprobante');
  const serie = getCfdi32Attribute(comprobante, 'Serie');
  const folio = getCfdi32Attribute(comprobante, 'Folio');
  const lugarExpedicion = getCfdi32Attribute(comprobante, 'LugarExpedicion');
  const fecha = getCfdi32Attribute(comprobante, 'Fecha');

  const title = `CFDI ${version === '' ? '3.2' : version} (${titleCase(tipoComprobante)})`;

  const bodyContent: TableCell[][] = [
    [
      { text: 'Serie', style: ['tableHeader'], color: primaryColor },
      { text: 'Folio', style: ['tableHeader'], color: primaryColor },
      { text: 'Lugar de emisión', style: ['tableHeader'], color: primaryColor },
      { text: 'Fecha y hora de emisión', style: ['tableHeader'], color: primaryColor },
    ],
    [
      { text: serie },
      { text: folio },
      { text: lugarExpedicion },
      { text: fecha },
    ],
    [
      { text: 'Folio fiscal', style: ['tableHeader'], color: primaryColor, colSpan: 2 },
      '',
      { text: 'Fecha y hora de certificación', style: ['tableHeader'], color: primaryColor, colSpan: 2 },
      '',
    ],
    [
      { text: tfd.getAttribute('UUID'), colSpan: 2 },
      '',
      { text: tfd.getAttribute('FechaTimbrado'), colSpan: 2 },
      '',
    ],
  ];

  const logoSection: TableCell = logo
    ? {
        rowSpan: 2,
        margin: [0, 4, 0, 4],
        image: logo,
        fit: [150, 60],
        alignment: 'center',
      }
    : {
        rowSpan: 2,
        margin: [0, 4, 0, 4],
        text: '',
        alignment: 'center',
      };

  return {
    table: {
      widths: ['40%', '60%'],
      body: [
        [
          logoSection,
          {
            text: title,
            alignment: 'center',
            style: ['header'],
            color: primaryColor,
            border: [false, false, false, true],
          },
        ],
        [
          '',
          {
            table: {
              widths: ['15%', '15%', '35%', '35%'],
              body: bodyContent,
            },
            layout: 'tableLayout',
          },
        ],
      ],
    },
    layout: 'tableLayout',
  };
};

export default genericCfdi32TopContent;
