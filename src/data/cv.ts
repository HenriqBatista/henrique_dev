import { existsSync } from 'node:fs';

/** O botão do currículo só aparece quando public/curriculo-henrique-batista.pdf existir. */
const file = 'curriculo-henrique-batista.pdf';
export const cvUrl = existsSync(`public/${file}`) ? `/${file}` : null;
