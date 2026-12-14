import data from '../data/pressly-collections.json';
export const {collections,prefix}=data;
export const tagsFor=story=>collections.flatMap(c=>(story.tags||[]).filter(t=>Object.hasOwn(c.links,t)).map(label=>({label,href:c.links[label]})));
