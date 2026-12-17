import { pending, type Profile } from './types'

export const profile: Profile = {
  name: 'Pietro Pasqual Silva',
  role: 'Engenharia de Software · Desenvolvimento Web Full-Stack',
  summary:
    'Estudante de Engenharia de Software na UniCesumar. Construo aplicações web e mobile completas, do banco de dados ao deploy, com testes automatizados e CI/CD.',
  location: 'Brasil',
  email: 'pietroyt12356@gmail.com',
  githubUrl: 'https://github.com/PietroPasqual',
  linkedinUrl: pending('URL do LinkedIn'),
  // Quando o PDF existir em public/cv-pietro-pasqual.pdf, troque por '/cv-pietro-pasqual.pdf'.
  cvUrl: pending('caminho em /public/cv-pietro-pasqual.pdf'),
  about:
    'Estudo Engenharia de Software na UniCesumar e trabalho com React e TypeScript no front-end e com Java/Spring Boot, Supabase e Python no back-end. Meus projetos vão de um produto offline-first publicado, com app web e mobile, a um laboratório de pesquisa quantitativa. No projeto UniDB1 desenvolvo em equipe, com revisão de código e fluxo ágil no Jira.',
  skills: [
    {
      domain: 'Frontend',
      items: ['React', 'TypeScript', 'Vite', 'Zustand', 'Expo / React Native', 'PWA / Service Worker'],
    },
    {
      domain: 'Backend & Dados',
      items: ['Java 21', 'Spring Boot', 'Spring Data JPA', 'Flyway', 'PostgreSQL', 'MySQL', 'Supabase', 'Python'],
    },
    {
      domain: 'Infra & Qualidade',
      items: ['Docker / Docker Compose', 'Cloudflare Pages & Functions', 'Vercel', 'Render', 'CI/CD', 'Testes automatizados', 'Jira'],
    },
  ],
  contactHeadline: 'Procurando estágio ou vaga em desenvolvimento web.',
  contactText:
    'Se você tem uma vaga de desenvolvimento web ou full-stack, o caminho mais rápido é o e-mail. Também respondo pelo LinkedIn.',
}
