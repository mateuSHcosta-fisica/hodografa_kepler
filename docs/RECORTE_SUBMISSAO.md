# Prioridade de submissão nacional — 17/12/2026

Objetivo: fechar uma versão mínima publicável do manuscrito e do material suplementar, sem condicionar a submissão ao desenvolvimento extensivo do simulador. Este recorte operacional complementa o [plano de desenvolvimento](PLANO_DESENVOLVIMENTO.md); as tarefas não essenciais permanecem no horizonte futuro.

**Revista prioritária proposta:** Revista Brasileira de Ensino de Física, seção Artigos Gerais (https://www.sbfisica.org.br/v1/sbf/rbef/diretrizes-de-publicacao/). Confirmar normas vigentes e status da submissão com o autor.

## Critérios de conclusão para a submissão

- Incorporar no Overleaf as correções físico-matemáticas propostas nas etapas 1.1–1.5; revisar equações, referências cruzadas e distinção ligação/estabilidade.
- Consolidar etapa 2.3 em quatro atividades curtas (MCU, excentricidade, energia, evolução temporal). Fundamentação e objetivos já propostos na etapa 2. Não alegar eficácia sem dados educacionais.
- Referenciar a versão web como material principal, após verificação de sua execução; corrigir o notebook para campo fixo ou identificar claramente a versão antiga e o respectivo modelo. Garantir correspondência entre arquivo, README, artigo e DOI. Não presumir que o site ou Zenodo foi atualizado.
- Fazer testes mínimos de consistência física, navegador desktop e mobile, abertura offline quando aplicável e links públicos. Registrar o que foi testado.
- Revisar título, resumo bilíngue, conclusão, linguagem científica, figuras, referências e arquivos exigidos pela revista; compilar e revisar o PDF integral.
- Autor confirma versão, autoria e submissão. Não confundir envio com aceite/publicação.

## Verificação preliminar realizada em 17/12/2026

Fonte: `Hodografa_Web_Publicacao/index.html`, blob `d19a67704b3840a1b5ff5ed94bafa0996fff3cb5`. Extração e execução das funções JavaScript `calc`, `polarAt`, `thetaLimit` e `keplerTheta` em Node.js. Foram avaliados 301 pontos angulares em cada caso; tolerância relativa/absoluta escalonada de 1e-9. Em órbitas fechadas também se verificou a equação de Kepler para 11 frações de período intermediárias e as posições em 0 e meio período.

| Caso | Rh | e | energia específica (mu=1) | Resultado |
| --- | ---: | ---: | ---: | --- |
| Circular | 1 | 0 | -0.5 | passou |
| Elíptica | 1 | 0.6 | -0.32 | passou |
| Parabólica | 1 | 1 | 0 | passou |
| Hiperbólica | 1 | 1.45 | 0.55125 | passou |
| Elíptica, Rh variável | 2 | 0.6 | -1.28 | passou |

Em todos os pontos testados: momento angular específico igual a 1/Rh, energia igual à referência, circunferência de velocidades com raio Rh e centro (0,d), denominador orbital positivo no trecho exibido. Entrada de ambas as velocidades nulas sinalizada como inválida. Esta é uma verificação numérica **pontual** de funções isoladas, não uma validação integral de interface, notebook, PWA, desempenho, aprendizagem ou compatibilidade entre dispositivos.

## Adiar sem bloquear submissão

- Novos modos de animação para cônicas abertas.
- Construção gráfica guiada da hodógrafa na interface, avaliação automatizada e recursos pedagógicos adicionais.
- Guias extensos de professor e estudante; estudo piloto e pesquisa empírica de aprendizagem, sujeitos às exigências institucionais/éticas cabíveis.
- Recursos avançados de instalação e expansão do aplicativo.
