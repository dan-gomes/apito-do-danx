# Apito do Danx

Jogo de áudio para pessoas cegas ou com baixa visão. Você é o Danx, guarda de trânsito no meio de um cruzamento. Pelo som, você descobre de que lado vem cada veículo e dá as ordens do agente de trânsito previstas no CTB:

- **Siga:** um silvo breve, com o braço estendido e o antebraço puxando para trás.
- **Diminua:** um silvo longo, com o braço estendido subindo e descendo.
- **Pare:** dois silvos breves, com o braço levantado.

A narração é gravada em português, inglês, espanhol e mandarim.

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

Sirva a pasta com qualquer servidor estático e abra o `index.html`. A câmera só funciona em `https` ou em `localhost`.

```
python3 -m http.server 8000
```

Fora do Claude, o comando de voz não aparece, porque ele usa o ditado do Claude. As vozes gravadas, o teclado, o toque e a webcam funcionam normalmente.

## Arquivos

- `index.html`: o jogo inteiro (desenho, som, regras, controles e reconhecimento dos gestos).
- `i18n.js`: todos os textos nos quatro idiomas.
- `voz/`: falas gravadas com vozes da ElevenLabs (Alex, Chris, Leonardo e Robin). `voz/index.json` e `voz/<idioma>/index.json` ligam cada frase ao seu arquivo ou ao trecho dentro de um pacote.
- `pose/`: MediaPipe Pose 0.5.1675469404, do Google, sob a licença Apache 2.0. Faz o reconhecimento do corpo dentro do próprio navegador; nenhuma imagem sai do computador.
