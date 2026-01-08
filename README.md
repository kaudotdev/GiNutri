# 🥗 Ginutri - Nutrição e Bem-estar

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-38B2AC?style=for-the-badge&logo=tailwind-css)

**Site institucional para a nutricionista Gislaine Mendes**

[🌐 Acessar Site](https://ginutri.vercel.app) • [📱 WhatsApp](https://wa.me/553299174359)

</div>

---

## 📋 Sobre o Projeto

O **Ginutri** é um site moderno e responsivo desenvolvido para a nutricionista Gislaine Mendes de Souza (CRN9 28559). O objetivo é apresentar seus serviços de nutrição, metodologia de trabalho e facilitar o contato com potenciais pacientes.

### ✨ Funcionalidades

- 🎨 Design moderno e elegante com paleta de cores naturais
- 📱 Totalmente responsivo (mobile, tablet e desktop)
- 🎠 Carrossel interativo com efeito 3D
- ⭐ Seção de depoimentos com suporte a texto, áudio e vídeo
- ❓ FAQ com acordeões animados
- 🔗 Integração direta com WhatsApp

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia       | Versão | Descrição                             |
| ---------------- | ------ | ------------------------------------- |
| **Next.js**      | 15     | Framework React com SSR e otimizações |
| **React**        | 19     | Biblioteca para interfaces de usuário |
| **TypeScript**   | 5      | Tipagem estática para JavaScript      |
| **Tailwind CSS** | 4      | Framework CSS utilitário              |
| **Radix UI**     | -      | Componentes acessíveis (Accordion)    |
| **Lucide React** | -      | Biblioteca de ícones                  |

---

## 🚀 Como Executar

### Pré-requisitos

- Node.js 18+
- pnpm (recomendado) ou npm

### Instalação

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/ginutri.git

# Entre na pasta do projeto
cd ginutri

# Instale as dependências
pnpm install

# Execute o servidor de desenvolvimento
pnpm dev
```

O site estará disponível em [http://localhost:3000](http://localhost:3000).

### Scripts Disponíveis

| Comando      | Descrição                            |
| ------------ | ------------------------------------ |
| `pnpm dev`   | Inicia o servidor de desenvolvimento |
| `pnpm build` | Gera a build de produção             |
| `pnpm start` | Inicia o servidor de produção        |
| `pnpm lint`  | Executa o linter                     |

---

## 📁 Estrutura do Projeto

```
ginutri/
├── app/
│   ├── components/          # Componentes da página
│   │   ├── 0 - Header.tsx   # Cabeçalho com navegação
│   │   ├── 1 - Hero.tsx     # Seção principal
│   │   ├── 2 - DidYouKnow.tsx # Seção "Você Sabia?"
│   │   ├── 3 - Benefits.tsx # Benefícios do acompanhamento
│   │   ├── 4 - About.tsx    # Sobre a nutricionista
│   │   ├── 5 - Methodology.tsx # Metodologia de trabalho
│   │   ├── 6 - Testimonials.tsx # Depoimentos
│   │   ├── 7 - FAQ.tsx      # Perguntas frequentes
│   │   ├── c - Carousel.tsx # Componente de carrossel
│   │   └── f - Footer.tsx   # Rodapé
│   ├── globals.css          # Estilos globais
│   ├── layout.tsx           # Layout principal
│   └── page.tsx             # Página inicial
├── components/
│   └── ui/                  # Componentes de UI (shadcn/ui)
├── public/                  # Arquivos estáticos (imagens, áudios)
└── lib/                     # Utilitários
```

---

## 🎨 Paleta de Cores

| Cor            | Hex       | Uso                   |
| -------------- | --------- | --------------------- |
| 🟢 Brand Dark  | `#16261B` | Textos principais     |
| 🌿 Green Dark  | `#192F20` | Backgrounds escuros   |
| 🌱 Green Light | `#36553F` | Destaques             |
| 🟡 Accent      | `#FFAE00` | Elementos de destaque |
| 🤍 Beige       | `#EEECE8` | Background claro      |
| 🌿 Mint        | `#E9F8EE` | Background secundário |

---

## 📱 Responsividade

O site foi desenvolvido seguindo a abordagem **mobile-first** e é otimizado para:

- 📱 **Mobile**: 375px+
- 📱 **Tablet**: 768px+
- 💻 **Desktop**: 1024px+
- 🖥️ **Wide**: 1920px+

---

## 👩‍⚕️ Sobre a Profissional

**Gislaine Mendes de Souza** - CRN9 28559

Nutricionista e educadora física especializada em:

- Nutrição Clínica
- Nutrição Estética
- Nutrição Comportamental
- Nutrição Esportiva
- Reeducação Alimentar
- Planejamento Nutricional para Empresas

---

## 📝 Licença

Este projeto é privado e de uso exclusivo de Gislaine Mendes.

---

<div align="center">

Desenvolvido com 💚 para **Ginutri**, por Kaudotdev

</div>
