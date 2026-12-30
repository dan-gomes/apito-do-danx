# Apito do Danx

**Jogue agora no navegador:** https://dan-gomes.github.io/apito-do-danx/

Jogo de áudio para pessoas cegas ou com baixa visão. Você é o Danx, guarda de trânsito no meio de um cruzamento. Pelo som, você descobre de que lado vem cada veículo e dá as ordens do agente de trânsito previstas no CTB:

- **Siga:** um silvo breve, com o braço estendido e o antebraço puxando para trás.
- **Diminua:** um silvo longo, com o braço estendido subindo e descendo.
- **Pare:** dois silvos breves, com o braço levantado.

A narração é gravada em português, inglês, espanhol e mandarim.

O jogo é livre para a comunidade de jogos acessíveis usar na educação de trânsito para pessoas cegas: em aulas, oficinas de orientação e mobilidade, escolas e associações. Pode copiar, adaptar e traduzir (veja a licença no fim).

## Controles

| Jeito de jogar | Siga (lado do carro) | Diminua | Pare | Situação | Pausa |
|---|---|---|---|---|---|
| Teclado | Setas | Espaço | Enter | R | P ou Esc |
| Tela de toque | Deslizar para o lado | Segurar o dedo | Dois toques rápidos | Um toque | Dois dedos |
| Voz (tecla V) | "esquerda", "direita", "frente", "trás" | "devagar" | "pare" | "situação" | "pausa" |
| Webcam (tecla C) | Braço estendido para o lado e antebraço dobrando; braço para a frente e antebraço subindo; mão sobre o ombro (trás) | Braço estendido subindo e descendo | Braço levantado | — | — |

Com leitor de tela ligado, o jogo troca para um menu de botões.

## Turnos

Treino, cinco turnos e um plantão livre. Nos três primeiros turnos, os carros param sozinhos na faixa. Do turno 4 em diante, eles só param com a ordem de pare.

## Como rodar

O jeito mais fácil é abrir o link acima. Para rodar no seu computador, sirva a pasta com qualquer servidor estático e abra o `index.html`. A câmera e o microfone só funcionam em `https` ou em `localhost`.

```
python3 -m http.server 8000
```

O comando de voz usa o reconhecimento de fala do navegador: funciona no Chrome, no Edge e no Safari. No Firefox, use teclado, toque ou webcam. No Chrome e no Edge, esse reconhecimento envia o áudio do microfone para o serviço de fala do fabricante do navegador. A webcam é diferente: o reconhecimento dos gestos acontece dentro do próprio computador e nenhuma imagem sai dele.

## Arquivos

- `index.html`: o jogo inteiro (desenho, som, regras, controles e reconhecimento dos gestos).
- `i18n.js`: todos os textos nos quatro idiomas.
- `voz/`: falas gravadas com vozes da ElevenLabs (Alex, Chris, Leonardo e Robin). `voz/index.json` e `voz/<idioma>/index.json` ligam cada frase ao seu arquivo ou ao trecho dentro de um pacote.
- `pose/`: MediaPipe Pose 0.5.1675469404, do Google, sob a licença Apache 2.0. Faz o reconhecimento do corpo dentro do próprio navegador; nenhuma imagem sai do computador.

## Como contribuir

- **Teste com jogadores cegos** e conte o que funcionou e o que confundiu, em [Issues](https://github.com/dan-gomes/apito-do-danx/issues).
- **Traduções:** os textos ficam em `i18n.js`. Um idioma novo precisa dos textos e, para ter a voz gravada, das falas em `voz/<idioma>/`. Sem gravação, o jogo usa a voz do aparelho.
- **Regras de trânsito de outros países:** os gestos e silvos seguem o CTB brasileiro. Adaptações para outras legislações são bem-vindas.

## Licença

- Código (`index.html`, `i18n.js`): [MIT](LICENSE).
- Vozes (`voz/`) e o personagem Danx: [CC BY 4.0](LICENSE-ASSETS.md). Use à vontade, dando o crédito.
- `pose/`: MediaPipe Pose, do Google, sob a [Apache 2.0](pose/LICENSE).
