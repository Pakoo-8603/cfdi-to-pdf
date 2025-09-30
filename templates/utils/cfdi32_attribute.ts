import { type XmlNodeInterface } from '@nodecfdi/cfdi-core/types';

const normalizeAttributeNames = (attribute: string): string[] => {
  const lowerFirst = attribute.length > 0 ? attribute[0].toLowerCase() + attribute.slice(1) : attribute;
  const lowerCase = attribute.toLowerCase();
  return Array.from(new Set([attribute, lowerFirst, lowerCase]));
};

export const getCfdi32Attribute = (node: XmlNodeInterface, attribute: string, ...aliases: string[]): string => {
  const names = [...normalizeAttributeNames(attribute), ...aliases];
  for (const name of names) {
    const value = node.getAttribute(name);
    if (value !== '') {
      return value;
    }
  }

  return '';
};

export const getCfdi32SearchAttribute = (
  node: XmlNodeInterface,
  element: string,
  attribute: string,
  ...aliases: string[]
): string => {
  const names = [...normalizeAttributeNames(attribute), ...aliases];
  for (const name of names) {
    const value = node.searchAttribute(element, name);
    if (value !== '') {
      return value;
    }
  }

  return '';
};
