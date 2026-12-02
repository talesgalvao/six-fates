// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// O nome do sistema fica só aqui. Troque e rode de novo.
const TITLE = 'Six Fates';
const TAGLINE = 'Steady or Bold · RPG de mesa com d6 · 1 Mestre e 1 a 4 jogadores';

// No GitHub Actions, o endereço sai do nome do repositório (dono/repositório);
// fora dele, vale o nome provisório. Repositório "dono.github.io" fica na raiz.
const [OWNER, REPO] = (process.env.GITHUB_REPOSITORY || 'talesgalvao/six-fates').split('/');
const BASE = REPO.endsWith('.github.io') ? '/' : `/${REPO}`;

export default defineConfig({
	site: `https://${OWNER}.github.io`,
	base: BASE,
	trailingSlash: 'always',
	integrations: [
		starlight({
			title: TITLE,
			description: TAGLINE,
			defaultLocale: 'root',
			locales: { root: { label: 'Português', lang: 'pt-BR' } },
			credits: false,
			disable404Route: true,
			pagination: true,
			tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 2 },
			customCss: ['./src/styles/custom.css'],
			head: [
				{ tag: 'link', attrs: { rel: 'preconnect', href: 'https://fonts.googleapis.com' } },
				{ tag: 'link', attrs: { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: true } },
				{
					tag: 'link',
					attrs: {
						rel: 'stylesheet',
						href: 'https://fonts.googleapis.com/css2?family=Alegreya:wght@500;700;800&family=Alegreya+Sans:ital,wght@0,400;0,500;0,700;1,400&display=swap',
					},
				},
			],
			components: {
				MarkdownContent: './src/components/overrides/MarkdownContent.astro',
				Pagination: './src/components/overrides/Pagination.astro',
				Footer: './src/components/overrides/Footer.astro',
				Sidebar: './src/components/overrides/Sidebar.astro',
			},
			// O menu do lado: 3 grupos, na ordem do livro. "Anterior" e "Próxima" seguem esta ordem.
			sidebar: [
				{
					label: 'O sistema',
					items: [
						{ label: 'Início', slug: 'index' },
						{ label: 'Como jogar', slug: 'how-to-play' },
						{ label: 'Combate', slug: 'combat' },
						{ label: 'Mestrar', slug: 'game-master' },
					],
				},
				{
					label: 'Conteúdo',
					items: [
						{ label: 'Personagem', slug: 'character' },
						{ label: 'Habilidades', slug: 'skills' },
						{ label: 'Equipamentos', slug: 'equipment' },
						{ label: 'Dados', slug: 'dice' },
						{ label: 'Efeitos', slug: 'effects' },
						{ label: 'Inimigos', slug: 'enemies' },
					],
				},
				{
					label: 'Na mesa',
					items: [
						{
							label: 'Primeira aventura',
							items: [
								{ label: 'Primeira aventura', slug: 'first-adventure' },
								{ label: 'Preparar', slug: 'first-adventure/prepare' },
								{ label: 'Rodada 1', slug: 'first-adventure/round-1' },
								{ label: 'Rodada 2', slug: 'first-adventure/round-2' },
								{ label: 'Rodada 3', slug: 'first-adventure/round-3' },
								{ label: 'Depois do combate', slug: 'first-adventure/after' },
							],
						},
						{ label: 'Consulta rápida', slug: 'quick-reference' },
						{ label: 'Para imprimir', slug: 'print' },
						{ label: 'Glossário', slug: 'glossary' },
					],
				},
			],
		}),
	],
});
