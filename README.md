# Gerador de Palavras-passe

Gerador de palavras-passe que corre inteiramente no navegador. Nada é guardado nem enviado para servidores.

## Funcionalidades

- Comprimento entre 8 e 64 caracteres
- Escolha de maiúsculas, minúsculas, números e símbolos
- Garante pelo menos um carácter de cada tipo selecionado
- Indicador de força da palavra-passe
- Botão para copiar

## Como usar

Abre o ficheiro `index.html` no navegador. Não é preciso instalar nada.

## Segurança

As palavras-passe são geradas com `crypto.getRandomValues`, a API criptográfica do navegador. Não se usa `Math.random`, que não é seguro para este fim.
