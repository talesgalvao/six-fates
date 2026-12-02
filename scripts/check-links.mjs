// Confere o site montado (dist/): cada link interno leva a uma página e a uma âncora (#id) que existem,
// e nenhuma página repete um id.
// Uso: npm run build && node scripts/check-links.mjs
import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const base = (fs.readFileSync('dist/index.html', 'utf8').match(/href="([^"]*)\/_astro\//) || [, ''])[1];
const files = [];
(function walk(d) {
	for (const f of fs.readdirSync(d)) {
		const p = path.join(d, f);
		if (fs.statSync(p).isDirectory()) walk(p);
		else if (f.endsWith('.html')) files.push(p);
	}
})(dist);
const ids = new Map();
for (const f of files) ids.set(f, new Set([...fs.readFileSync(f, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
const bad = [];
for (const f of files) {
	const all = [...fs.readFileSync(f, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
	const dup = [...new Set(all.filter((x, i) => all.indexOf(x) !== i))];
	if (dup.length) bad.push(`${path.relative(dist, f)}: ids repetidos: ${dup.join(', ')}`);
}
let total = 0;
for (const f of files) {
	const html = fs.readFileSync(f, 'utf8');
	const pageUrl = '/' + path.relative(dist, f).replace(/index\.html$/, '').replace(/\\/g, '/');
	for (const [, href] of html.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)) {
		if (/^(https?:|mailto:)/.test(href)) continue;
		total++;
		const u = new URL(href, 'http://x' + base + pageUrl);
		if (!u.pathname.startsWith(base + '/')) { bad.push(`${pageUrl}: ${href} (fora da base)`); continue; }
		let rel = u.pathname.slice(base.length);
		let target = path.join(dist, rel, rel.endsWith('/') ? 'index.html' : '');
		if (!fs.existsSync(target) && fs.existsSync(target + '.html')) target += '.html';
		if (!fs.existsSync(target) || fs.statSync(target).isDirectory()) { bad.push(`${pageUrl}: ${href} (página não existe)`); continue; }
		const h = decodeURIComponent(u.hash.slice(1));
		if (h && h !== '_top' && !ids.get(target).has(h)) bad.push(`${pageUrl}: ${href} (âncora não existe)`);
	}
}
console.log(`${files.length} páginas, ${total} links internos, ${bad.length} quebrados`);
for (const b of [...new Set(bad)]) console.log('  ' + b);
process.exitCode = bad.length ? 1 : 0;
