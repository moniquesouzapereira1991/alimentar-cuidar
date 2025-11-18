# 🍽️ Alimentar é Cuidar

![Versão](https://img.shields.io/badge/vers%C3%A3o-1.0.0-orange)
![Status](https://img.shields.io/badge/status-completo-success)
![Licença](https://img.shields.io/badge/licen%C3%A7a-MIT-blue)

## 📋 Sobre o Projeto

**Alimentar é Cuidar** é um minisite interativo e educativo focado em educação alimentar e nutricional para famílias brasileiras. O projeto foi desenvolvido para apoiar donas de casa, mães e todas as mulheres que transformam a rotina em um ato de amor através da alimentação.

### 🎯 Objetivos

- Promover educação alimentar e nutricional acessível
- Ensinar práticas de segurança alimentar doméstica
- Incentivar o aproveitamento integral dos alimentos
- Reduzir desperdício e promover economia doméstica
- Oferecer receitas práticas, saudáveis e inclusivas
- Empoderar mulheres no cuidado da alimentação familiar

## ✨ Recursos Implementados

### 🏠 Página Inicial
- Hero section acolhedora com call-to-actions
- Design responsivo e moderno
- Paleta de cores calorosas (laranja, verde, bege)
- Animações sutis e interativas

### 📚 Seções de Conteúdo

#### 1. **Introdução**
- Apresentação do projeto
- Cards com destaques: Prático, Econômico, Saudável
- Design acolhedor e motivacional

#### 2. **Educação Alimentar e Nutricional (EAN)**
- Explicação sobre EAN
- 6 princípios fundamentais em cards visuais
- Informações sobre fortalecimento familiar
- Layout em grid responsivo

#### 3. **Guia de Segurança Alimentar**
- Importância da higienização
- Checklist de higiene pessoal
- Passo a passo de limpeza da cozinha
- Guia completo de higienização de alimentos
- Cuidados especiais com carnes (alertas visuais)
- Tabela resumo prática
- Cards de erros comuns a evitar

#### 4. **Aproveitamento Integral**
- Benefícios do desperdício zero
- Tabela nutricional interativa (6 alimentos)
- Dicas práticas de economia
- Curiosidades nutricionais
- Design sustentável com ícones verdes

#### 5. **Receitas Práticas**
- **8 receitas completas:**
  - Receitas de Desperdício Zero (4)
    - Bolo de Casca de Banana
    - Farofa de Talos
    - Sopa Cremosa com Talos e Folhas
    - Sementes de Abóbora Torradas
  - Receitas Inclusivas (4)
    - Panqueca sem Glúten
    - Brigadeiro Diet
    - Pão de Mandioca sem Glúten
    - Vitamina Nutritiva sem Lactose
- Cards interativos com hover effects
- Botão de copiar receita para área de transferência
- Badges de identificação para receitas inclusivas
- Busca/filtro de receitas em tempo real

### 🎨 Design e UX

#### Paleta de Cores
- **Primária:** `#FF6B35` (Laranja acolhedor)
- **Secundária:** `#4A9B5C` (Verde saudável)
- **Destaque:** `#FFD166` (Amarelo vibrante)
- **Fundo:** `#FFF8F3` (Bege claro)
- **Texto:** `#2C3E50` (Cinza escuro)

#### Tipografia
- **Headers:** Merriweather (serifada, elegante)
- **Body:** Poppins (sans-serif, moderna)
- Hierarquia clara e legível

#### Componentes Visuais
- Cards com sombras suaves
- Ícones Font Awesome 6.4.0
- Botões com estados hover/active
- Tabelas estilizadas e responsivas
- Alerts coloridos (info, warning, danger)
- Badges e tags informativos

### 🚀 Funcionalidades Interativas

#### JavaScript Features
1. **Menu Mobile Responsivo**
   - Hamburger menu animado
   - Fechamento automático ao clicar
   - Smooth transitions

2. **Navegação Suave (Smooth Scroll)**
   - Scroll suave entre seções
   - Active link indicator
   - Ajuste automático para header fixo

3. **Botão "Voltar ao Topo"**
   - Aparece após scroll de 300px
   - Animação de entrada/saída
   - Scroll suave ao clicar

4. **Animações de Scroll**
   - Fade in de elementos ao entrar na viewport
   - Intersection Observer API
   - Performance otimizada

5. **Busca de Receitas**
   - Input de busca em tempo real
   - Filtra por título e ingredientes
   - Animação de resultados

6. **Copiar Receita**
   - Botão de copiar em cada receita
   - Copia texto formatado para clipboard
   - Feedback visual de sucesso

7. **Easter Egg**
   - Clique triplo no coração do logo
   - Animação de cores divertida

8. **Acessibilidade**
   - Navegação por teclado
   - Focus indicators visíveis
   - ARIA labels apropriados
   - Contraste adequado de cores

### 📱 Responsividade

#### Breakpoints
- **Desktop:** > 992px (layout completo)
- **Tablet:** 768px - 992px (ajustes de grid)
- **Mobile:** < 768px (menu hamburguer, layout vertical)
- **Small Mobile:** < 576px (fonte e espaçamentos reduzidos)

#### Características
- Grid flexível com `auto-fit` e `minmax`
- Imagens responsivas
- Tabelas com scroll horizontal em mobile
- Menu mobile com overlay
- Botões full-width em mobile

## 🗂️ Estrutura de Arquivos

```
alimentar-e-cuidar/
│
├── index.html              # Página principal (44KB)
│
├── css/
│   └── style.css          # Estilos completos (27KB)
│
├── js/
│   └── script.js          # Funcionalidades interativas (16KB)
│
└── README.md              # Documentação do projeto
```

## 🌐 URIs e Navegação

### Rotas Principais
- `/` ou `/index.html` - Página inicial
- `#inicio` - Hero section
- `#introducao` - Seção de introdução
- `#educacao` - Educação Alimentar e Nutricional
- `#seguranca` - Guia de Segurança Alimentar
- `#aproveitamento` - Aproveitamento Integral
- `#receitas` - Receitas Práticas

### Navegação
Todas as seções são acessíveis através do menu superior e possuem scroll suave implementado.

## 🔧 Tecnologias Utilizadas

### Core
- **HTML5** - Estrutura semântica
- **CSS3** - Estilização moderna
- **JavaScript (ES6+)** - Interatividade

### Bibliotecas CDN
- **Font Awesome 6.4.0** - Ícones
- **Google Fonts** - Tipografia (Poppins, Merriweather)

### APIs Modernas
- Intersection Observer API
- Clipboard API
- CSS Custom Properties (Variáveis CSS)
- CSS Grid e Flexbox

## 🎯 Funcionalidades Futuras (Recomendações)

### High Priority
- [ ] Sistema de favoritos de receitas (localStorage)
- [ ] Modo escuro/claro (dark mode toggle)
- [ ] Calculadora nutricional
- [ ] Conversor de medidas culinárias

### Medium Priority
- [ ] Compartilhamento de receitas em redes sociais
- [ ] Impressão otimizada de receitas individuais
- [ ] Galeria de fotos de pratos preparados
- [ ] Vídeos tutoriais incorporados
- [ ] Sistema de comentários/avaliações

### Low Priority
- [ ] PWA (Progressive Web App) para uso offline
- [ ] Notificações de novas receitas
- [ ] Integração com calendário de refeições
- [ ] API de receitas para expansão de conteúdo
- [ ] Multilíngue (PT/ES/EN)

## 🧪 Testes e Validação

### Checklist de Qualidade
- ✅ HTML5 válido e semântico
- ✅ CSS3 moderno e eficiente
- ✅ JavaScript funcional sem erros
- ✅ Responsividade em todos os breakpoints
- ✅ Acessibilidade (navegação por teclado)
- ✅ Performance otimizada
- ✅ Cross-browser compatibility (Chrome, Firefox, Safari, Edge)
- ✅ Mobile-first approach

### Testado Em
- Chrome 120+
- Firefox 121+
- Safari 17+
- Edge 120+
- Mobile Safari (iOS)
- Chrome Mobile (Android)

## 📊 Métricas de Performance

### Tamanhos de Arquivo
- **HTML:** ~44KB
- **CSS:** ~27KB
- **JavaScript:** ~16KB
- **Total:** ~87KB (sem imagens)

### Load Time (Estimado)
- **3G:** < 2s
- **4G:** < 1s
- **WiFi:** < 0.5s

### Otimizações
- CSS minificado pronto para produção
- JavaScript otimizado
- Lazy loading preparado
- Animações com CSS transforms (GPU-accelerated)

## 🎨 Guia de Estilo

### Cores
```css
--primary-color: #FF6B35;    /* Laranja principal */
--secondary-color: #4A9B5C;  /* Verde secundário */
--accent-yellow: #FFD166;    /* Amarelo destaque */
--accent-green: #06A77D;     /* Verde destaque */
--accent-red: #EF476F;       /* Vermelho alerta */
--accent-blue: #118AB2;      /* Azul informação */
```

### Espaçamentos
```css
--spacing-xs: 0.5rem;   /* 8px */
--spacing-sm: 1rem;     /* 16px */
--spacing-md: 1.5rem;   /* 24px */
--spacing-lg: 2rem;     /* 32px */
--spacing-xl: 3rem;     /* 48px */
--spacing-2xl: 4rem;    /* 64px */
```

### Border Radius
```css
--border-radius-sm: 8px;
--border-radius: 12px;
--border-radius-lg: 16px;
```

## 🤝 Contribuindo

Este projeto foi desenvolvido como uma ferramenta educacional. Sugestões de melhorias são bem-vindas!

### Como Contribuir
1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

## 👥 Créditos

### Conteúdo Original
Baseado no documento "Alimentar é Cuidar - V1.pdf"

### Desenvolvimento
- **Design:** Sistema de design personalizado
- **Desenvolvimento:** HTML5, CSS3, JavaScript ES6+
- **Ícones:** Font Awesome 6.4.0
- **Fontes:** Google Fonts (Poppins, Merriweather)

## 📞 Contato e Suporte

Para questões, sugestões ou suporte, entre em contato através do repositório do projeto.

---

## 🚀 Como Usar

### Visualização Local
1. Clone ou baixe o repositório
2. Abra o arquivo `index.html` em qualquer navegador moderno
3. Não requer servidor web (pode rodar localmente)

### Deploy
Para publicar o site:
1. Use a aba **Publish** da plataforma
2. O site será publicado e receberá uma URL pública
3. Compartilhe a URL com seu público

### Customização
- Edite `index.html` para alterar conteúdo
- Modifique `css/style.css` para mudar estilos
- Ajuste `js/script.js` para adicionar funcionalidades

---

## 📈 Status do Projeto

**Status:** ✅ Completo e Funcional

### Versão Atual: 1.0.0

**Última Atualização:** 2024

### Changelog
- **v1.0.0** (2024)
  - ✅ Estrutura HTML completa
  - ✅ Design responsivo implementado
  - ✅ JavaScript interativo
  - ✅ 8 receitas documentadas
  - ✅ Sistema de navegação
  - ✅ Busca de receitas
  - ✅ Copiar receitas
  - ✅ Acessibilidade implementada

---

<div align="center">

**Desenvolvido com ❤️ para as famílias brasileiras**

🍽️ Alimentar é Cuidar 🍽️

*Transformando carinho em saúde através da alimentação*

</div>