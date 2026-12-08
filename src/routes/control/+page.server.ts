import type { PageServerLoad } from './$types';

export const load: PageServerLoad = () => ({
  workspace: {
    name: 'Curriculum',
    publishedSource: 'content/curriculum/',
    publishingMode: 'Git-backed release workflow'
  }
});
