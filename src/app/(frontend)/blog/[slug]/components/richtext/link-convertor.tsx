import React from 'react';
import type { JSXConverter, JSXConverters } from '@payloadcms/richtext-lexical/react';
import type {
  DefaultNodeTypes,
  SerializedAutoLinkNode,
  SerializedLinkNode,
} from '@payloadcms/richtext-lexical';
import { normaliseLinkHref } from './link-href';

// Runs Payload's own link converter, then replaces only the address on the <a> it returns. The new-tab
// and rel attributes (and anything Payload adds later) therefore stay exactly what the default produces.
// An internal-document link (linkType "internal") comes out of the default as "#", which the rule leaves alone.
function withNormalisedHref<TNode extends SerializedLinkNode | SerializedAutoLinkNode>(
  converter: JSXConverter<TNode> | undefined,
): JSXConverter<TNode> {
  return (args) => {
    const rendered = typeof converter === 'function' ? converter(args) : converter;
    if (!React.isValidElement<{ href?: unknown }>(rendered) || rendered.type !== 'a')
      return rendered;
    const { href } = rendered.props;
    return typeof href === 'string'
      ? React.cloneElement(rendered, { href: normaliseLinkHref(href) })
      : rendered;
  };
}

// Both node types an editor can produce: a link chosen in the toolbar, and a URL the editor auto-linked.
export const linkConverter = (
  defaultConverters: JSXConverters<DefaultNodeTypes>,
): JSXConverters<SerializedLinkNode | SerializedAutoLinkNode> => ({
  link: withNormalisedHref(defaultConverters.link),
  autolink: withNormalisedHref(defaultConverters.autolink),
});
