// Ajudantes comuns dos componentes do livro: rótulos, texto curto em Markdown leve, endereços e os dados.
import skillsData from '../data/skills.json';
import itemsData from '../data/items.json';
import enemiesData from '../data/enemies.json';
import effectsData from '../data/effects.json';
import diceData from '../data/dice.json';

export const skills = skillsData;
export const items = itemsData;
export const enemies = enemiesData;
export const effects = effectsData;
export const dice = diceData;

/** Endereço dentro do site, com a base do GitHub Pages: url('/skills/#bola-de-fogo'). */
export function url(path: string): string {
	const base = import.meta.env.BASE_URL.replace(/\/$/, '');
	return base + path;
}

/** Igual ao slug do livro antigo: sem acento, minúsculo, hífens. */
export function slug(s: string): string {
	return s
		.normalize('NFKD')
		.replace(/[̀-ͯ]/g, '')
		.replace(/[^\x00-\x7f]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');
}

export function semAcento(s: string): string {
	return s.normalize('NFKD').replace(/[^\x00-\x7f]/g, '').toLowerCase();
}

export function esc(s: unknown): string {
	return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function escAttr(s: unknown): string {
	return esc(s).replace(/"/g, '&quot;');
}

/** Texto curto -> HTML: escapa e converte **negrito** e *itálico*. */
export function inl(t: unknown): string {
	let s = esc(t ?? '');
	s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
	s = s.replace(/(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])/g, '<em>$1</em>');
	return s;
}

export const cap = (s: string) => s.slice(0, 1).toUpperCase() + s.slice(1);

export const ATTR = ['Força', 'Destreza', 'Constituição', 'Inteligência', 'Carisma'] as const;
export const ELEM: Record<string, string> = { fogo: '🔥 Fogo', gelo: '❄ Gelo', raio: '⚡ Raio', luz: '☀ Luz', sombra: '🌑 Sombra' };
export const RANGE: Record<string, string> = { melee: 'corpo a corpo', ranged: '🏹 à distância', qualquer: 'qualquer' };
export const TYPE_TAG: Record<string, string> = { F: '⚔ Físico', M: '✨ Mágico' };
export const TYPE_LOW: Record<string, string> = { F: '⚔ físico', M: '✨ mágico' };
export const RARITY: Record<string, string> = { comum: '⚪ Comum', raro: '🔵 Raro', epico: '🟣 Épico', lendario: '🟠 Lendário' };
export const RARITY_ORDER = Object.keys(RARITY);

/** Os endereços das páginas que têm listas (para os links automáticos e os do cartão). */
export const PAGE = {
	skills: '/skills/',
	equipment: '/equipment/',
	effects: '/effects/',
	enemies: '/enemies/',
	dice: '/dice/',
	quickReference: '/quick-reference/',
};

export const itemById = Object.fromEntries(items.items.map((i) => [i.id, i]));
export const skillById = Object.fromEntries([...skills.skills, ...skills.itemSkills].map((s) => [s.id, s]));
export const className = Object.fromEntries(skills.classes.map((c) => [c.id, c.name]));

/** Nome -> [endereço, tipo]: o que cada nome do livro aponta (habilidade, item, consumível, inimigo, efeito). */
export function registry(): Map<string, { href: string; kind: string }[]> {
	const reg = new Map<string, { href: string; kind: string }[]>();
	const add = (name: string, href: string, kind: string) => {
		if (!reg.has(name)) reg.set(name, []);
		reg.get(name)!.push({ href, kind });
	};
	for (const s of [...skills.skills, ...skills.itemSkills]) add(s.name, PAGE.skills + '#' + s.id, 'habilidade');
	for (const i of items.items) add(i.name, PAGE.equipment + '#' + slug(i.name), 'item');
	for (const c of items.consumables) add(c.name, PAGE.equipment + '#' + slug(c.name), 'consumível');
	for (const e of effects.effects) add(e.name, PAGE.effects + '#' + e.id, 'efeito');
	for (const m of enemies.enemies) {
		add(m.name, PAGE.enemies + '#' + m.id, 'inimigo');
		if (m.name.includes(',')) add(m.name.split(',')[0].trim(), PAGE.enemies + '#' + m.id, 'inimigo');
	}
	return reg;
}

/** Link para o cartão com esse nome e tipo (ou só o nome). */
export function linkTo(name: string, kind: string): string {
	const alvo = (registry().get(name) || []).find((r) => r.kind === kind);
	return alvo ? `<a href="${escAttr(url(alvo.href))}">${esc(name)}</a>` : esc(name);
}

/** Inimigos que deixam cada item (do drop da ficha). */
export function droppedBy(itemId: string): string[] {
	return enemies.enemies.filter((m) => m.drops.some((d) => d.item === itemId)).map((m) => m.name);
}

/** Habilidades, itens e consumíveis cujo texto traz o símbolo do efeito (ou o nome, se não tem símbolo). */
export function appearsIn(symbol: string | null, name: string): [string, string][] {
	const rx = symbol ? new RegExp(symbol.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')) : new RegExp(`(?<![\\wÀ-ÿ])${name}(?![\\wÀ-ÿ])`);
	const out: [string, string][] = [];
	for (const s of [...skills.skills, ...skills.itemSkills]) if (rx.test(s.text) && !out.some((o) => o[0] === s.name)) out.push([s.name, 'habilidade']);
	for (const i of items.items) if (rx.test(i.text + ' ' + (i.downside || ''))) out.push([i.name, 'item']);
	for (const c of items.consumables) if (rx.test(c.text)) out.push([c.name, 'consumível']);
	return out;
}

// faixa de cada face do dado de teste: 1 Falha, 2–3 Parcial, 4–5 Sucesso, 6 Crítico
export const BANDS = [
	['falha', 'Falha'],
	['parcial', 'Parcial'],
	['sucesso', 'Sucesso'],
	['critico', 'Crítico'],
] as const;
export const bandOf = (f: number) => (f <= 1 ? 'falha' : f <= 3 ? 'parcial' : f <= 5 ? 'sucesso' : 'critico');

/** A linha "Ao ser vencido": experiência = custo; ouro = custo × d6; o item cai com 6, 5–6 (elite) ou 4–6 (chefe). */
export function reward(role: string, cost: number | null): [string, string][] {
	const c = cost || 0;
	const p = role.toLowerCase();
	const cai = p.startsWith('chefe') ? '4–6' : p.startsWith('elite') ? '5–6' : '6';
	return [
		['Experiência', String(c)],
		['Ouro', inl(`${c}d6 🪙`)],
		['Drop', `cai com <b>${cai}</b> no d6, por item`],
	];
}
