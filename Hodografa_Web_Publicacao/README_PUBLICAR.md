# Laboratório Virtual — Hodógrafa de Hamilton (versão web 1.0)

## Arquivos distribuídos

- `index.html`: interface, gráficos, animação e cálculos, sem bibliotecas externas.
- `manifest.webmanifest`: metadados para adicionar a um dispositivo como aplicativo web, opcionalmente.
- `service-worker.js`: permite abrir o simulador mesmo sem conexão depois que o conteúdo foi baixado e armazenado pelo navegador.
- `icon-192.png`, `icon-512.png`: ícones para o aplicativo web.
- `.nojekyll`: facilita a publicação dos arquivos estáticos no GitHub Pages.

Se você só deseja um arquivo HTML que abra em um computador, utilize **Hodografa_Simulador_Offline.html** (fornecido separadamente). Basta dar dois cliques; não é necessário instalar Python, Jupyter nem bibliotecas.

## Publicação gratuita: GitHub Pages

1. Entre em https://github.com e crie um repositório, por exemplo `hodografa-hamilton`.
2. Extraia este ZIP e envie **o conteúdo da pasta**, incluindo `index.html`, para a raiz do repositório. Não envie apenas o ZIP.
3. Acesse **Settings → Pages → Build and deployment → Source → Deploy from a branch**.
4. Escolha **main** e **/(root)** e salve.
5. Após a publicação, a URL costuma ter a forma `https://SEU-USUARIO.github.io/hodografa-hamilton/` (substitua pelo endereço apresentado pelo GitHub).
6. Abra a URL no celular, notebook ou tablet. Compartilhe o link ou gere um QR Code para uso em sala de aula.

**Não há necessidade de instalar aplicativo**: basta abrir o endereço em um navegador atualizado. O usuário pode, se desejar, adicionar um atalho à tela inicial. O conteúdo passa a funcionar offline depois de uma visita com conexão e depois de seu armazenamento local; isso depende do navegador e o cache pode ser removido pelo sistema.

## O que esta primeira versão já faz

- Dois gráficos sincronizados: plano da órbita e espaço de velocidades.
- Modo velocidades `v₁` e `v₂`, preservando `vₚ` e `vₐ` para órbitas ligadas.
- Modo de excentricidade livre `0 ≤ e ≤ 1,8`, incluindo parábolas e hipérboles.
- Raio da hodógrafa, deslocamento, excentricidade e energia específica calculados ao vivo.
- Evolução temporal de órbitas elípticas resolvendo `M = E − e sen E` numericamente.
- Possibilidade de observar 12 setores percorridos em intervalos de tempo iguais.
- Experimentos pré-configurados, exportação de gráficos em PNG e tabelas em CSV.
- Layout que se adapta a telas menores.

## Modelo físico e ajustes em relação ao notebook original

Adota-se parâmetro gravitacional normalizado constante `μ = GM = 1`. As identidades são

```
R_h = (v_p + v_a)/2       d = (v_p - v_a)/2       e = d/R_h
p = μ/R_h²               ε = E/m = (d² - R_h²)/2
r(θ) = p/[1 + e cos(θ)]  v_x = -R_h sen θ        v_y = R_h cos θ + d
```

No notebook original, `p` era fixado em 1 ao mesmo tempo em que `R_h` variava, o que implicitamente modificava `μ`. Agora `μ` fica fixo e `p` muda coerentemente com `R_h`; por isso, ao alterar a escala das velocidades, a dimensão física da órbita também muda. Esse é um aperfeiçoamento da consistência dinâmica, não uma simples reprodução visual pixel a pixel.

Em órbitas elípticas, o tempo mostrado como `t/T` é a fração de um período físico `T`; a animação pode ser acelerada/retardada por conveniência, sem mudar a relação entre posição e tempo orbital normalizado. Os cenários parabólicos e hiperbólicos ainda usam representação estática: não têm período, e a aplicação **não** inventa uma animação periódica nessas condições. Não existe apoastro em órbitas abertas.

## Observações e limites

- Trata-se de um **protótipo funcional** para revisão didática, não de uma ferramenta validada experimentalmente.
- Foi verificada a execução da interface em um navegador Chromium de teste, com dimensões de tela de notebook e celular; recomendamos confirmar o funcionamento no dispositivo real antes de usá-lo em aula.
- Para abrir o HTML diretamente em celulares, há restrições diferentes por sistema operacional. A forma mais simples e consistente é **publicá-lo e abrir pelo link HTTPS**.
- O modo offline da versão publicada depende de `service workers`, que precisam de HTTPS (o GitHub Pages fornece HTTPS).
- O simulador não contém serviços remotos, rastreadores ou bibliotecas por CDN.

## Artigo e citação

Artigo de referência: *A Hodógrafa de Hamilton como Ferramenta Didática para o Ensino de Mecânica Orbital e Analítica* — M. S. H. Costa. A citação e a versão dos materiais devem ser revisadas antes do depósito definitivo no Zenodo.
