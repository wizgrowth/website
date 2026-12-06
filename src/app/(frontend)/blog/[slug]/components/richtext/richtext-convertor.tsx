import React from 'react';
import { RichText, JSXConvertersFunction } from '@payloadcms/richtext-lexical/react';
import type {
  SerializedEditorState,
  SerializedLexicalNode,
} from '@payloadcms/richtext-lexical/lexical';
import type { DefaultNodeTypes } from '@payloadcms/richtext-lexical';
import { headingConverter } from './heading-convertor';
import { blockConverter } from './block-convertor';
import { linkConverter } from './link-convertor';

// Merge with default converters
const jsxConverters: JSXConvertersFunction<DefaultNodeTypes> = ({ defaultConverters }) => ({
  ...defaultConverters,
  ...linkConverter(defaultConverters),
  ...headingConverter,
  ...blockConverter,
});

export const RichTextConverterComponent = ({
  data,
}: {
  data: SerializedEditorState<SerializedLexicalNode>;
}) => {
  return <RichText data={data} converters={jsxConverters} />;
};
