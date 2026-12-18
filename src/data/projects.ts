import type { Dictionary } from '../i18n';

const github = 'https://github.com/HenriqBatista';

/** Projetos com faixa própria: cada um tem seu componente em src/components. */
export const highlights = {
  financas: {
    code: `${github}/App-Financas`,
    stack: ['React 19', 'TanStack', 'Hono', 'Drizzle', 'PostgreSQL', 'Cloudflare Workers'],
  },
  dojo: {
    demo: 'https://dsa-dojo-project.vercel.app',
    code: `${github}/dsa-dojo`,
    stack: ['Next.js', 'TypeScript', 'Monaco', 'FastAPI', 'PostgreSQL'],
  },
};

type MoreKey = keyof Dictionary['more']['items'];

/** Lista curta. Para incluir um projeto: um item aqui e a descrição em src/i18n.
    O nome é o único link: o demo, ou o código quando não há demo. */
export const moreProjects: { key: MoreKey; name: string; href: string }[] = [
  { key: 'labeddit', name: 'Labeddit', href: 'https://labeddit-henrique.vercel.app' },
  { key: 'banco', name: 'Banco Node', href: `${github}/projeto-banco-node` },
  { key: 'toughts', name: 'Thoughts', href: `${github}/projeto-toughts-node` },
];

export const contact = {
  email: 'henriq.batista.veloso@gmail.com',
  linkedin: 'https://www.linkedin.com/in/henrique-batista-veloso',
  github,
};
