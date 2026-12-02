// Pedaços das fichas (personagem e inimigo), no desenho do livro antigo.
import { esc, inl } from './book';

export const LIN = '<span class="f-lin"></span>';

/** Lista de campos "rótulo: valor". */
export function dl(campos: [string, string][]): string {
	return '<dl class="f-dl">' + campos.map(([r, v]) => `<div><dt>${inl(r)}</dt><dd>${v}</dd></div>`).join('') + '</dl>';
}

/** Tabela fixa (sem ordenar). */
export function fixedTable(cab: string[], linhas: string[][], cls = ''): string {
	return (
		`<table class="fixa ${cls}"><thead><tr>${cab.map((c) => `<th scope="col">${inl(c)}</th>`).join('')}</tr></thead>` +
		`<tbody>${linhas.map((l) => `<tr>${l.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`
	);
}

/** Tabela de golpes: cada coluna tem papel (nome, faz, extra, meta) para virar cartão no celular. */
export function rolesTable(cab: [string, string, string?][], linhas: string[][], cls: string): string {
	const sem = (s: string) => s.replace(/<[^>]+>/g, '').trim();
	const th = cab.map((c) => `<th scope="col"${c[2] ? ` class="${c[2]}"` : ''}>${esc(c[0])}</th>`).join('');
	const trs = linhas.map((cel) => {
		const tds = cel.map((x, i) => {
			const [rot, papel, extra] = cab[i];
			const vazio = ['', '—'].includes(sem(x));
			const c = `c-${papel}${vazio && (papel === 'meta' || papel === 'extra') ? ' vazio' : ''}${extra ? ' ' + extra : ''}`;
			return `<td class="${c}" data-l="${esc(rot)}">${x}</td>`;
		});
		return `<tr data-tipo="Golpe">${tds.join('')}</tr>`;
	});
	return `<table class="lista ${cls}"><thead><tr>${th}</tr></thead><tbody>${trs.join('')}</tbody></table>`;
}

/** Os 6 lugares da fila de efeitos. */
export function effectQueue(nota = true): string {
	const n = nota
		? '<p class="f-nota">Na ordem em que chegaram. Anote o símbolo, o valor e o ⏳, como 🩸 1 ⏳2; o ✖ de gelo é ✖❄.</p>'
		: '';
	return `<div class="f-fila">${[1, 2, 3, 4, 5, 6].map((i) => `<span>${i}</span>`).join('')}</div>${n}`;
}

export type Num = [string, string, string]; // rótulo, valor (html), nota
export type Section = [string, string, string]; // título, html, classe extra

// Vida por classe (Personagem, 02): Vida no nível 1 e quanto sobe a cada nível
export const CLASS_LIFE: [string, number, number][] = [
	['Guerreiro', 24, 3],
	['Paladino', 24, 3],
	['Ladina', 22, 2],
	['Clériga', 22, 2],
	['Maga', 20, 1],
];
export const GAIN: Record<string, string> = {
	Força: 'bônus de Força',
	Destreza: 'bônus de Destreza · +1 na ordem',
	Constituição: '+1 de Vida · a cada 3, +1 dado para escapar',
	Inteligência: 'bônus de Inteligência',
	Carisma: 'bônus de Carisma',
};
