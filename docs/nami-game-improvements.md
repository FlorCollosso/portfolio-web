# NAMI.EXE: mejoras y decisiones

El juego sigue siendo el mismo: Nami, jefa de control de calidad, ordena la biblioteca de noche antes de que el caos llegue al máximo. Este documento registra qué se cambió, por qué y cómo comprobar si funcionó.

Cada cambio está marcado como **mecánico** (altera la partida) o **de presentación** (altera cómo se lee la partida).

## 1. Auditoría

**Funcionaba y quedó igual:** las seis incidencias y sus tres formas de resolverse (tocar, mantener, pasar por encima), el orden en que aparecen, el puntaje base, la ventana y el tope del combo, el ronroneo, la velocidad y las colisiones de Nami, la lluvia de lana, la música, la confirmación al reiniciar, los controles de teclado y los táctiles.

**Problemas encontrados:**

| # | Problema | Dónde se veía |
|---|---|---|
| 1 | El primer minuto casi no exigía nada | Simulación: con un jugador medio, el caos promediaba 1 de 100 hasta el segundo 60 |
| 2 | «Hora pico» cambiaba el cartel, pero no el juego | `rules.ts`: la etapa no modificaba ningún valor |
| 3 | El cartel de etapa tapaba el centro del piso | Durante casi 2 segundos no se veían ni a Nami ni las incidencias |
| 4 | El caos se distinguía solo por el color | Barra verde, naranja o roja, con el mismo dibujo |
| 5 | Las patitas patinaban | La caminata avanzaba con el tiempo, no con la distancia. Al festejar en movimiento, Nami se deslizaba |
| 6 | Lanas y libros rosas se perdían sobre la alfombra rosa | Colores casi iguales y sin contorno |
| 7 | Apretar A o B sin efecto no daba respuesta visible | Solo sonaba un tono |
| 8 | El inicio no decía a quién se controla ni cómo termina la ronda | Texto de objetivo |
| 9 | En monitores comunes, los píxeles tenían anchos distintos | El juego se ampliaba 1,89 veces |

## 2. Dificultad (mecánico)

### Cómo se midió

Se simularon 200 partidas por perfil con el motor real, antes y después. Los perfiles varían el tiempo de reacción, las distracciones y el criterio para elegir qué atender. **Son bots, no personas:** sirven para comparar versiones, no para predecir cuánto dura la partida de alguien.

| Perfil | Duración mediana antes | Después | Caos a los 60 s antes | Después | Caos a los 90 s antes | Después |
|---|---|---|---|---|---|---|
| Novato | 94 s | 79 s | 16 | 31 | 58 | 75 |
| Medio | 149 s | 128 s | 1 | 2 | 8 | 23 |
| Experto | 166 s | 161 s | 1 | 1 | 3 | 7 |

### Parámetros

| Parámetro | Original | Nuevo | Hipótesis |
|---|---|---|---|
| Intervalo entre apariciones | `2,7 − 0,013·s`, mínimo 0,8 s | `2,4 − 0,0108·s`, mínimo 0,85 s | Más ritmo al principio sin apretar más el final |
| Multiplicador del caos al inicio | 0,55 → 1 en 40 s | 0,4 → 1 en 70 s | Con más incidencias, los errores del aprendizaje tienen que costar menos |
| Caos que quita un libro | 5 | 3,5 | Resolver borraba casi todo el caos y no había tensión acumulada |
| Caos que quita una lana | 3 | 2 | Igual |
| Caos que quita un glitch | 8 | 6 | Igual. Sigue siendo lo que más alivia |
| Caos que quita una planta | 6 | 4 | Igual |
| Hora pico (100 a 114 s) | sin efecto | intervalo × 0,72 | El cartel ahora anuncia algo que pasa |
| Respiro (114 a 123 s) | no existía | intervalo × 1,35 | Un pico se siente más si después hay alivio |

- **Principio:** curva de tensión, con calma, subida, pico, respiro y cierre.
- **Impacto esperado:** que haya que decidir qué atender primero antes del final de la ronda.
- **Límite conocido:** para un jugador medio o experto, el primer minuto sigue siendo tranquilo. Se probó una versión más exigente y la partida del novato bajaba a 60 s, así que se descartó.
- **Récords:** los puntajes guardados con la versión anterior siguen valiendo y pueden ser algo más difíciles de superar.
- **Cómo validarlo:** pedir a 5 personas que jueguen tres rondas. La primera debería durar más de un minuto, y la tercera, más que la primera. Preguntar qué dejaron sin atender y por qué: si saben responder, están priorizando.

Los valores son los mismos en desktop y mobile.

## 3. Lectura del juego (presentación)

### Medidor de caos con tres estados
- **Problema:** dependía del color y no avisaba el cambio de nivel.
- **Cambio:** liso cuando hay calma, rayado desde 50 y rayado en movimiento con «!» desde 75. Dos marcas señalan esos límites. Al resolver algo, el tramo que baja queda claro un instante. En peligro aparece un borde a rayas alrededor del cuarto.
- **Principio:** codificación redundante (forma, color, movimiento) y visibilidad del estado.
- **Validación:** mirar una captura en escala de grises y reconocer los tres estados.

