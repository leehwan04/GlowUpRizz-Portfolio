import names from './local-media.json';
const localNames=new Set<string>(names);
export function imageUrl(src:string){const name=src.split('/').pop();return name&&localNames.has(name)?'/assets/media/'+encodeURIComponent(name):src}
