// O acabamento do HTML de cada página, igual ao do livro antigo (build.py):
//  - linhas da tabela de símbolos ganham endereço;
//  - Falha, Parcial, Sucesso e Crítico ganham a cor da faixa;
//  - os símbolos do jogo (🩸, ⏳...) viram ícones com dica; o par símbolo + nome vira link para o efeito;
//  - a primeira menção, na página, de habilidade, item, efeito ou inimigo vira link para o cartão dele.
// Roda no middleware (src/middleware.ts), sobre o texto da página já montada (Markdown e componentes juntos).
import symbolsData from '../data/symbols.json';
import { esc, registry, slug, url } from './book';

type Sym = (typeof symbolsData.symbols)[number];
const SYMS: Sym[] = symbolsData.symbols;
const BY_SYMBOL = new Map(SYMS.map((s) => [s.symbol, s]));
const reEsc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const RX_SIMB = new RegExp(
	'(' + [...BY_SYMBOL.keys()].sort((a, b) => b.length - a.length).map(reEsc).join('|') + ')️?',
	'g',
);
const RX_PAR = SYMS.filter((s) => s.word)
	.sort((a, b) => b.symbol.length - a.symbol.length)
	.map((s) => ({ s, rx: new RegExp(reEsc(s.symbol) + '️?([  ]+)(' + s.word + ')(?![\\wÀ-ÿ])', 'gi') }));

/** O desenho do símbolo: <svg> com <use> da folha de ícones, ou a bolinha da raridade e do risco. */
export function svgIcon(sym: string): string {
	const s = BY_SYMBOL.get(sym);
	if (!s) return esc(sym);
	if (s.dot) return `<i class="ponto p-${s.dot}"></i>`;
	return `<svg class="ic c-${s.color}" aria-hidden="true"><use href="#i-${s.icon}"/></svg>`;
}

/** Texto curto com símbolos -> HTML com os ícones, sem dica (para a própria dica). */
export function iconsOnly(t: string): string {
	return esc(t).replace(RX_SIMB, (_m, s) => svgIcon(s));
}

const TOKEN = /(<[^>]+>)/;
const tagOf = (tok: string) => /^<(\/?)([a-zA-Z0-9-]+)([^>]*)>/.exec(tok);

/** Divide o HTML em tags e textos, deixando <script>, <style> e <template> inteiros. */
function tokens(html: string): string[] {
	const out: string[] = [];
	const rx = /<(script|style|template)\b[\s\S]*?<\/\1>/gi;
	let last = 0;
	for (const m of html.matchAll(rx)) {
		out.push(...html.slice(last, m.index).split(TOKEN));
		out.push('\u0000' + m[0]);
		last = m.index! + m[0].length;
	}
	out.push(...html.slice(last).split(TOKEN));
	return out.filter((t) => t !== '');
}
const join = (toks: string[]) => toks.map((t) => (t.startsWith('\u0000') ? t.slice(1) : t)).join('');

