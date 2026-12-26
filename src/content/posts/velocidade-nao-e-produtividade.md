---
title: 'Velocidade não é produtividade, e cautela também não'
description: 'Rodar mais tasks e gastar mais tokens não é produtividade. Mas deixar a ferramenta ociosa também não é cuidado. Onde eu acho que tá o meio-termo.'
tags: ['ia', 'produtividade']
createdAt: '2026/12/26'
draft: false
---

A gente vive um momento muito interessante com IA. São ferramentas que genuinamente ajudam, que aceleram coisas que antes levavam horas, e eu sou super a favor do uso delas, claramente. Só que tem um padrão se consolidando na indústria que vale a gente ficar de olho pra não cair nele também:

**a busca por mais tasks, mais tokens e mais paralelismo, a qualquer custo.**

Isso não é produtividade, é ilusão de produtividade. É velocidade de hoje virando débito técnico de amanhã.

Mas, depois de um tempo defendendo isso, comecei a me incomodar com o outro lado da moeda também. Então esse texto tem duas metades, e as duas são opinião minha.

## O teto que protegia a gente

Li um [artigo da Harvard Business Review](https://www.theregister.com/2026/03/09/ai_brain_fry_managing_agents/) que descreve um fenômeno chamado **"AI brain fry"**: fadiga mental causada pelo uso excessivo de IA e pela gestão de vários agentes ao mesmo tempo. O que mais me chamou atenção foi a ideia de que a IA removeu o "governador natural" do trabalho.

Antes, a sua velocidade tinha um teto: raciocínio, pesquisa, digitação. Esse teto era frustrante, mas também protegia. Agora o único limite é a sua resistência cognitiva, e a maioria das pessoas só descobre onde fica o próprio limite depois de já ter passado dele.

## Eficiência é o quanto menos problema seu código vai gerar

Quem trabalha num produto grande sabe: tem muita interdependência, muito contexto histórico e regra de negócio que não tá escrita em doc nenhum.

Eu venho falando isso há um tempo: **eficiência não deve ser medida em quantidade de tasks fechadas ou de tokens gastos.** Eficiência real é o quanto menos problemas o seu código vai gerar nos próximos 6, 12, 18 meses.

Às vezes usar a IA numa única task, com atenção total, revisando cada detalhe e entendendo o que ela gerou, é **mais produtivo** do que paralelizar N tasks e entregar N problemas futuros.

Hoje o meu fluxo é mais ou menos esse: uma task de médio porte com foco, e coisas menores rodando em paralelo. Task grande, dependendo do caso, ainda pede foco extremo. E tá tudo bem, não existe resposta pronta, depende da complexidade, do contexto e do risco.

## O outro lado: capacidade ociosa também é desperdício

Agora a parte que começou a me incomodar.

**Não precisamos gastar tudo sempre, mas se você nunca gasta tudo, isso também é um problema.**

A capacidade que a gente tem hoje nas ferramentas de agente (janelas de contexto enormes, sub-agentes em paralelo, skills carregadas sob demanda) é absurdamente diferente do que era seis meses atrás. E mesmo assim muita gente segue usando como se fosse um agente por vez, contexto curto, uma task de cada vez.

Deixar essa capacidade ociosa não é "ser cuidadoso". É desperdiçar a chance de fazer **algo a mais**: aquilo que ninguém te pediu, mas que gera notoriedade pra você ou pra empresa justamente porque sobrou fôlego pra puxar.

Quando vejo alguém terminar a sessão sempre com tokens sobrando, pra mim só tem duas explicações:

1. **Ainda não entendeu como a ferramenta funciona.** Não sabe disparar sub-agentes em paralelo, não usa skills e MCP pra carregar contexto sob demanda, não pensou em quebrar a task em frentes que rodam juntas.
2. **Não tem demanda suficiente.** Terminou o que era prioritário e ficou esperando cair a próxima.

O primeiro a gente resolve compartilhando aprendizado. O segundo é **problema de gestão**: meu, dos outros tech leads, da liderança em geral.

## O que eu deixo engatilhado

A saída que eu defendo é todo dev ter, junto com o que é prioritário, mais ou menos isso na fila:

- **1 ou 2 frentes técnicas** que você queria endereçar mas nunca tem tempo: o refactor que dói, a lib pra avaliar, o débito que volta toda sprint
- **1 estudo ou POC** que toca no seu stack: testar uma feature nova da ferramenta, validar uma lib, prototipar um agente, escrever uma skill
- **1 melhoria de DX ou de produto** que ninguém priorizou, mas que você acha que faz diferença

Essas frentes ficam no background. Você puxa quando termina o prioritário, quando uma task fica esperando review, ou quando o agente principal tá rodando algo longo e dá pra disparar outro sub-agente em paralelo.

Isso não é teoria, é o que eu venho fazendo quando sobra capacidade. Já saiu MVP de feature que tava parada no backlog porque eu disparei um sub-agente por fonte de dados enquanto o prioritário andava. Já migrei várias telas pra um design system novo em paralelo, enquanto eu cuidava só das partes que pediam revisão fina. E já saiu um script pra deixar o dump do banco de desenvolvimento mais leve, daquelas coisas que ninguém pede mas que doem toda vez que alguém precisa restaurar a base local.

Em todos os casos, o resultado só existe porque tinha capacidade sobrando. Se eu tivesse usado "uma sessão pra uma task", essas coisas ainda estariam paradas.

## Não é contradição

A primeira metade é sobre **não confundir velocidade com produtividade**: não é porque rodou dez sub-agentes que entregou mais valor.

A segunda é sobre **não confundir cautela com eficiência**: se você sistematicamente usa menos do que a ferramenta entrega, ou ainda não dominou ela, ou não tem demanda pra encher o tanque.

O ponto que importa é o do meio: usar com critério, mas usar **inteiro** quando faz sentido.

Eu sei que só de pensar em manter N frentes em background já trava pra algumas pessoas. Controlar várias coisas ao mesmo tempo é genuinamente desgastante se você não tem estrutura, e faz total sentido o desconforto. A parte boa é que isso é treinável. Eu mesmo não dava conta antes, e o que me destravou foi ter um segundo cérebro, que eu conto melhor em [como dar conta de muitos contextos ao mesmo tempo](/blog/muitos-contextos).

E você, tá mais pro lado da pressa ou da cautela?
