import { readFile, readdir, stat } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
import { routes } from '../src/data.js';

const errors=[];
for(const path of ['src/data.js','src/components.js','src/pages.js','public/app.js','scripts/build.mjs']) {
  try {execFileSync(process.execPath,['--check',path],{stdio:'pipe'});}catch(error){errors.push(`${path}: ${error.stderr}`);}
}
const dist=resolve('dist');
for(const route of routes) {
  const file=join(dist,route,'index.html');
  const html=await readFile(file,'utf8');
  if(!html.includes('name="robots" content="noindex,nofollow,noarchive"'))errors.push(`${route}: missing noindex`);
  if(!html.includes('lang="en"'))errors.push(`${route}: missing language`);
  if((html.match(/<h1[ >]/g)||[]).length!==1)errors.push(`${route}: invalid h1 count`);
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  if(ids.length!==new Set(ids).size)errors.push(`${route}: duplicate element IDs`);
  for(const match of html.matchAll(/\b(?:src|href)="(\/[^"#?]*)/g)) {
    let p=join(dist,match[1]);
    if(p.endsWith('/'))p=join(p,'index.html');
    try{await stat(p);}catch{errors.push(`${route}: missing ${match[1]}`);}
  }
}
if(!(await readFile(join(dist,'robots.txt'),'utf8')).includes('Disallow: /')) errors.push('robots.txt must block prototype crawling');
const headers=await readFile(join(dist,'_headers'),'utf8');
if(!headers.includes('X-Robots-Tag: noindex'))errors.push('Missing noindex response header configuration');
if(errors.length){console.error(errors.join('\n'));process.exit(1);}
console.log(`Syntax, local links, media, heading structure, unique IDs and noindex checks passed for ${routes.length} pages.`);
