# Plano de desenvolvimento — Laboratório Virtual da Hodógrafa de Hamilton

> **Prioridade atual (17/12/2026):** seguir o [recorte de submissão nacional](RECORTE_SUBMISSAO.md). Os demais marcos permanecem como expansão futura, sem bloquear a entrega editorial.

**Atualização:** 2026-12-17  
**Estado:** desenvolvimento científico e pedagógico em andamento  
**Escopo:** simulador web, notebook de referência, artigo e materiais didáticos.  
**Regra editorial:** este documento registra decisões e propostas; não constitui relatório de validação experimental nem afirma que revisões sugeridas já foram aplicadas no Overleaf.

## 1. Princípio orientador

Preservar o núcleo físico do artigo: **o espaço de velocidades como representação complementar do problema de Kepler**, permitindo relacionar as grandezas geométricas da hodógrafa às velocidades absidais, à excentricidade, à energia específica e às constantes de movimento.

O software deve ser compreensível sem conhecimento prévio de programação e funcionar em computadores e dispositivos móveis por meio de navegador. A execução local do arquivo HTML independente e o funcionamento offline da versão hospedada devem ser testados e documentados separadamente.

## 2. Estado do repositório em 2026-12-17

- `Laboratorio_Virtual__Hodografa.ipynb`: notebook Python/Jupyter original.
- `Hodografa_Web_Publicacao/index.html`: primeira implementação web em HTML/JavaScript.
- `Hodografa_Web_Publicacao/manifest.webmanifest` e `service-worker.js`: recursos destinados à experiência web/offline.
- `Hodografa_Web_Publicacao/README_PUBLICAR.md`: instruções de publicação.
- `README.md`: apresentação histórica do projeto.

**Ainda não verificado neste registro:** endereço público ativo da aplicação, matriz automatizada de testes, equivalência integral das funcionalidades entre notebook e web, publicação da revisão final do artigo. Não confundir presença dos arquivos com validação de publicação.

## 3. Etapas e critérios de conclusão

| Etapa | Status | Entrega / critério de aceite |
| --- | --- | --- |
| 1.1–1.5 Revisão físico-matemática | Propostas elaboradas; integração editorial pendente | Equações, hipóteses e interpretação do vetor LRL consistentes no manuscrito e no código |
| 2.1–2.2 Fundamentação pedagógica e objetivos | Propostas elaboradas; integração editorial pendente | Objetivos verificáveis e fundamentação sobre múltiplas representações |
| 2.3 Sequência investigativa | Próxima etapa | Quatro atividades: construção da hodógrafa; velocidades absidais/excentricidade; energia/escape; evolução temporal |
| 2.4–2.5 Materiais do professor e avaliação | Planejado | Guia docente, fichas e critérios diagnósticos/formativos |
| 3.1 Validação física do software | Planejado | Testes documentados de órbitas circular, elíptica, parabólica e hiperbólica |
| 3.2–3.3 Interface e acessibilidade | Planejado | Usabilidade em desktop/mobile, teclado/toque, legibilidade e uso offline verificados |
| 4.1 Documentação de testes e limitações | Planejado | Relatório reproduzível, casos de referência e limitações |
| 4.2 Aplicação piloto educacional | Opcional, dependente de condições éticas e institucionais | Instrumentos, amostra e resultados descritos sem alegações causais indevidas |
| 5 Consolidação editorial | Planejado | Artigo recompilado com referências no formato `\bibitem`, DOI e afirmações verificadas |
| 6 Publicação e arquivamento | Planejado | Link público verificado, release com versão, material suplementar e Zenodo atualizado |

## 4. Convenções físicas para o simulador

Para o problema gravitacional newtoniano plano, sem perturbações, usar

- `mu = GM`, parâmetro gravitacional;
- `h = L/m`, momento angular específico;
- `Rh = mu/h`, raio da hodógrafa;
- `d = e Rh`, deslocamento do centro;
- `p = h²/mu = mu/Rh²`, semilado reto;
- `epsilon = E/m = (d² - Rh²)/2`, energia mecânica específica;
- `r(theta) = p/(1 + e cos(theta))`, equação polar.

A interface deve indicar quais grandezas permanecem constantes ao longo de uma órbita e quais controles selecionam **novas condições orbitais**. Se o objetivo for comparar trajetórias ao redor do mesmo corpo central, manter `mu` fixo e recalcular `p` quando `Rh` variar.

**Domínio:** interpretar `vp` e `va` como velocidades em dois apsides finitos apenas para órbitas elípticas (incluindo o caso circular). No caso parabólico, `va -> 0` é limite no infinito; em hipérboles não existe apoastro. Para `e>1`, exibir ou explicar o arco fisicamente acessível da hodógrafa. Diferenciar o círculo geométrico auxiliar do percurso efetivo.

**Linguagem:** usar “órbita gravitacional ligada” para `epsilon < 0`; não chamar automaticamente esse critério de estabilidade diante de perturbações. Não atribuir movimento temporal hiperbólico a uma implementação que exiba apenas sua geometria.

## 5. Critérios de qualidade da versão web

1. Gráficos de posição e velocidade coerentes com as equações e sincronizados quando a animação for suportada.
2. Casos de referência reproduzíveis: ex.: `mu=1, vp=1.6, va=0.4` implica `Rh=1, d=0.6, e=0.6, p=1, epsilon=-0.32, rp=0.625, ra=2.5`.
3. Testar conservação de `h` e `epsilon` em uma trajetória, sinal de energia por classe orbital e domínio angular de órbitas abertas.
4. Identificar estados sem suporte, entradas inválidas e tolerâncias numéricas.
5. Documentar critérios de reprodução, navegador/dispositivo e data de execução de cada teste.
6. Incluir um percurso de **previsão → observação → explicação** no material didático; não confundir interação com evidência de aprendizagem.

## 6. Estrutura de documentação recomendada

- `docs/PLANO_DESENVOLVIMENTO.md`: marcos, requisitos e critérios de conclusão (este arquivo).
- `docs/REGISTRO_DECISOES.md`: decisões, justificativas, limitações e consequências.
- `docs/VALIDACAO_FISICA.md`: criar quando houver resultados de testes executados.
- `docs/SEQUENCIA_DIDATICA.md`: criar juntamente com as atividades da Etapa 2.3.
- `docs/REFERENCIAS.md`: opcional; manter citações acadêmicas consolidadas no manuscrito.
- GitHub **Issues**: tarefas com critérios de aceite e links às decisões relevantes.

## 7. Política de mudanças e publicação

- Uma mudança por objetivo; descrever hipótese física, consequência pedagógica e teste necessário.
- Separar `proposto`, `implementado`, `testado` e `publicado`.
- Para correções de código, preferir branch e pull request antes de alterar a versão de referência.
- Registrar decisões de modelo e mudanças de interface; atualizar a documentação e testes na mesma entrega.
- Fazer release e atualizar o Zenodo apenas quando conteúdo, versão, DOI e link público tiverem sido revisados.
- Preservar autoria, referências e histórico de versões do artigo.
