import type { ComponentMeta, StudioBlock, StudioPageDocument } from './studio-types.js';

/**
 * Component metadata registry (.meta.ts) for Studio.
 * Defines prop schemas, defaults, and Customer Content-Only Mode permissions.
 */
export const COMPONENT_REGISTRY: ComponentMeta[] = [
  {
    type: 'fx.hero-particles',
    label: 'Hero Particles',
    category: 'FX',
    description: 'Full-width hero section with lightweight tsParticles background',
    props: [
      {
        name: 'heading',
        label: 'Heading',
        type: 'text',
        defaultValue: 'Build Faster with Studio',
        editableByCustomer: true
      },
      {
        name: 'subheading',
        label: 'Subheading',
        type: 'textarea',
        defaultValue: 'Visual page builder powered by @ui/core, @ui/motion, @ui/fx, and @ui/three.',
        editableByCustomer: true
      },
      {
        name: 'ctaLabel',
        label: 'Button Label',
        type: 'text',
        defaultValue: 'Get Started',
        editableByCustomer: true
      },
      {
        name: 'preset',
        label: 'Particle Preset',
        type: 'select',
        options: ['stars', 'network', 'floating'],
        defaultValue: 'network',
        editableByCustomer: false
      }
    ]
  },
  {
    type: 'core.feature-card',
    label: 'Feature Card',
    category: 'Core',
    description: 'Token-skinned Card with Badge and GSAP entrance animation',
    props: [
      {
        name: 'title',
        label: 'Card Title',
        type: 'text',
        defaultValue: 'Composable Design System',
        editableByCustomer: true
      },
      {
        name: 'body',
        label: 'Body Text',
        type: 'textarea',
        defaultValue: 'Every component inherits light/dark tokens and motion presets automatically.',
        editableByCustomer: true
      },
      {
        name: 'badge',
        label: 'Badge Label',
        type: 'text',
        defaultValue: 'New',
        editableByCustomer: true
      },
      {
        name: 'variant',
        label: 'Card Variant',
        type: 'select',
        options: ['elevated', 'subtle', 'outline'],
        defaultValue: 'elevated',
        editableByCustomer: false
      },
      {
        name: 'animation',
        label: 'GSAP Animation',
        type: 'select',
        options: ['none', 'fade', 'slide-up', 'scale'],
        defaultValue: 'slide-up',
        editableByCustomer: false
      }
    ]
  },
  {
    type: 'core.quick-action',
    label: 'Quick Action Card',
    category: 'Core',
    description: 'Merged combo component (Card + Badge + Button + Tooltip + Dialog)',
    props: [
      {
        name: 'title',
        label: 'Title',
        type: 'text',
        defaultValue: 'Launch Campaign',
        editableByCustomer: true
      },
      {
        name: 'description',
        label: 'Description',
        type: 'textarea',
        defaultValue: 'Review your page metadata and publish directly to production.',
        editableByCustomer: true
      },
      {
        name: 'actionLabel',
        label: 'Action Button',
        type: 'text',
        defaultValue: 'Publish Now',
        editableByCustomer: true
      },
      {
        name: 'statusLabel',
        label: 'Status Badge',
        type: 'text',
        defaultValue: 'Ready',
        editableByCustomer: true
      }
    ]
  },
  {
    type: 'core.weather-dashboard',
    label: 'Weather Dashboard',
    category: 'Core',
    description: 'Merged Clock + Calendar + Weather combo component (§5)',
    props: [
      {
        name: 'city',
        label: 'City',
        type: 'text',
        defaultValue: 'Istanbul',
        editableByCustomer: true
      },
      {
        name: 'tempC',
        label: 'Temp (°C)',
        type: 'number',
        defaultValue: 17,
        editableByCustomer: true
      },
      {
        name: 'condition',
        label: 'Condition',
        type: 'select',
        options: ['Sunny', 'Partly Cloudy', 'Rainy', 'Windy'],
        defaultValue: 'Partly Cloudy',
        editableByCustomer: true
      }
    ]
  },
  {
    type: 'fx.shader-banner',
    label: 'Shader Banner',
    category: 'FX',
    description: 'Custom WebGL gradient noise banner with text overlay',
    props: [
      {
        name: 'title',
        label: 'Banner Title',
        type: 'text',
        defaultValue: 'GPU-Accelerated Visuals',
        editableByCustomer: true
      },
      {
        name: 'subtitle',
        label: 'Subtitle',
        type: 'textarea',
        defaultValue: 'Reads --ui-color-primary and --ui-color-accent at runtime.',
        editableByCustomer: true
      }
    ]
  },
  {
    type: 'three.voxel-grid',
    label: '3D Voxel Grid',
    category: '3D',
    description: 'Lazy-loaded Threlte 5×5 voxel wave scene',
    props: [
      {
        name: 'caption',
        label: 'Caption',
        type: 'text',
        defaultValue: 'Interactive Voxel Showcase',
        editableByCustomer: true
      },
      {
        name: 'gridSize',
        label: 'Grid Size (3–6)',
        type: 'number',
        defaultValue: 5,
        editableByCustomer: false
      }
    ]
  },
  {
    type: 'three.low-poly',
    label: 'Low-Poly Viewer',
    category: '3D',
    description: 'Interactive OrbitControls low-poly 3D model viewer',
    props: [
      {
        name: 'caption',
        label: 'Caption',
        type: 'text',
        defaultValue: 'Drag to orbit the 3D mesh',
        editableByCustomer: true
      },
      {
        name: 'shape',
        label: 'Shape',
        type: 'select',
        options: ['icosahedron', 'octahedron', 'torus-knot'],
        defaultValue: 'icosahedron',
        editableByCustomer: false
      },
      {
        name: 'wireframe',
        label: 'Wireframe',
        type: 'boolean',
        defaultValue: false,
        editableByCustomer: false
      }
    ]
  },
  {
    type: 'commerce.product-grid',
    label: 'Product Grid',
    category: 'Commerce',
    description: 'Medusa.js product catalog grid using @ui/commerce-ui ProductCard',
    props: [
      {
        name: 'heading',
        label: 'Section Heading',
        type: 'text',
        defaultValue: 'Featured Hardware & Goods',
        editableByCustomer: true
      },
      {
        name: 'category',
        label: 'Filter Category',
        type: 'select',
        options: ['All', 'Lighting', 'Hardware', 'Lifestyle'],
        defaultValue: 'All',
        editableByCustomer: false
      }
    ]
  },
  {
    type: 'commerce.featured-product',
    label: 'Featured Product',
    category: 'Commerce',
    description: 'Single highlighted product block with variant selection',
    props: [
      {
        name: 'promoLabel',
        label: 'Promo Eyebrow',
        type: 'text',
        defaultValue: 'Limited Studio Drop',
        editableByCustomer: true
      },
      {
        name: 'productHandle',
        label: 'Product',
        type: 'select',
        options: ['voxel-desk-lamp', 'monolith-keycap-set', 'ceramic-studio-mug'],
        defaultValue: 'voxel-desk-lamp',
        editableByCustomer: false
      }
    ]
  }
];

