# Verificação técnica da versão web — 18/12/2026

Código examinado: `Hodografa_Web_Publicacao/index.html` (blob Git d19a67704b3840a1b5ff5ed94bafa0996fff3cb5). O arquivo foi conferido pelo hash Git. O modelo utiliza mu=1, com h=1/Rh, p=1/Rh² e energia específica (d²-Rh²)/2.

## Verificação numérica reproduzível

Executar, na raiz do repositório, com Node.js:

    node tests/validacao_fisica_web.cjs

O teste extrai as funções calc, polarAt, keplerTheta e thetaLimit do HTML original. Considera Rh = 0,3; 0,5; 1; 2; 2,5 e e = 0; 0,1; 0,6; 0,95; 0,99; 1; 1,01; 1,45; 1,8. São 45 configurações, 301 pontos em cada uma, além de 101 amostras temporais por configuração fechada. Tolerância absoluta: 1e-9.

| Indicador | Resultado |
|---|---:|
| Configurações | 45/45 aprovadas |
| Pontos orbitais | 13.545 |
| Amostras temporais | 2.525 |
| Erro absoluto máximo em h | 3,464e-14 |
| Erro absoluto máximo em energia | 8,882e-15 |
| Resíduo máximo da equação da circunferência | 4,441e-15 |
| Resíduo máximo da equação de Kepler (rad) | 1,421e-14 |

As velocidades de entrada trocadas produzem os mesmos parâmetros; entrada dupla nula é sinalizada como inválida. O denominador orbital permaneceu positivo nos pontos amostrados. Foram conferidos também o manifesto, os ícones nas dimensões declaradas, a sintaxe do service worker e a ausência de scripts ou folhas de estilo remotos no HTML.

## Limites da verificação

A verificação numérica não é uma validação experimental ou pedagógica. O teste automatizado de interface não executou porque o navegador local não iniciou. A publicação HTTPS e os testes de interface, exportação e cache offline ainda dependem da homologação abaixo. Nas cônicas abertas a versão só apresenta a geometria estática.

## Homologação manual (preencher após testes reais)

- [ ] Abrir o endereço HTTPS no notebook e no celular.
- [ ] Selecionar os cenários circular, elíptico, cometa, parabólico e hiperbólico.
- [ ] Conferir o caso elíptico vp=1,6 e va=0,4: Rh=1, d=0,6, e=0,6, energia específica=-0,32.
- [ ] Reproduzir, pausar, reiniciar e mostrar setores em intervalos iguais de tempo.
- [ ] Confirmar que a animação fica indisponível nas cônicas abertas.
- [ ] Exportar PNG e CSV e abrir os arquivos.
- [ ] Após visita online e carregamento do cache, recarregar sem internet nos navegadores que suportam service worker.

Data, dispositivo, navegador, resultado e URL publicada: a registrar pelo autor.

## Versionamento

Preservar o notebook original como versão histórica: seu p fixo implica mu variável quando Rh varia. A versão web usa mu fixo. O DOI da versão exata a ser citada deve ser confirmado no Zenodo; não confundir versão específica e DOI de todas as versões. Não foram realizadas alterações no código do simulador.

## Registro de revisão editorial — 19/12/2026

A inclusão dos créditos dos autores do artigo na interface e a atualização do identificador de cache não alteraram as funções físico-matemáticas. A verificação automatizada foi repetida na cópia de trabalho (45/45 configurações, 13.545 pontos, 2.525 amostras temporais), com os mesmos resultados numéricos registrados acima. Novo blob Git do HTML: `e37215d3e008e79f544a1efe5ce56aec6c58de18`. A homologação de interface e cache em dispositivos reais permanece separada desses testes.
