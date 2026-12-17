import type { Profile } from './types'

export const profile: Profile = {
  name: 'Pietro Pasqual Silva',
  role: 'Engenharia de Software · Desenvolvimento Web Full-Stack',
  summary:
    'Formado em Engenharia de Software pela UniCesumar (dez/2026). Desenvolvo e mantenho projetos próprios no ar com React, React Native e Supabase, com testes e CI no GitHub Actions.',
  seeking: 'Em busca da primeira vaga em desenvolvimento de software',
  location: 'Maringá, PR',
  email: 'pietroyt12356@gmail.com',
  githubUrl: 'https://github.com/PietroPasqual',
  linkedinUrl: 'https://www.linkedin.com/in/pietro-pasqual-00a9ab301',
  // Versão pública do currículo: sem foto, endereço, telefone, data de nascimento e estado civil.
  // BASE_URL mantém o link correto quando o site fica em subpasta (GitHub Pages: /Portfolio/).
  cvUrl: `${import.meta.env.BASE_URL}cv-pietro-pasqual.pdf`,
  about:
    'Formado em Engenharia de Software pela UniCesumar (dez/2026). Desenvolvo e mantenho projetos próprios no ar com React, React Native e Supabase, e trabalho em equipe com Jira, sprints, pull requests e code review. Hoje atuo em suporte técnico na Ired, onde ajudo clientes a diagnosticar falhas de conexão. Inglês intermediário avançado (B2).',
  skills: [
    {
      domain: 'Frontend',
      items: ['React', 'React Native', 'Expo', 'Next.js', 'Vite', 'Zustand', 'TypeScript', 'JavaScript'],
    },
    {
      domain: 'Backend & Dados',
      items: ['Node.js', 'Python', 'Pandas', 'Go', 'Supabase', 'PostgreSQL'],
    },
    {
      domain: 'Infra & Qualidade',
      items: ['Git', 'GitHub Actions', 'Vitest', 'Vercel', 'Cloudflare Pages', 'Docker', 'Jira'],
    },
  ],
  contactHeadline: 'Busco minha primeira vaga como desenvolvedor.',
  contactText: 'O caminho mais rápido é o e-mail. Moro em Maringá, PR.',
}
