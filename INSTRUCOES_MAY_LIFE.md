# May Life --- Instruções de continuidade

Este arquivo reúne o contexto essencial para continuar desenvolvendo o
May Life em conversas futuras.

## 1. O que é o May Life

May Life é um organizador pessoal em formato de aplicação web instalável
(PWA), publicado no GitHub Pages e usado principalmente no iPhone. A
aplicação é de uso pessoal, com inserção manual de informações e
armazenamento local no navegador.

O objetivo é evoluir gradualmente para um organizador bonito, acolhedor,
simples de usar e personalizável.

## 2. Como trabalhar neste projeto

-   Conversar em português brasileiro, com tom caloroso, direto e
    colaborativo.
-   Trabalhar uma etapa de cada vez. Evitar listas enormes de tarefas e
    muitas perguntas simultâneas.
-   **Antes de alterar qualquer arquivo, apresentar a proposta e validar
    com a May.** Não implementar alterações não aprovadas.
-   Quando houver uma dúvida que afete o funcionamento, perguntar antes
    de decidir.
-   Ao entregar uma atualização, fornecer um ZIP completo com todos os
    arquivos necessários para substituir no GitHub Pages.
-   Explicar de forma curta como atualizar e como testar.
-   Não afirmar que algo foi testado no iPhone ou no GitHub se isso não
    tiver sido realmente feito.
-   Preservar funcionalidades existentes. Não remover ou reformular algo
    sem aprovação.
-   Preferir soluções simples, adequadas a uma usuária que utiliza o app
    no celular.

## 3. Identidade visual

A identidade do May Life deve ser: - Fofa, delicada, acolhedora e
organizada. - Fundo creme, cartões claros, verde-sálvia, rosa, lavanda e
azul suave. - Texto em marrom. - Cantos arredondados, ícones e detalhes
de patinhas. - Ícones são bem-vindos; a usuária gosta bastante deles. -
Manter consistência visual entre telas, ilustrações e mascotes.

### As quatro gatas

-   Nyu: gata rajada marrom.
-   Kennedy: gata branca com olhos de cores diferentes (um azul e um
    verde).
-   Dory: gata preta e branca, peludinha, com peito branco e olhos
    amarelo-esverdeados.
-   Sakura: gata preta e branca, de pelo mais curto e olhos
    amarelo-esverdeados.

As ilustrações devem manter aparência consistente entre si. Dory é a
mascote sazonal principal.

## 4. Estrutura técnica e regras críticas

-   Aplicação estática: `index.html`, `manifest.json`, `sw.js` e
    imagens.
-   Publicação: GitHub Pages.
-   Armazenamento local no navegador.
-   Chave de armazenamento financeiro existente: **`lifeos-v1`**. Não
    renomear nem alterar seu formato sem autorização explícita e plano
    de migração.
-   Os dados de Mercado e Wishlist usam armazenamento separado.
-   Receitas também usam armazenamento separado.
-   Preservar compatibilidade com o manifesto e o service worker.
-   Ao adicionar arquivos de imagem, incluí-los no ZIP e na lista de
    pré-cache do `sw.js`, quando aplicável.
-   Atualizar o nome/versão do cache do service worker ao publicar
    mudanças que exigem invalidação de cache.
-   Não apagar nem limpar dados locais automaticamente.
-   Backup e restauração são funcionalidades importantes. Mudanças no
    formato do backup precisam manter compatibilidade com backups
    anteriores sempre que possível.

## 5. Funcionalidades e decisões já aprovadas

### Menu lateral

Ordem aprovada: 1. 🏠 Início 2. 👛 Finanças 3. 🎯 Metas 4. 🛒 Mercado 5.
🛍️ Wishlist 6. 🍰 Receitas 7. 🏋️ Treinos 8. 📖 Livros 9. ✅ Hábitos 10.
📅 Visão anual 11. 📖 Guia do May Life 12. ⚙️ Configurações

A seção "Aparência" foi removida do menu.

### Finanças

-   Início dos lançamentos: 01/01/2027.
-   Visão anual de 2027.
-   Categorias de receitas:
    -   Salário
    -   PLR
    -   Décimo Terceiro
    -   Férias
    -   Cashback
    -   Extra (Pesquisas/TikTok)
    -   Outros
-   Categorias de investimentos:
    -   Tesouro Direto
    -   Renda fixa
    -   Ações
    -   FIIs
    -   ETFs
    -   Outros
-   Categorias de despesas:
    -   Casa: moradia, condomínio, decoração, manutenção.
    -   Alimentação: mercado, delivery, restaurantes, lanchinhos,
        drinks.
    -   Pessoal: beleza, acessórios, vestuário.
    -   Gatas: alimentação, saúde, brinquedos, acessórios.
    -   Entretenimento: jogos, lazer, eventos.
    -   Saúde: consultas, medicamentos, tratamentos.
    -   Transporte: aplicativos, combustível, transporte público.
    -   Viagens: passagens, hospedagem, passeios.
    -   Financeiro: assinaturas, tarifas e serviços.
    -   Desenvolvimento: educação, livros, cursos.
    -   Outros: presentes, emergências e diversos.

### Dory e calendário sazonal

-   26/12 a 03/01: Dory Ano Novo.
-   04/01 a 28/02: Dory Verão.
-   Março: Dory padrão.
-   Abril: Dory Páscoa.
-   Maio: Dory de Aniversário.
-   Junho: Dory Junina.
-   Julho a setembro: Dory Inverno.
-   Outubro: Dory Halloween.
-   Novembro: Dory padrão.
-   01/12 a 25/12: Dory Natalina.

A página inicial deve mostrar a contagem regressiva para a próxima Dory
quando faltarem até 10 dias, com uma mensagem divertida e específica
para o tema que está chegando.

### Mercado

-   Deve permitir adicionar itens pontuais e recorrentes.
-   Um item recorrente concluído sai da compra atual e aparece em
    "Próxima compra".
-   Deve haver uma ação "Desfazer" para corrigir um check feito por
    engano.
-   Deve ser possível iniciar a próxima compra, movendo os itens
    recorrentes pendentes para a lista atual.
-   Evitar que itens recorrentes precisem ser cadastrados novamente a
    cada compra.

### Wishlist

Cada item pode ter: - Nome. - Preço editável. - Link do produto. -
Observações. - Data de inclusão e indicação de "adicionado há X dias".

### Receitas

Categorias iniciais: - Doces - Salgados - Rápidos - Bebidas - Outros

Cada receita deve permitir: - Nome. - Categoria. - Ingredientes em
texto. - Modo de preparo em texto. - Observações opcionais.

### Backup

A usuária quer conseguir transferir os dados quando trocar de celular. O
Guia deve explicar como exportar e restaurar os dados. É importante
deixar claro quais áreas estão incluídas no backup e não prometer que
dados locais serão transferidos automaticamente.

## 6. Arquivos e publicação

Em uma entrega: - Incluir todos os arquivos necessários para o
funcionamento, inclusive imagens. - Conferir referências locais a
imagens e arquivos. - Conferir sintaxe JavaScript quando possível. -
Conferir se os recursos incluídos no pré-cache do service worker
existem. - Gerar um ZIP completo, sem arquivos temporários de teste. -
Informar que a usuária deve extrair o ZIP e substituir os arquivos no
repositório GitHub, sem apagar os dados do navegador. - Recomendar gerar
um backup antes de mudanças grandes.

## 7. Regra final

O May Life é um projeto contínuo e colaborativo. A prioridade é
preservar o que já funciona, manter a identidade visual aprovada e
evoluir com pequenas melhorias validadas pela usuária.
