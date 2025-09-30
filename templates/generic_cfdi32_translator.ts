import { type TDocumentDefinitions } from 'pdfmake/interfaces.js';
import CfdiData from '../src/cfdi_data.js';
import { type CatalogsData, type DocumentOptions, type DocumentTranslatorInterface } from '../src/types.js';
import AbstractGenericTraslator from './abstract_generic_translator.js';
import useDonat11Complement from './complements/donat11_complement.js';
import usePago10Complement from './complements/pago10_complement.js';
import usePago20Complement from './complements/pago20_complement.js';
import genericCfdi32ConceptosContent from './sections/generic_cfdi32_conceptos_content.js';
import genericCfdi32DetailsInfoContent from './sections/generic_cfdi32_details_info_content.js';
import genericCfdi32EmisorContent from './sections/generic_cfdi32_emisor_content.js';
import genericCfdi32ReceptorContent from './sections/generic_cfdi32_receptor_content.js';
import genericCfdi32TopContent from './sections/generic_cfdi32_top_content.js';
import genericCfdi32TotalesContent from './sections/generic_cfdi32_totales_content.js';
import genericFooter from './sections/generic_footer.js';
import genericStampContent from './sections/generic_stamp_content.js';

export default class GenericCfdi32Translator
  extends AbstractGenericTraslator
  implements DocumentTranslatorInterface<CfdiData>
{
  public translate(
    data: CfdiData,
    documentOptions: DocumentOptions,
    catalogs: CatalogsData,
    primaryColor: string,
    bgGrayColor: string,
  ): TDocumentDefinitions {
    const comprobante = data.comprobante();

    const cfdiContent = [
      genericCfdi32TopContent(data, primaryColor),
      this.genericSpace(2),
      genericCfdi32EmisorContent(data, primaryColor, bgGrayColor),
      this.genericSpace(2),
      genericCfdi32ReceptorContent(data, primaryColor, bgGrayColor),
      this.genericSpace(2),
      genericCfdi32ConceptosContent(comprobante, primaryColor),
      this.genericSpace(2),
      genericCfdi32TotalesContent(comprobante, primaryColor, bgGrayColor),
      this.genericSpace(),
      genericCfdi32DetailsInfoContent(comprobante, primaryColor),
      this.genericSpace(2),
    ];

    const pago10 = comprobante.searchNode('cfdi:Complemento', 'pago10:Pagos');
    if (pago10) {
      usePago10Complement(pago10, cfdiContent, catalogs, primaryColor, bgGrayColor);
    }

    const pago20 = comprobante.searchNode('cfdi:Complemento', 'pago20:Pagos');
    if (pago20) {
      usePago20Complement(pago20, cfdiContent, catalogs, primaryColor, bgGrayColor);
    }

    const donat11 = comprobante.searchNode('cfdi:Complemento', 'donat:Donatarias');
    if (donat11) {
      useDonat11Complement(donat11, cfdiContent, primaryColor, bgGrayColor);
    }

    const additionalFields = data.additionalFields();
    if (additionalFields) {
      for (const element of additionalFields) {
        cfdiContent.push(
          {
            table: {
              widths: ['*'],
              body: [[{ text: element.title, style: ['tableSubtitleHeader'], color: primaryColor }], [element.value]],
            },
            layout: 'tableLayout',
          },
          this.genericSpace(),
        );
      }
    }

    cfdiContent.push(
      genericStampContent(data.timbreFiscalDigital(), data.tfdSourceString(), data.qrUrl(), primaryColor),
    );

    return {
      ...documentOptions,
      content: cfdiContent,
      footer: (currentPage, pageCount, _) => {
        return genericFooter(currentPage, pageCount, data);
      },
    };
  }
}
