import * as React from 'react';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/app/components/ui/breadcrumb';

export type Crumb = { label: string; href?: string };

/**
 * The trail above a page's heading ("Home / About") for the pages on the Claude look: the shadcn breadcrumb in
 * the page container. The last item is the page you are on and is not a link. The same list feeds
 * `breadcrumbSchema()`, so the visible trail and the structured data cannot disagree.
 */
export function PageBreadcrumb({ items }: { items: readonly Crumb[] }) {
  return (
    <Breadcrumb className="container pt-6 md:pt-8">
      <BreadcrumbList>
        {items.map((item, index) => {
          const current = index === items.length - 1 || !item.href;
          return (
            <React.Fragment key={`${item.label}-${index}`}>
              {index > 0 ? <BreadcrumbSeparator /> : null}
              <BreadcrumbItem>
                {current ? (
                  <BreadcrumbPage>{item.label}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink asChild>
                    <a href={item.href}>{item.label}</a>
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </React.Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
