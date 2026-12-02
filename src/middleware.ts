// Depois de montar cada página (Markdown + componentes), dá o acabamento do livro só no corpo dela:
// ícones e dicas dos símbolos, cores das faixas e links automáticos (veja src/lib/postprocess.ts).
// O corpo fica entre a <div class="sl-markdown-content"> e o marcador do fim (overrides/MarkdownContent.astro).
import { defineMiddleware } from 'astro:middleware';
import { finish } from './lib/postprocess';

const START = /<div class="sl-markdown-content"[^>]*>/;
const END = /<span data-book-end[^>]*><\/span>/;

export const onRequest = defineMiddleware(async (context, next) => {
	const response = await next();
	if (!(response.headers.get('content-type') || '').includes('text/html')) return response;
	const html = await response.text();
	const a = START.exec(html);
	const b = a ? END.exec(html.slice(a.index)) : null;
	if (!a || !b) return new Response(html, response);
	const ini = a.index + a[0].length;
	const fim = a.index + b.index;
	const base = import.meta.env.BASE_URL.replace(/\/$/, '');
	let here = context.url.pathname.startsWith(base) ? context.url.pathname.slice(base.length) : context.url.pathname;
	if (!here.endsWith('/')) here += '/';
	const corpo = finish(html.slice(ini, fim), here);
	return new Response(html.slice(0, ini) + corpo + html.slice(fim + b[0].length), {
		status: response.status,
		headers: response.headers,
	});
});
