# Caderno Aberto no Pterodactyl

O pacote contém o site do cursinho da UTFPR, o servidor Node.js e o acervo da versão publicada. Inclui listas, simulados cronometrados, revisão de erros, flashcards, posts, calendário e o painel da equipe. As 245 questões importadas do ENEM e da UEL abrem individualmente, com alternativas selecionáveis e os respectivos trechos das provas quando há imagens, fórmulas ou layout especial. O catálogo inicial também inclui as questões da UTFPR e os exercícios autorais já cadastrados no código-fonte.

O Node.js 24 inclui o SQLite usado pelo servidor. O banco nasce no primeiro início em `data/caderno.sqlite`. Cadastros, edições, exclusões, imagens da equipe, métricas, senha e sessões ficam nesse banco. O conteúdo inicial acompanha os arquivos do pacote. O progresso individual, os cartões pessoais e os simulados em andamento ficam no navegador do estudante, vinculados ao endereço do site.

## Hospedagem

1. No Pterodactyl, crie um servidor a partir do egg Node.js com **Node.js 24**. Se você administra o painel, pode importar `egg-caderno-aberto.json` e selecionar **Caderno Aberto** como egg. O pacote funciona também com o [egg genérico](https://eggs.pterodactyl.io/egg/generic-node-js-generic).
2. Em **Arquivos**, envie e extraia o ZIP na raiz. Confirme que `server.js`, `package.json` e `public/` estão na raiz do servidor.
3. No egg do Caderno Aberto o comando já é `node server.js`. No egg genérico, configure **Main file** como `server.js`, **User Uploaded Files** como `1` e **Auto Update** como `0`. A aplicação roda sem bibliotecas npm externas.
4. Mantenha a alocação primária que o painel atribuiu. O servidor escuta em `0.0.0.0` e usa `SERVER_PORT`. Fora do painel, aceita `PORT` ou usa a porta `3000`.
5. Para acesso público, configure o domínio com HTTPS no proxy do seu provedor, apontando para a alocação. Em **Startup**, defina `PUBLIC_ORIGIN` com o endereço HTTPS exato que os usuários abrem no navegador, sem caminho. O egg incluso expõe essa variável. Com o egg genérico, o administrador pode adicioná-la ao egg. Para testar por HTTP direto, deixe o campo vazio.
6. Inicie o servidor. A mensagem **Caderno Aberto pronto na porta** marca o início. A rota `/health` responde com `{"ok":true}`.

## Senha da equipe

Abra **Equipe** no rodapé do site. No primeiro início de um banco novo, o console exibe **Senha inicial da equipe** e uma senha aleatória. Use essa senha compartilhada para entrar. Em **Trocar a senha da equipe**, informe a senha atual e a nova senha, com pelo menos 12 caracteres. A troca encerra as demais sessões. A sessão expira em 4 horas.

A senha inicial aparece apenas na criação do banco. Guarde-a com a coordenação. Troque-a quando alguém sair da equipe ou quando precisar distribuir uma nova senha. Cada equipe que instala o pacote recebe uma senha inicial própria.

## Dados e backups

- Ao atualizar arquivos do projeto, preserve `data/`. O banco também guarda as imagens enviadas no painel.
- Antes de uma atualização, faça backup de `data/` com o servidor parado. Com o servidor ligado, quem tem terminal pode executar `npm run backup`, que cria uma cópia consistente em `backups/`. Para restaurar, pare o servidor e substitua o banco pelo arquivo de backup, guardando o banco anterior e seus arquivos auxiliares em outro diretório.
- O endpoint público do site anterior retornou zero cadastros da equipe durante a migração. O acervo inicial faz parte do pacote. Métricas privadas e progresso salvo em navegadores no domínio anterior não foram transferidos. O novo servidor registra as atividades recebidas após o início.
- Os PDFs de origem da importação recente estão em `originais/`. As figuras que aparecem na prova estão em `public/questoes-img/`.

## Rodar no computador

Use Node.js 24. Extraia os arquivos e execute `npm start`. Abra [http://localhost:3000](http://localhost:3000). Para verificar a API e o acervo, execute `npm test`.
