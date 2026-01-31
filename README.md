# PBO-BizOps Wiki

Sistema de documentação usando AWS CDK para criar e gerenciar páginas na Amazon Wiki.

## 🎯 Estrutura

```
PBO-BizOps/
├── Config                 # Configuração Brazil
├── package.json           # Dependências npm
├── tsconfig.json          # TypeScript config
├── cdk.json              # CDK config
├── app.ts                # CDK app principal
├── stacks/
│   └── WikiStack.ts      # Stack CDK
└── wiki/                 # 📝 Conteúdo da wiki
    ├── index.md          # Página principal
    ├── processos.md      # Processos do time
    └── projetos-ativos.md # Projetos ativos
```

## 🚀 Como Usar

### Instalação

```bash
cd C:\leo\vscode\PBO-BizOps
npm install
```

### Editar Conteúdo

Edite os arquivos markdown na pasta `wiki/`:
- `wiki/index.md` - Página principal
- `wiki/processos.md` - Processos
- `wiki/projetos-ativos.md` - Projetos

### Deploy

```bash
# Build
npm run build

# Commit e push
git add .
git commit -m "Update wiki content"
git push origin mainline

# Aguarde 10-20 minutos para deploy automático
```

## 📦 Comandos

```bash
npm run build    # Compila TypeScript
npm run watch    # Compila em modo watch
npm run synth    # Sintetiza CloudFormation
npm run deploy   # Deploy manual (se necessário)
npm run diff     # Mostra diferenças
```

## 🔗 Links

- **Wiki URL:** https://w.amazon.com/bin/view/PBO-BizOps/
- **Pipeline:** https://pipelines.amazon.com/pipelines/PBOBizOpsWiki-mainline
- **Build Queue:** https://build.amazon.com/queue?versionSet=PBOBizOpsWiki/mainline

## 📋 Configuração

- **Account:** 361907858585
- **Region:** us-west-2
- **Stage:** beta
- **Wiki Root:** PBO-BizOps

## 🔄 Workflow

1. Editar arquivos `.md` em `wiki/`
2. Commit e push para `mainline`
3. Package Builder processa automaticamente
4. Pipeline faz deploy
5. Páginas aparecem na wiki Amazon

---

**Status:** ✅ Projeto limpo e reorganizado  
**Data:** 31/01/2026
