# Registro de decisões — artigo e laboratório da hodógrafa

**Iniciado:** 2026-12-17  
**Situação:** decisões discutidas na revisão do manuscrito. Os trechos LaTeX foram oferecidos para inserção manual no Overleaf; **não estão confirmados como incorporados ao artigo**. O registro não substitui as demonstrações formais nem valida automaticamente o software.

## D-001 — Preservar o núcleo da contribuição
- **Decisão:** explicar a geometria do espaço de velocidades como representação complementar do problema de Kepler, conectando forma orbital, velocidades absidais, momento angular, energia e vetor de Laplace–Runge–Lenz (LRL).
- **Motivo:** preservar a linha conceitual físico-matemática do manuscrito.
- **Consequência:** priorizar mudanças que tornem explícita a passagem entre espaço de posições e espaço de velocidades, sem ampliar excessivamente a álgebra do corpo principal.
- **Status:** diretriz adotada.

## D-002 — Delimitar as velocidades absidais
- **Decisão:** usar `Rh=(vp+va)/2` e `d=(vp-va)/2` com interpretação de periastro e apoastro finitos para órbitas elípticas; tratar o caso parabólico por limite e não chamar de apoastro o extremo geométrico da circunferência em hipérboles.
- **Motivo:** impedir associações físicas incorretas de pontos auxiliares da hodógrafa.
- **Status:** correção editorial proposta.

## D-003 — Reconstrução orbital concisa
- **Decisão:** incluir no texto principal uma ponte breve entre `v_theta=Rh+d cos(theta)` e `r(theta)=p/(1+e cos(theta))`; reservar projeção radial, tempo e limites angulares para um Apêndice B.
- **Motivo:** conectar os dois espaços sem transformar o artigo em uma exposição matemática muito longa.
- **Status:** blocos LaTeX propostos; integração pendente.

## D-004 — Campo gravitacional fixo entre configurações
- **Decisão:** para comparar órbitas no mesmo campo, adotar `mu=GM` fixo e recalcular `p=mu/Rh²`; a alteração dos controles cria **outra órbita**, e não mudança espontânea das constantes numa mesma órbita.
- **Motivo:** o notebook original fixa `p=1` em uma exploração com `Rh` variável, o que implica `mu` variável.
- **Consequência:** corrigir notebook e validar correspondência com implementação web.
- **Status:** correção requerida no notebook; validação cruzada pendente.

## D-005 — Energia: ligação versus estabilidade
- **Decisão:** `epsilon=(d²-Rh²)/2=Rh²(e²-1)/2` determina a condição ligada/não ligada; não constitui, por si, teoria de estabilidade frente a perturbações. Para hipérboles, `v_infinity=sqrt(d²-Rh²)`.
- **Motivo:** rigor físico e precisão terminológica.
- **Status:** revisão editorial proposta.

## D-006 — Vetor LRL e orientação do centro
- **Decisão:** explicitar `d_vector=(L_vector × A_vector)/(m L²)`; o vetor deslocamento do centro da hodógrafa é perpendicular ao LRL no plano orbital, com sentido definido por L.
- **Motivo:** esclarecer sinais, direção e distinção entre vetor e módulo `d`.
- **Status:** revisão do Apêndice A proposta.

## D-007 — Objetivos pedagógicos verificáveis
- **Decisão:** centrar a proposta em quatro objetivos: construção da hodógrafa; relação entre velocidades absidais e excentricidade; classificação energética; evolução temporal não uniforme.
- **Método:** atividades orientadas por previsão → observação → explicação, com registros de justificativas do estudante.
- **Motivo:** exibir representações simultâneas não garante aprendizagem da coordenação entre elas.
- **Status:** fundamentação e objetivos propostos; sequência detalhada pendente.

## D-008 — Foco do trabalho futuro e rigor bibliográfico
- **Decisão:** iniciar a Etapa 2.3 com a investigação do movimento circular; em seguida, excentricidade, energia e Lei das Áreas.
- **Referências:** inserir novas citações somente quando necessárias; entregar os registros acadêmicos no formato `\\bibitem{Chave}` usado pelo manuscrito.
- **Atenção editorial:** distinguir resultados matemáticos clássicos de contribuição autoral didática; revisar alegações de ineditismo diante da literatura.
- **Status:** plano adotado.

## Como atualizar este registro
Para cada decisão nova, adicionar D-009, D-010 etc. com **data, contexto, decisão, motivo, impacto no artigo, impacto no simulador, critérios de teste e status**. Vincular o número da decisão na respectiva Issue/PR.