// ---------- tabela de símbolos: cada linha ganha endereço ----------
function symbolRows(html: string): string {
	return html.replace(/<table[\s\S]*?<\/table>/g, (t) => {
		const th = /<th[^>]*>([\s\S]*?)<\/th>/.exec(t);
		if (!th || th[1].replace(/<[^>]+>/g, '').trim().toLowerCase() !== 'símbolo') return t;
		return t.replace(/<tr>(\s*<td[\s\S]*?)<\/tr>/g, (m, inner) => {
			const cel = [...inner.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map((c) => c[1].replace(/<[^>]+>/g, '').trim());
			if (cel.length < 3) return m;
			return `<tr id="simbolo-${slug(cel[1])}" data-tipo="Símbolo">${inner}</tr>`;
		});
	});
}

// ---------- faixas ----------
const FX: Record<string, string> = { Falha: 'falha', Parcial: 'parcial', Sucesso: 'sucesso', Crítico: 'critico' };
function bands(html: string): string {
	html = html.replace(
		/<td([^>]*)>\s*(?:<strong>)?(Falha|Parcial|Sucesso|Crítico)(?:<\/strong>)?\s*<\/td>/g,
		(_m, at, f) => `<td${at}><span class="fx-chip fx-${FX[f]}">${f}</span></td>`,
	);
	return html.replace(/<strong>(Falha|Parcial|Sucesso|Crítico)<\/strong>/g, (_m, f) => `<strong class="fx fx-${FX[f]}">${f}</strong>`);
}

// ---------- símbolos ----------
const SEM_LINK = new Set(['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'th', 'summary', 'button', 'label', 'option', 'select', 'dt']);

function symbols(html: string, here: string): string {
	// em atributos (alt, title...) não cabe ícone: o símbolo vira o nome dele
	html = html.replace(/<[^>]+>/g, (tag) => tag.replace(RX_SIMB, (_m, s) => (BY_SYMBOL.get(s)?.name || '').toLowerCase()));
	const out: string[] = [];
	let emLink = 0,
		semLink = 0,
		curTr: string | null = null,
		curArt: string | null = null;
	for (const tok of tokens(html)) {
		if (tok.startsWith('\u0000')) {
			out.push(tok);
			continue;
		}
		if (tok.startsWith('<')) {
			const m = tagOf(tok);
			if (m && !m[3].endsWith('/')) {
				const fech = m[1] === '/',
					tag = m[2].toLowerCase(),
					d = fech ? -1 : 1;
				if (tag === 'a') emLink += d;
				else if (SEM_LINK.has(tag)) semLink += d;
				else if (tag === 'tr' || tag === 'article') {
					const mi = /\s(?:data-)?id="([^"]+)"/.exec(m[3]);
					const v = fech ? null : mi ? mi[1] : null;
					if (tag === 'tr') curTr = v;
					else curArt = v;
				}
			}
			out.push(tok);
			continue;
		}
		const podeLink = emLink === 0 && semLink === 0;
		const aqui = new Set([curTr, curArt].filter(Boolean).map((i) => here + '#' + i));
		let t = tok;
		for (const { s, rx } of RX_PAR) {
			t = t.replace(rx, (_m, _sp, word) => {
				const h = svgIcon(s.symbol) + word;
				if (podeLink && s.href && !aqui.has(s.href))
					return `<a class="sim-par" href="${url(s.href)}" data-s="${s.key}">${h}</a>`;
				return `<span class="sim-par" data-s="${s.key}">${h}</span>`;
			});
		}
		t = t.replace(RX_SIMB, (_m, s) => {
			const e = BY_SYMBOL.get(s)!;
			return `<span class="sim" data-s="${e.key}" role="img" aria-label="${esc(e.name)}">${svgIcon(s)}</span>`;
		});
		out.push(t);
	}
	return join(out);
}

// ---------- links automáticos ----------
const SKIP_LINK = new Set(['a', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'th', 'button', 'figcaption', 'script', 'style', 'code', 'nav',
	'summary', 'label', 'title', 'select', 'option', 'dt', 'svg']);
const BLOCO = new Set(['p', 'li', 'td', 'blockquote', 'div', 'dd', 'article', 'section', 'ul', 'ol', 'tr', 'tbody', 'table', 'header', 'aside']);
const VOID = new Set(['img', 'br', 'hr', 'input', 'source', 'wbr', 'use', 'meta', 'link']);
const PRIORIDADE: Record<string, number> = { habilidade: 0, item: 1, consumível: 1, inimigo: 2, efeito: 3 };

const REG = (() => {
	const reg = new Map<string, { alvo: string; todos: Set<string> }>();
	for (const [nome, alvos] of registry()) {
		const s = [...alvos].sort((a, b) => (PRIORIDADE[a.kind] ?? 9) - (PRIORIDADE[b.kind] ?? 9));
		reg.set(nome, { alvo: s[0].href, todos: new Set(s.map((a) => a.href)) });
	}
	return reg;
})();
const RX_NOMES = new RegExp(
	'(?<![\\p{L}\\p{N}_-])(' + [...REG.keys()].sort((a, b) => b.length - a.length).map(reEsc).join('|') + ')(?![\\p{L}\\p{N}_-])',
	'gu',
);

function autolink(html: string, here: string): string {
	const feitos = new Set<string>();
	const out: string[] = [];
	let skip = 0,
		curTr: string | null = null,
		curArt: string | null = null,
		prev = '';
	const spans: boolean[] = [];
	for (const tok of tokens(html)) {
		if (tok.startsWith('\u0000')) {
			out.push(tok);
			continue;
		}
		if (tok.startsWith('<')) {
			const m = tagOf(tok);
			if (m) {
				const fech = m[1] === '/',
					tag = m[2].toLowerCase(),
					at = m[3];
				const isVoid = VOID.has(tag) || at.endsWith('/');
				if ((SKIP_LINK.has(tag) || (tag === 'strong' && curArt)) && !isVoid) skip += fech ? -1 : 1;
				if (tag === 'span' && !isVoid) {
					if (fech) skip -= spans.length && spans.pop() ? 1 : 0;
					else {
						spans.push(at.includes('sim-par'));
						skip += spans[spans.length - 1] ? 1 : 0;
					}
				}
				if (tag === 'tr') {
					const mi = /\sid="([^"]+)"/.exec(at);
					curTr = fech ? null : mi ? mi[1] : null;
				}
				if (tag === 'article') {
					const mi = /data-id="([^"]+)"/.exec(at);
					curArt = fech ? null : mi ? mi[1] : null;
				}
				if (!fech) prev = tag;
			}
			out.push(tok);
			continue;
		}
		if (skip > 0 || !tok.trim()) {
			out.push(tok);
			continue;
		}
		out.push(
			tok.replace(RX_NOMES, (nome, _g, offset: number) => {
				const { alvo, todos } = REG.get(nome)!;
				if (feitos.has(alvo) || (curTr && todos.has(here + '#' + curTr)) || (curArt && todos.has(here + '#' + curArt))) return nome;
				if (!nome.includes(' ')) {
					// palavra só, no começo da frase, costuma ser palavra comum
					const antes = tok.slice(0, offset).trimEnd();
					if ((!antes && BLOCO.has(prev)) || (antes && '.!?:'.includes(antes[antes.length - 1]))) return nome;
				}
				feitos.add(alvo);
				return `<a class="auto" href="${url(alvo)}">${nome}</a>`;
			}),
		);
	}
	return join(out);
}

/** O acabamento todo, na ordem do livro antigo. here: o caminho da página sem a base, como '/skills/'. */
export function finish(html: string, here: string): string {
	return autolink(symbols(bands(symbolRows(html)), here), here);
}
