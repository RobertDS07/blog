---
title: 'Compor skills vale mais do que ter mais skills'
description: 'Um bug que o agente não resolveu sozinho, a desistência honesta dele e o que isso me ensinou sobre fazer skill chamar skill.'
tags: ['ia', 'agentes', 'skills']
createdAt: '2026/12/26'
draft: false
---

Tem uma ideia que vinha amadurecendo na minha cabeça e que um caso recente ilustrou perfeitamente: **o salto não tá em ter mais skills, tá em compor as que você já tem.**

## O caso

Chegou um bug urgente. O sintoma reportado era um timeout numa tela crítica, daquelas que bloqueiam o usuário de seguir. Confesso que passou despercebido no meio do dia e eu só fui olhar no fim da tarde. Em vez de meter a mão direto, dei uma chance pro command de bug fix que eu venho refinando, um orquestrador que tenta ir do report até o PR sozinho.

Ele rodou o pipeline dele:

- normalizou o input do card
- lançou um sub-agente pra mapear o monorepo
- produziu uma hipótese de fix, algo sobre uma query sem um filtro

Eu bati o olho e vi que a hipótese era **falso positivo**: o fix proposto ia bloquear o comportamento esperado em vez de corrigir. E o mais legal foi que o próprio command percebeu que não tinha evidência forte e **desistiu de forma honesta**. Não fez commit, não abriu PR errado, parou e me devolveu um relatório do que tinha investigado.

Isso já valeu, na real. Melhor desistir do que entregar fix errado em código de autenticação.

## O que o código não mostrava

Aí eu rodei na mão a skill de observabilidade, que consulta o APM de produção direto da CLI. Em cinco minutos achei o trace exato, algo nessa linha:

```text
GET /rota-do-fluxo              30s   timeout, 500
  ├─ query no banco              12ms  ok
  └─ GET serviço-externo         60s   FAILURE
```

O bug não era no fluxo que o sintoma apontava. Não era nem código nosso. Era uma dependência externa travando 60 segundos pra responder aquele caso específico. Invisível pra qualquer grep no monorepo, só o APM em produção mostraria.

A moral imediata: **investigação só por código engana quando o gargalo tá em rede, banco ou terceiro.** Quando o APM diverge da hipótese tirada do código, o APM ganha.

Então eu abri um PR ensinando o command de bug fix a chamar a skill de observabilidade sozinho, em paralelo com a exploração do código, com gatilhos explícitos: timeout, lentidão, erro 5xx, dependência externa, dado específico de produção.

## Skill chamando skill chamando skill

Mas o ponto que eu mais quero trazer é maior do que esse caso. Olha a quantidade de mini-skills que esse command de bug fix já compõe:

- uma que **extrai o contexto do report de bug**: as ações do usuário e até um esqueleto de teste e2e
- a de **observabilidade**, que acabou de entrar
- uma que **sobe o ambiente local** quando ele tá fora do ar
- uma de **QA**, que dirige um navegador pra reproduzir o bug com uma persona real e valida o fix com prints de antes e depois
- **reviewers automáticos** de backend e frontend, que rodam antes do PR
- uma que **abre o PR** com as labels certas e avisa o canal de review
- uma que **sobe um ambiente de preview** pra quem reportou validar
- integrações com o gerenciador de tasks e com o chat, pra mover status e fechar o loop na conversa original

E tem composição em segundo nível também: a skill de QA chama a de ambiente local quando o local não responde, e chama uma de conhecimento de domínio quando precisa entender uma regra de negócio. Skill chamando skill chamando skill.

## A regra que eu venho aplicando

**Tudo que você faz no dia a dia e que é repetível deve virar skill.** Não só porque você ganha tempo, mas porque outro command, outro dev ou outro agente seu amanhã pode compor com ela.

- uma skill solta tem valor linear
- duas skills compostas dão um produto
- N skills compostas explodem o leque do que dá pra fazer sem escrever código novo

Esse caso também me deixou três coisas que eu passei a cuidar quando escrevo uma skill pensando em composição:

1. **Gatilho explícito.** Quem chama precisa saber quando chamar. "Timeout, 5xx, dependência externa" é um gatilho; "quando fizer sentido" não é.
2. **Saber desistir.** Uma skill que devolve um relatório honesto quando não tem evidência vale mais do que uma que sempre entrega alguma coisa.
3. **Fazer uma coisa só.** A de observabilidade não sabe nada de PR, e é justamente por isso que qualquer fluxo consegue usar ela.

O caso fechou bonito porque o orquestrador foi humilde quando precisou. Com a melhoria que entrou, num próximo bug parecido ele vai chegar sozinho na causa raiz, sem eu precisar puxar a observabilidade na mão.

E aí, você sente a mesma coisa nos fluxos que tá automatizando? Tem alguma skill solta sua que tá pedindo pra ser composta com outra?
