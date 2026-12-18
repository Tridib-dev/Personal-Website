import fs from 'node:fs';
import path from 'node:path';


export function readSvg(file : string) {
    const raw = fs.readFileSync(path.join(process.cwd(), 'public' , 'illustrations' , file) , 'utf8');
    const tag = raw.match(/<svg\b[^>]*>/i)?.[0] ?? '';

    const w = parseFloat(tag.match(/\swidth="([\d.]+)/i)?.[1] ?? '100');
    const h = parseFloat(tag.match(/\sheight="([\d.]+)/i)?.[1] ?? '100');
    const viewBox = tag.match(/viewBox="([^"]+)"/i)?.[1] ?? `0 0 ${w} ${h}`;

    const inner = raw
        .replace(/<\?xml[\s\S]*?\?>/gi, '')
        .replace(/<!DOCTYPE[\s\S]*?>/gi, '')
        .replace(/<!--[\s\S]*?-->/g, '')
        .replace(/<script[\s\S]*?<\/script>/gi, '')
        .replace(/<svg\b[^>]*>/i, '')
        .replace(/<\/svg>\s*$/i, '')
        .trim();

    return { viewBox, inner };
}