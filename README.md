# Portfólio Murilo Mota

Site comercial e hub público com dezoito demonstrações de sites e sistemas para pequenos negócios da Nova Alta Paulista. A página apresenta soluções, permite experimentar projetos, mostra preços iniciais e direciona o contato para o WhatsApp.

[**Ver demonstração**](https://portfolio-murilo-mota.vercel.app) · React 19 · Vite 7 · TypeScript · Tailwind CSS 4

> **Demonstrações públicas.** Os projetos usam dados fictícios ou de referência. Alguns fluxos são simulados ou usam armazenamento local; cada card sinaliza os casos importantes. Nenhum projeto deve ser tratado como sistema em produção sem revisar autenticação, permissões, backups, segurança e LGPD.

## O que tem

- Hero com apresentação objetiva dos serviços e CTAs para soluções e WhatsApp.
- Três categorias de solução: presença digital, vendas digitais e automação.
- Grade com os 18 projetos, segmento, problema resolvido, funcionalidades, capturas e links.
- Busca sem acento e filtro por segmento: alimentação, comércio, serviços e institucional.
- Planos com implantação e mensalidade, incluindo escopo inicial, suporte e serviços adicionais.
- Processo de implantação em cinco etapas e perguntas frequentes com condições conservadoras.
- Contato pelo WhatsApp já configurado, com mensagens pré-preenchidas por solução ou plano.
- Metadados SEO e Open Graph, layout responsivo, navegação por teclado e estados de foco visíveis.

## Projetos

| Projeto | Segmento | Demonstração |
| --- | --- | --- |
| AUTOVIA Veículos | Comércio | https://autovia-veiculos.vercel.app |
| Empório Paulista | Alimentação | https://emporio-paulista.vercel.app |
| Fast Burger | Alimentação | https://fastburger-muriloinc.vercel.app |
| Goldoni Contadores | Serviços | https://goldoni-contadores.vercel.app |
| Ikeda Distribuidora | Comércio | https://ikeda-distribuidora.vercel.app |
| Pão na Chapa | Alimentação | https://pao-na-chapa.vercel.app |
| Possatão Lanches | Alimentação | https://possatao-lanches.vercel.app |
| Rango | Alimentação | https://rango-delivery-muriloinc.vercel.app |
| Real Móveis Eletro | Comércio | https://real-moveis-eletro.vercel.app |
| Serralheria Ribeiro | Serviços | https://serralheria-ribeiro-web-project.vercel.app |
| Paróquia Santo Antônio | Institucional | https://paroquia-santo-antonio-muriloinc.vercel.app |
| SMC Hair Studio | Serviços | https://smc-hair-studio.vercel.app |
| Casa das Portas | Comércio | https://casa-das-portas.vercel.app |
| Classe A Contabilidade | Serviços | https://classe-a-contabilidade.vercel.app |
| Colina Lanches | Alimentação | https://colina-lanches.vercel.app |
| ChicPets | Serviços | https://petshop-chic.vercel.app |
| Ponto do Almoço | Alimentação | https://ponto-do-almoco.vercel.app |
| AgroVale Rações | Comércio | https://agrovale-racoes.vercel.app |

## Estrutura

| Caminho | Responsabilidade |
| --- | --- |
| `src/data/projects.ts` | Fonte única dos 18 projetos, problemas, funcionalidades, links e avisos de demonstração |
| `src/data/commercial.ts` | Contato, planos, preços, processo, FAQs e mensagens do WhatsApp |
| `src/lib/filter.ts` | Busca sem acento, filtro por segmento e contagens |
| `src/components/ProjectCard.tsx` | Cartão de projeto com captura, problema, funcionalidades e links |
| `src/components/CommercialSections.tsx` | Seções comerciais, preços, processo, FAQs e contato |
| `src/App.tsx` | Cabeçalho, hero, grade filtrável e estrutura da página |
| `src/index.css` | Tokens visuais, identidade editorial e responsividade |

Os valores dos planos e o número do WhatsApp devem ser alterados somente em `src/data/commercial.ts`.

## Comandos

```bash
npm ci
npm run dev
npm run typecheck
npm test
npm run build
```

`npm run dev` abre em `http://localhost:5173`.

## Deploy

Vercel, framework Vite, build `npm run build`, saída `dist`. Não há variáveis de ambiente obrigatórias.

## Licença

MIT. Veja [LICENSE](LICENSE).
