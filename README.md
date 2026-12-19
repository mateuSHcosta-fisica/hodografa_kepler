#  Hodógrafa de Hamilton: Laboratório Virtual para Mecânica Orbital

> **Desenvolvimento documentado (17/12/2026)** — A evolução do simulador e da proposta didática é acompanhada no [Plano de desenvolvimento](docs/PLANO_DESENVOLVIMENTO.md), no [Registro de decisões](docs/REGISTRO_DECISOES.md) e nas [Issues do projeto](https://github.com/mateuSHcosta-fisica/hodografa_kepler/issues). As propostas de alteração do artigo não devem ser confundidas com revisões já incorporadas ao Overleaf ou testes concluídos.


[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/drive/1zXxVV2EYAurAkbrpkszD0RScOSWrhPNj#scrollTo=uNUTpi_NbScd)
[![DOI](https://zenodo.org/badge/1371945276.svg)](https://doi.org/10.5281/zenodo.23436895)


Este repositório contém o material suplementar e os códigos-fonte das simulações interativas descritas no artigo **"A Hodógrafa de Hamilton como Ferramenta Didática para o Ensino de Mecânica Orbital e Analítica"** (manuscrito em preparação para submissão à *Revista Brasileira de Ensino de Física — RBEF*).

**Autores do artigo:** Mateus S. H. Costa, Vinycios M. André e Rodrigo Alves Dias.

**Afiliação informada no manuscrito:** Universidade Federal de Juiz de Fora, Departamento de Física, Juiz de Fora, Minas Gerais, Brasil.

**[Abrir o simulador web](https://mateushcosta-fisica.github.io/hodografa_kepler/Hodografa_Web_Publicacao/)** — acesso direto no navegador, sem instalação de Python.

## Como citar o artigo

M. S. H. Costa, V. M. André e R. A. Dias, *A Hodógrafa de Hamilton como Ferramenta Didática para o Ensino de Mecânica Orbital e Analítica* (manuscrito em preparação para submissão, 2026).

O DOI e os dados bibliográficos definitivos do artigo serão acrescentados quando disponíveis. O DOI do material computacional identifica o depósito no Zenodo, não o artigo científico.

O objetivo deste projeto é fornecer uma ferramenta baseada na **Teoria das Múltiplas Representações**, permitindo que estudantes e professores explorem o Problema de Kepler de forma dinâmica, transitando fluidamente entre o Espaço de Posições (órbita física) e o Espaço de Velocidades (Hodógrafa).

---

## O que você encontrará neste laboratório?

O repositório disponibiliza simulações interativas desenvolvidas em Python (via Jupyter Notebook / Google Colab), divididas em duas abordagens pedagógicas:

1. **A Geometria da Órbita (Simulação Estática/Interativa):**
   - O usuário controla as velocidades absidais: no periastro ($v_p$) e no apoastro ($v_a$).
   - A simulação calcula instantaneamente o raio da hodógrafa ($R_h$), o deslocamento do seu centro ($d$) e a excentricidade ($e$).
   - Visualização em painel duplo mostrando que, independentemente da excentricidade geométrica da órbita, a trajetória da velocidade é sempre um círculo sob uma força central do tipo inverso-quadrática.

2. **A Evolução Cinética (Simulação Animada):**
   - Resolve a Equação de Kepler por métodos numéricos (Newton-Raphson) para avançar a órbita no "tempo real" da física.
   - Demonstra a Segunda Lei de Kepler (Lei das Áreas) revelando que o vetor velocidade não percorre a hodógrafa de forma uniforme, acelerando no periastro e retardando no apoastro.

---

## Como Executar as Simulações

A maneira mais rápida para uso em sala de aula é a [versão web](https://mateushcosta-fisica.github.io/hodografa_kepler/Hodografa_Web_Publicacao/), que não requer instalação local. Para explorar a versão original em Python, utilize o Google Colab ou o Jupyter Notebook.

### Opção A: Execução via Google Colab (versão Python)
1. Clique no botão **Open in Colab** no topo desta página.
2. Com o notebook aberto, vá no menu superior e clique em `Ambiente de Execução > Executar Tudo` (ou `Runtime > Run All`).
3. Uma mensagem de alerta do Google pode aparecer. Clique em "Executar assim mesmo".
4. Utilize os controles deslizantes (*sliders*) gerados abaixo das células de código para interagir com a física do sistema.

### Opção B: Execução Local (Jupyter Notebook)
Para executar o laboratório na sua própria máquina, você precisará ter o Python instalado com as seguintes dependências:
```bash
pip install numpy matplotlib plotly ipywidgets
```
