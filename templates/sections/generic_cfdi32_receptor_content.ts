import { type XmlNodeInterface } from '@nodecfdi/cfdi-core/types';
import { type Content } from 'pdfmake/interfaces.js';
import CfdiData from '../../src/cfdi_data.js';
import { getCfdi32Attribute } from '../utils/cfdi32_attribute.js';

const buildAddress = (receptor: XmlNodeInterface): string => {
  const domicilio = receptor.searchNode('cfdi:Domicilio');
  if (!domicilio) {
    return '';
  }

  const parts = [
    getCfdi32Attribute(domicilio, 'Calle'),
    getCfdi32Attribute(domicilio, 'NoExterior'),
    getCfdi32Attribute(domicilio, 'NoInterior'),
    getCfdi32Attribute(domicilio, 'Colonia'),
    getCfdi32Attribute(domicilio, 'Localidad'),
    getCfdi32Attribute(domicilio, 'Municipio'),
    getCfdi32Attribute(domicilio, 'Estado'),
    getCfdi32Attribute(domicilio, 'Pais'),
    getCfdi32Attribute(domicilio, 'CodigoPostal'),
  ].filter((value) => value !== '');

  return parts.join(', ');
};

const genericCfdi32ReceptorContent = (
  data: CfdiData,
  primaryColor: string,
  bgGrayColor: string,
): Content => {
  const receptor = data.receptor();
  const razonSocial = getCfdi32Attribute(receptor, 'Nombre');
  const rfc = getCfdi32Attribute(receptor, 'Rfc');
  const numRegIdTrib = getCfdi32Attribute(receptor, 'NumRegIdTrib');
  const domicilio = buildAddress(receptor);

  const additionalRows = [] as { text: any }[];
  if (domicilio !== '') {
    additionalRows.push({
      text: [
        { text: 'Domicilio: ', color: primaryColor, bold: true },
        { text: domicilio },
      ],
    });
  }

  if (numRegIdTrib !== '') {
    additionalRows.push({
      text: [
        { text: 'Número Id Trib.: ', color: primaryColor, bold: true },
        { text: numRegIdTrib },
      ],
    });
  }

  if (additionalRows.length === 0) {
    additionalRows.push({ text: '' });
  }

  return {
    table: {
      widths: ['49.5%', '*', '49.5%'],
      body: [
        [
          { text: 'Datos del receptor', style: ['tableSubtitleHeader'], color: primaryColor },
          '',
          {
            text: 'Datos adicionales receptor',
            style: ['tableSubtitleHeader'],
            color: primaryColor,
          },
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
              body: additionalRows.map((row) => [row]),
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

export default genericCfdi32ReceptorContent;
