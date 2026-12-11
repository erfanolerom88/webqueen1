export type StudioMode = 'designer' | 'customer';

export type ViewportMode = 'desktop' | 'tablet' | 'mobile';

export type PropFieldType = 'text' | 'textarea' | 'select' | 'boolean' | 'number';

export interface PropMeta {
  name: string;
  label: string;
  type: PropFieldType;
  options?: string[];
  defaultValue: string | boolean | number;
  /** Only props with editableByCustomer: true can be changed in Customer Content-Only Mode */
  editableByCustomer?: boolean;
}

export interface ComponentMeta {
  type: string;
  label: string;
  category: 'Core' | 'FX' | '3D' | 'Commerce' | 'Layout';
  description: string;
  props: PropMeta[];
}

export interface StudioBlock {
  id: string;
  type: string;
  props: Record<string, string | boolean | number>;
}

export interface StudioLayoutConfig {
  direction: 'column' | 'row';
  gap: '2' | '4' | '6' | '8';
  maxWidth: 'sm' | 'md' | 'lg' | 'full';
}

export interface StudioPageSeo {
  metaTitle: string;
  metaDescription: string;
  ogImage: string;
  canonicalUrl: string;
  noIndex: boolean;
}

export interface StudioPageDocument {
  id: string;
  slug: string;
  layout: StudioLayoutConfig;
  seo: StudioPageSeo;
  blocks: StudioBlock[];
}
