# Libro de Matemáticas para Ingeniería de Sistemas

## Abrir y compilar en Overleaf

- Documento principal: `libro.tex`.
- Compilador recomendado: **pdfLaTeX**. El proyecto también se valida con
  Tectonic (motor XeTeX).
- Conserva la estructura de carpetas al subir el proyecto.
- No se necesitan imágenes de tortugas: las de **RETO TortuMath** se dibujan
  con TikZ. La tortuga no aparece en portada, encabezados, pies ni cajas
  pedagógicas generales.
- Las ilustraciones pendientes de Tilcayo se muestran como recuadros
  identificados, con una advertencia de compilación por pose faltante.
  No se sustituyen silenciosamente por una tortuga.

## Imágenes que debes subir

Crea la carpeta `imagenes` junto a `libro.tex` y sube estos PNG.
Respeta mayúsculas y minúsculas: Overleaf distingue ambas.

| Archivo | Pose | Uso y tamaño máximo |
| --- | --- | --- |
| `imagenes/Tilcayo_pensando.png` | Pensando | Preguntas: 1,6 cm; problemas resueltos: 1,8 cm |
| `imagenes/Tilcayo_celebrando.png` | Celebrando | Resúmenes: 0,85 cm; cierre visual: 1,2 cm |
| `imagenes/Tilcayo_senalando.png` | Señalando | Conceptos: 1,6 cm; trucos: 0,85 cm; tutorial: 1,3 cm |
| `imagenes/Tilcayo_saludando.png` | Saludando | Aperturas de capítulos: 2,8 cm |
| `imagenes/Tilcayo_triste.png` | Triste | Advertencias: 0,85 cm |
| `imagenes/Tilcayo_normal.png` | Sentadito mirando a cámara | Pies: 0,55 cm |
| `imagenes/Tilcayo_portada.png` | Pose exclusiva de portada | Portada: 4,6 cm |
| `imagenes/Tilcayo_reto.png` | Sobre el letrero RETO | Laboratorios: 1,6 cm; ejercicios de cierre: 1,8 cm |

`senalando` se escribe **sin ñ** en el nombre del archivo. Usa fondo transparente,
recorta márgenes vacíos y conserva buena resolución. La imagen se ajusta dentro
de un cuadrado del tamaño indicado **sin deformar sus proporciones**. Esos
límites evitan que imágenes grandes invadan texto o alteren mucho la paginación.
Los recuadros provisionales no son las ilustraciones definitivas. Para la portada,
el proyecto prefiere `Tilcayo_portada.png` y acepta `Tilcayo_portada.jpg` como alternativa.

El Tilcayo con letrero RETO identifica actividades impresas. La tortuga identifica
exclusivamente el recuadro **RETO TortuMath**, que lleva al sistema web.

## Insertar los videos de YouTube

Edita `tutoriales.tex`. Para cada capítulo:

1. Descomenta su línea quitando el `%` inicial.
2. Sustituye `VIDEO_CAP_1`, por ejemplo, por el identificador real del video.
3. Recompila. El enlace clicable y su QR usan la misma dirección.

Ejemplo de forma —no es una dirección de tutorial publicado—:

```tex
\expandafter\def\csname tmvideourl1\endcsname{https://www.youtube.com/watch?v=IDENTIFICADOR_REAL}
```

Hay una caja aproximadamente a mitad de cada capítulo. Hasta configurar su
dirección, indica **tutorial pendiente** y su QR abre la portada de YouTube,
claramente identificado como provisional. Antes de distribuir el libro,
configura las cinco direcciones y comprueba los QR en un teléfono.

El laboratorio web TortuMath del capítulo 5 también está marcado como pendiente.
No se ha inventado un laboratorio ni se ha confirmado la publicación de los
otros enlaces externos.

Los 15 notebooks interactivos de Google Colab (tres por capítulo) se enlazan
con QR en el Apéndice H. Sus direcciones se detallan en `README2_colab.md`.

## Contenido incorporado

- 26 talleres: uno por tema principal numerado de los cinco capítulos
  (5 + 7 + 4 + 5 + 5). La sección de actividades de cierre del capítulo 2 no
  se trata como un tema teórico adicional.
- Cada taller contiene **¿Sabías que…?**, un problema matemático aplicado a
  sistemas con resolución y comprobación, y una página de profundización con
  tres consignas de laboratorio y bitácora.
- 50 ejercicios nuevos: diez al final de cada capítulo, sin respuestas allí.
- Un solucionario al final del libro con los pasos de los 50 ejercicios,
  referencias a los enunciados y comprobaciones.