### Cartel de etapa sobre el zócalo
- **Problema:** ocultaba el área de juego justo cuando aparecía algo nuevo.
- **Cambio:** ocupa la franja entre la pared y el piso, sin cubrir ninguna incidencia.
- **Principio:** la información no debe competir con la acción.
- **Validación:** mover a Nami durante un cartel sin perderla de vista.

### Puntaje y combo
- **Problema:** el puntaje saltaba al número final y el combo era un texto más.
- **Cambio:** el puntaje cuenta hasta el valor real y se enciende. El multiplicador va en una chapita que salta al subir. La barra de tiempo del combo titila al terminarse.
- **Principio:** feedback inmediato y proporcional a la acción.
- **Validación:** preguntar después de una ronda qué hace subir el multiplicador.

### Contornos y contraste
- **Problema:** objetos interactivos y decorado se confundían.
- **Cambio:** todo lo que se atiende en el piso lleva el mismo contorno oscuro que Nami; la decoración de la pared, no. El centro de la alfombra es más oscuro. Lo recién aparecido destella dos veces. Las plantas con sed muestran una gota.
- **Principio:** separación entre figura y fondo; un mismo rasgo visual para una misma función.
- **Validación:** en una captura, señalar en 5 segundos todo lo que se puede atender.

## 4. Nami (presentación)

| Problema | Cambio | Motivo |
|---|---|---|
| Las patitas patinaban | El paso cambia cada 5 píxeles recorridos | La animación coincide con la velocidad, también al ronronear |
| Festejaba deslizándose | Si se mueve, camina; festeja cuando se detiene | El movimiento tiene prioridad sobre el gesto |
| Quieta parecía congelada | Respira: el cuerpo baja un píxel y vuelve | Señal de vida que no distrae |
| No reaccionaba al empeorar la situación | «!» al subir el nivel de caos o al volverse crítica una incidencia | Avisa donde ya está mirando el jugador |
| Acción A sin nada cerca | «?» sobre la cabeza | Distingue «no hay nada» de «no funcionó el botón» |
| B sin corazón guardado | Titila el casillero del corazón | Muestra qué falta |

Se ajustaron los sprites existentes. Lamerse la patita después de unos segundos quieta sigue igual.

**Validación:** caminar en las cuatro direcciones junto a una junta del piso y comprobar que la pata apoyada no se desliza.

## 5. Pixel art y tipografía (presentación)

- **Escala entera cuando entra:** con al menos 880 px de alto disponible y mouse, la pantalla mide 512 px y cada píxel ocupa 2 × 2. En ventanas más bajas y en celulares se mantiene el tamaño anterior: forzar la escala entera achicaría el juego.
- **Tramado solo en superficies:** luz de la lámpara, sombra de la pared y borde de la alfombra. Reemplaza un degradado de transparencias. No se usa en textos ni en el medidor.
- **Fuente de píxeles:** se mantuvo. El cero ya no lleva barra, que en chico parecía un 8. Se sumaron tildes, «¡», «¿» y «?», así que los carteles dejan de tener faltas. También se usa en los títulos de pausa, final y confirmaciones. Las explicaciones siguen en monoespaciada porque se leen mejor en chico.
- **Paleta:** no cambió, salvo los tonos de la alfombra.

## 6. Inicio, pausa y menús (presentación)

- **Problema:** había que leer para saber qué era cada cosa.
- **Cambio:** la guía muestra los mismos sprites del juego junto a cada acción. El inicio dice quién sos, qué hacer y cómo termina. La pausa explica el combo.
- **Principio:** reconocer en lugar de recordar.
- **Validación:** dar 10 segundos de lectura y preguntar cómo se termina la ronda.

La jerarquía de botones, la confirmación y «Volver al portfolio» se conservaron.

## 7. Sonido (presentación)

- Cada acierto del combo suena un semitono más agudo, hasta siete. El progreso se escucha sin agregar efectos nuevos.
- El tic de peligro suena cada 2 segundos, no cada uno: se repetía demasiado.
- Un aviso de dos notas acompaña al «!», con una espera mínima de 1,5 segundos.
- El audio sigue empezando recién con la primera interacción.

**Validación:** jugar una ronda completa con auriculares y otra sin sonido. Ninguna información debería depender solo del audio.

## 8. Movimiento y rendimiento

- **Sacudida:** antes era aleatoria, de hasta 2 píxeles, en cada glitch y al perder. Ahora es de 1 píxel, horizontal y solo al perder. Con `prefers-reduced-motion` no hay sacudida, saltos ni rayas en movimiento.
- **Textos, rayado y bordes** se pintan una vez y se reutilizan. El dibujo cuesta lo mismo que antes (2,5 ms por cuadro con el procesador frenado 6 veces), aun con los efectos nuevos.
- React sigue sin renderizar por cuadro y no se agregaron dependencias.

## 9. Lo que se decidió no hacer

- **Scanlines o efecto CRT:** a esta resolución, cada línea oscura taparía parte de letras de 7 píxeles de alto. Quitaba lectura sin aportar información.
- **Niveles, enemigos o mejoras:** cambiarían el tipo de juego.
- **Otra dificultad en mobile:** haría incomparables los récords.

## 10. Pendiente de validar

- Probar en celulares reales de gama media y en Safari de iOS: las pruebas se hicieron en un navegador de escritorio que simula pantalla táctil.
- Probar la dificultad con personas.
- Escuchar el balance entre música y efectos: las pruebas automáticas corren sin sonido.
