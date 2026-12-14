// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';
import starlightLlmsTxt from 'starlight-llms-txt';
import mermaid from 'astro-mermaid';

// SITE: set to the live URL once Cloudflare gives one (llms.txt and the sitemap use it).
export default defineConfig({
	site: 'https://microsolar-wiki.example.workers.dev',
	// Pages moved in the restructure: old URLs keep working (static redirect pages).
	redirects: {
		'/plan/parts-of-a-system/': '/learn/parts-of-a-system/',
		'/plan/energy-and-load-budgets/': '/learn/energy-and-load-budgets/',
		'/plan/system-sizes/': '/learn/system-sizes/',
		'/plan/power-stations/': '/learn/power-stations/',
		'/start-here/how-the-code-works/': '/code/how-the-code-works/',
	},
	integrations: [
		// Diagrams: ```mermaid blocks, drawn in the browser. Must come before starlight.
		mermaid({ theme: 'neutral', autoTheme: true }),
		starlight({
			title: 'Micro Solar DC Wiki',
			description: 'Plain-language guides for setting up a small off-grid solar power system safely.',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/whatwhatwhoa/microsolar-wiki' }],
			editLink: { baseUrl: 'https://github.com/whatwhatwhoa/microsolar-wiki/edit/main/' },
			lastUpdated: true,
			routeMiddleware: './src/routeData.ts',
			components: { MarkdownContent: './src/components/MarkdownContent.astro' },
			plugins: [starlightLinksValidator(), starlightLlmsTxt()],
			// Sidebar order is the reading order: Starlight's next/previous links follow it.
			// The code group is listed by hand (a new code page must be added here); the rest autogenerate.
			sidebar: [
				{ label: 'Start here', items: [{ autogenerate: { directory: 'start-here' } }] },
				{ label: 'Learn how it works', items: [{ autogenerate: { directory: 'learn' } }] },
				{ label: 'Plan your system', items: [{ autogenerate: { directory: 'plan' } }] },
				{ label: 'Install', items: [{ autogenerate: { directory: 'install' } }] },
				{ label: 'Keep it running', items: [{ autogenerate: { directory: 'maintain' } }] },
				{
					label: 'The code (rules to check against)',
					items: [
						'code/how-the-code-works',
						{ label: 'System rules', items: ['code/safety-model', 'code/labels-and-documents'] },
						{ label: 'Solar and charging', items: ['code/solar-array', 'code/charge-controller'] },
						{
							label: 'Battery',
							items: ['code/battery-pack', 'code/battery-fuse-and-isolator', 'code/battery-placement'],
						},
						{
							label: 'Wiring and protection',
							items: [
								'code/overcurrent-protection',
								'code/wiring',
								'code/connectors-and-outlets',
								'code/earthing-and-surge',
								'code/enclosures',
							],
						},
						{ label: 'Outputs and loads', items: ['code/outputs-and-loads'] },
					],
				},
				{ label: 'Reference', items: [{ autogenerate: { directory: 'reference' } }] },
			],
		}),
	],
});
