<script lang="ts">
  import { DynamicZoneRenderer, getSampleStrapiPage } from '@ui/strapi-client';

  export let Hst: any;
  const page = getSampleStrapiPage();
</script>

<Hst.Story title="CMS / Strapi Dynamic Zone">
  <div style="padding: var(--ui-space-4);">
    <DynamicZoneRenderer blocks={page.blocks} />
  </div>
</Hst.Story>
