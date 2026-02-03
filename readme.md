## Densidade de Pixel

- A densidade de pixel (PPI - Pixels Per Inch ou pixel por polegada) é a quantidade de pixels exibidos em um espaço físico de ma polegada na tela de um dispositivo

- Quanto maior a densidade, mais nítida e detalhada é a imagem, porque há mais pixels compactos no mesmo espaço físico

## Independência de Densidade

- A independência de densidade é uma abordagem de desenvolvimento que permite que seus aplicativos funcionem bem em dispositivos com diferentes densidades de pixel

- Sem independência de densidade, seus elementos de interface ficariam grandes demais em telas de alta resolução ou pequenos demais em telas de baixa resolução

## Como funciona na prática

1. Unidades independentes de densidade
   - Android: usa "dp" (density-independent pixels) em vez de pixels
   - IOS: usa "points" em vez de pixels

2. Exemplo de uso:
   - Em vez de definir um botão com width: 100px, o sistema operacional calcula automaticamente quantos pixels reais usar

3. Imagens para diferentes densidades:
   - Você pode fornecer várias versões da mesma imagem para diferentes densidades
   - Android: pasta drawable-mdpi, drawable-hdpi, drawable-xhdpi, etc
   - iOS: imagem.png, imagem@2X.png, imagem@3X.png
