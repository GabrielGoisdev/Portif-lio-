# Portfólio Premium

Um portfólio moderno e de alta performance com design Bento Grid, construído com as melhores tecnologias web.

## 🚀 Stack Técnica

- **Next.js 15** - Framework React com App Router
- **TypeScript** - Tipagem estática para maior segurança
- **Tailwind CSS** - Estilização utilitária e responsiva
- **Framer Motion** - Animações suaves e performáticas
- **Lucide React** - Ícones modernos e consistentes

## ✨ Características

- **Design Premium**: Layout Bento Grid com glassmorphism
- **Dark Mode Profundo**: Tema escuro elegante (#050505)
- **100% Responsivo**: Mobile-first design
- **Animações Suaves**: Fade-in e hover effects
- **Performance Otimizada**: Next.js 15 com otimizações automáticas
- **Tipagem Completa**: TypeScript em todos os componentes

## 🎨 Seções

- **Hero**: Apresentação principal com call-to-action
- **Projetos**: Grid destacando 3 projetos principais
- **Skills**: Tecnologias organizadas por categoria
- **Experiência**: Linha do tempo de trabalho e formação
- **Contato**: Links sociais e botão para copiar email

## 🛠️ Instalação

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Build para produção
npm run build

# Iniciar servidor de produção
npm start
```

## 📁 Estrutura do Projeto

```
portifolio/
├── app/
│   ├── layout.tsx          # Layout principal
│   ├── page.tsx            # Página home
│   └── globals.css         # Estilos globais
├── components/
│   ├── ui/
│   │   ├── card.tsx        # Componente Card
│   │   └── button.tsx      # Componente Button
│   ├── sections/
│   │   ├── hero.tsx        # Seção Hero
│   │   ├── projects.tsx    # Seção Projetos
│   │   ├── skills.tsx      # Seção Skills
│   │   ├── experience.tsx  # Seção Experiência
│   │   └── contact.tsx     # Seção Contato
│   └── animations/
│       └── fade-in.tsx     # Animação FadeIn
├── lib/
│   └── utils.ts            # Utilitários (cn)
└── public/                 # Arquivos estáticos
```

## 🎯 Customização

### Alterar Informações Pessoais

1. **Hero Section** (`components/sections/hero.tsx`):
   - Edite título e descrição

2. **Projetos** (`components/sections/projects.tsx`):
   - Modifique o array `projects` com seus projetos

3. **Skills** (`components/sections/skills.tsx`):
   - Atualize o objeto `skills` com suas tecnologias

4. **Experiência** (`components/sections/experience.tsx`):
   - Edite o array `experiences` com seu histórico

5. **Contato** (`components/sections/contact.tsx`):
   - Altere `email` e os links em `socialLinks`

### Personalizar Cores

Edite `tailwind.config.ts`:

```typescript
colors: {
  background: "#050505",  // Cor de fundo
  card: {
    DEFAULT: "rgba(255, 255, 255, 0.03)",  // Card padrão
    hover: "rgba(255, 255, 255, 0.06)",    // Card hover
  },
  border: "rgba(255, 255, 255, 0.1)",      // Bordas
}
```

## 📱 Responsividade

O projeto é mobile-first e totalmente responsivo:

- **Mobile**: Layout em coluna única
- **Tablet (md)**: Grid de 2 colunas
- **Desktop (lg)**: Grid de 3 colunas

## 🚀 Deploy

### Vercel (Recomendado)

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Outras Plataformas

- **Netlify**: Conecte seu repositório Git
- **AWS Amplify**: Configure build settings
- **Railway**: Deploy direto do Git

## 📄 Licença

MIT License - Sinta-se livre para usar este projeto.

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues e pull requests.

---

Desenvolvido com ❤️ usando Next.js 15