- Las actividades abiertas de laboratorio se justifican por el procedimiento;
  no tienen una única respuesta de diseño y no forman parte de los 50 ejercicios
  cerrados del solucionario.
- Se mantienen los ejercicios y respuestas originales, retos web, tablas,
  paleta de colores, mapas, apéndices y contenidos anteriores, salvo correcciones
  indicadas abajo.
- La portada ya no incluye las dos menciones de TortuMath.

El PDF ampliado es `Libro_Matematicas_Tilcayo.pdf`: **239 páginas**, frente a las
135 del PDF original, que no se sobrescribe. Los talleres se organizan como
páginas de lectura y práctica, con espacio de bitácora. La paginación definitiva
debe revisarse después de cargar las imágenes y enlaces.

### Validación realizada

- Compilación completa con Tectonic y referencias resueltas.
- Sin desbordamientos `Overfull` ni caracteres faltantes en el registro final.
- Verificación de 26 talleres, 50 enunciados y sus 50 soluciones correspondientes.
- 47 comprobaciones numéricas independientes de cálculos incorporados.
- Lectura de los cinco QR de tutoriales desde el PDF: todos llevan a la dirección
  provisional anunciada. También se decodificó un QR TortuMath y se comprobó
  que conserva el fragmento `#/retos/capitulo-1`.
- Revisión visual por muestreo de portada, apertura, taller y solucionario.

Quedan advertencias de imágenes pendientes y algunos avisos tipográficos
`Underfull`/sustitución de variantes de fuente. No impiden compilar. La revisión
visual final con los personajes reales y la prueba en teléfono de los videos
publicados deben hacerse antes de imprimir.

## Correcciones realizadas

1. **Relaciones:** se corrigió la contradicción sobre `<`: no es simétrica,
   pero sí antisimétrica. Se distingue cierre transitivo `R+` de cierre
   reflexivo-transitivo `R*`, incluyendo la matriz del ejemplo.
2. **Hash y complejidad:** un hash de salida finita no es «casi inyectivo»
   sobre entradas arbitrarias; las colisiones son inevitables. Se aclara
   resistencia computacional, no imposibilidad matemática. QuickSort se
   identifica como `O(n log n)` en promedio, no en todo caso.
3. **Recurrencias:** se sustituyó el costo exacto incorrecto `n²/2` por
   `n(n+1)/2`, con caso base explícito. Se distingue análisis asintótico
   de medición real.
4. **Residuos:** la afirmación sobre `%` no negativo en Python ahora exige
   divisor positivo.
5. **Ecuaciones:** la definición de grado se restringe a polinomios no nulos.
   Bisección exige continuidad; Newton exige derivada no nula y no garantiza
   convergencia arbitraria.
6. **Sistemas:** ya no se presenta toda solución como un único cruce.
   En el miniproyecto de acceso se explicita la restricción a administradores
   que ya suponía su respuesta.
7. **Matrices y determinantes:** una matriz diagonal puede tener ceros en
   su diagonal. Un determinante negativo invierte orientación, pero no implica
   una reflexión pura. Los valores de `20!` y `20³` se presentan como comparación
   de crecimiento, no instrucciones exactas; se elimina «el software siempre
   escalona».
8. **Optimización:** se incluyen fronteras y puntos no diferenciables.
   Un punto con derivada cero no necesariamente es un extremo; descenso del
   gradiente no garantiza llegar a un mínimo para cualquier tasa o función.
   Se corrigió también esa afirmación en las respuestas originales.
9. **Integrales:** se explicitan las hipótesis del teorema fundamental y
   su relación con la constante de integración.
10. **Estadística:** se distingue la aproximación normal del intervalo t,
    y se aclara qué significa el 95 %. El ejercicio original 5.5.5 ahora
    especifica normalidad y `t = 2,064`; su respuesta se actualiza de
    `[46,08; 53,92]` a **`[45,872; 54,128]`**.
11. **Pruebas A/B:** el ejemplo compara proporciones, no medias; no obtener
    significación no demuestra igualdad ni garantiza significación con una
    muestra mayor.
12. **Tarifas:** en la respuesta original 3.1.7 se distingue `h > 100`
    horas de «desde 101» cuando solo se admiten horas enteras.
13. **Edición:** se repararon acentos mal escritos en la bibliografía del
    capítulo 2, se actualizó la guía de estudio a la extensión ampliada y
    se marca la publicación pendiente del reto web 5 en todas sus cajas.

Estas son las correcciones detectadas durante la revisión; no equivalen a
certificar todos los modelos, enlaces o programas del libro para uso productivo.