export function getComponentMeta(type: string): ComponentMeta | undefined {
  return COMPONENT_REGISTRY.find((c) => c.type === type);
}

export function createBlockFromMeta(meta: ComponentMeta): StudioBlock {
  const props: Record<string, string | boolean | number> = {};
  for (const field of meta.props) {
    props[field.name] = field.defaultValue;
  }
  return {
    id: `blk_${Math.random().toString(36).slice(2, 9)}`,
    type: meta.type,
    props
  };
}

export function createInitialDocument(): StudioPageDocument {
  const heroMeta = COMPONENT_REGISTRY[0]!;
  const cardMeta = COMPONENT_REGISTRY[1]!;
  const shaderMeta = COMPONENT_REGISTRY[3]!;

  return {
    id: 'page_home',
    slug: 'home',
    layout: {
      direction: 'column',
      gap: '6',
      maxWidth: 'lg'
    },
    seo: {
      metaTitle: 'Home — Built with Studio',
      metaDescription: 'A visual page assembled in Studio using @ui/core, @ui/fx, and @ui/three.',
      ogImage: 'https://example.com/og-home.png',
      canonicalUrl: 'https://example.com/',
      noIndex: false
    },
    blocks: [
      createBlockFromMeta(heroMeta),
      createBlockFromMeta(cardMeta),
      createBlockFromMeta(shaderMeta)
    ]
  };
}
