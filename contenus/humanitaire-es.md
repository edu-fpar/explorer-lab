---
format: explorer-lab
titre: Excel para la acción humanitaria
langue: es
auteur: François Parlant
question: ¿Dónde están los otros 190?
---

Cada lugar esconde una **motivación**, un **riesgo** y unos **datos**. Todo lo que encuentres se guarda en el cuaderno 📋.

## @dimensions
- motivation · 💬 · Motivación
- risque · ⚠️ · Riesgo
- donnees · 📊 · Datos

## @enigme
depart: 600
arrivee: 410
unite: kits
libelle_depart: kits anunciados al principio
libelle_arrivee: entregados a alumnos inscritos
court_depart: Kits anunciados
court_arrivee: Kits entregados
titre_cascade: De 600 kits anunciados a 410 entregados

## @lieux
siege: Sede de la asociación
campus: Campus
commerces: Comercios y farmacia
mairie: Ayuntamiento
plateforme: Plataforma de donaciones
tri: Centro de clasificación
transport: Transportista
port: Puerto de salida
douane: Aduana
ecole: Escuela asociada
familles: Familias
fournisseur: Mercado local

## siege-noble
lieu: siege
dimension: motivation
nuance: declarada
visible: loin
position: 0, 6.2, 1

«Que la ayuda llegue… y poder demostrar a los donantes que ha llegado.»

### El libro de la sede: una tabla por etapa, una clave para unirlas

La sede no ve nada directamente: todo le llega a través de archivos. Cada lugar del mapa lleva uno.

#### Las tablas del libro
| Tabla | Quién la lleva | Clave común |
|---|---|---|
| Registro de donaciones | Campus, comercios | n.º de línea |
| Stock y descartes | Centro de clasificación | artículo |
| Lista de bultos | Centro de clasificación | n.º de caja |
| Albarán de envío | Transportista | n.º de caja |
| Acuse de recibo | Escuela asociada | n.º de caja |
| Lista de reparto | Escuela asociada | n.º de kit |
| Exportación de donaciones en línea | Plataforma | n.º de transacción |
| Extracto bancario | Banco | n.º de transacción |

Sin un identificador común, no hay seguimiento: sabes que faltan kits, pero nunca cuáles.

## siege-versions
lieu: siege
dimension: risque
nuance: tres versiones
visible: pres
objet: ecran
position: 6, 3.4, 4.5

En el ordenador de la oficina: tres archivos «FINAL», tres totales distintos.

### ¿Cuál es la cifra buena?

#### En la carpeta compartida
| Archivo | Modificado por | Fecha | Total de kits |
|---|---|---|---|
| Seguimiento_kits_FINAL.xlsx | Lea | 02/11 | 600 |
| Seguimiento_kits_FINAL2.xlsx | Tom | 08/11 | 560 |
| Seguimiento_kits_v3_oficina.xlsx | Inés | 20/11 | 480 |
surligne: 1

Las tres cifras son «verdaderas», pero de etapas distintas: **anunciado**, **recogido**, **enviado**. El peligro es publicar la primera cuando hablas de la última.

```formule La regla
Una sola tabla, una línea por caja (o por kit),
una columna «Etapa»: Recogido · Montado · Enviado · Recibido · Repartido.
Después, una tabla dinámica: filas = Etapa, valores = Número de kits.
```

## siege-tableau
lieu: siege
dimension: donnees
nuance: el cuadro de mando
visible: moyen
position: -3, 5.8, -1.5

«¿Qué enseñamos a los donantes y a la junta?» El cuadro de mando se llena a medida que descubres cosas.

### El cuadro de mando de la sede

[[enigme]]

- **410** kits entregados a alumnos inscritos
- **11,40 €** de coste por kit entregado
- **68 %** de los kits anunciados

#### ¿Qué gráfico para cada indicador?
| Indicador | Gráfico recomendado |
|---|---|
| Del anunciado al entregado | cascada (como la de arriba) |
| Artículos por punto de recogida | barras ordenadas |
| Parte de descartes por punto | barras apiladas al 100 % |
| Evolución respecto a N-1 | barras de evolución en % |
| Coste de un kit según el escenario | barras apiladas por partida |
| Una sola cifra clave | tarjeta con la cifra, sin gráfico |

Nada de gráficos circulares con más de 5 partes, nada de doble eje: un indicador, una pregunta, un gráfico.

## campus-noble
lieu: campus
dimension: motivation
nuance: declarada
visible: loin
position: 3, 9.5, 4

«Un jabón, un cuaderno: es fácil, y lo traen compañeros de clase.»

### Lo que la sede seguirá aquí: el registro de donaciones

Cada donación se anota en el momento en que se deja. Es la primera tabla del libro: todos los cruces saldrán de ella.

#### Registro de donaciones (extracto)
| Fecha | Punto de recogida | Artículo | Categoría | Cant. | Estado |
|---|---|---|---|---|---|
| 03/10 | Vestíbulo A | Jabón | Higiene | 4 | Nuevo |
| 03/10 | Cafetería | Cuaderno 96 p. | Escolar | 2 | Empezado |
| 04/10 | Delegación | Pasta de dientes | Higiene | 3 | Nuevo |
| 04/10 | Biblioteca | Bolígrafos (lote) | Escolar | 5 | Nuevo |
| 05/10 | Farmacia | Cepillo de dientes | Higiene | 12 | Nuevo |

- **3000** artículos registrados
- **600** kits anunciados (5 artículos por kit)

## campus-sombre
lieu: campus
dimension: motivation
nuance: oculta
visible: pres
objet: affiche
position: -9, 4.6, 6

En el cartel, en letra pequeña: «20 horas convalidadas para el certificado de voluntariado». La gente se apunta… y no siempre viene.

### Horas apuntadas, horas hechas

```graphique barresH
{ "titre": "Horas de voluntariado realmente hechas, por semana", "lw": 110, "items": [ { "label": "Semana 1", "valeur": 62, "texte": "62 h de 80 apuntadas" }, { "label": "Semana 2", "valeur": 58, "texte": "58 h de 80" }, { "label": "Semana 3", "valeur": 70, "texte": "70 h de 84" }, { "label": "Sem. 4 (exámenes)", "valeur": 21, "texte": "21 h de 76", "accent": true }, { "label": "Sem. 5 (exámenes)", "valeur": 18, "texte": "18 h de 72", "accent": true }, { "label": "Semana 6", "valeur": 55, "texte": "55 h de 70" } ], "note": "En naranja: las semanas de exámenes." }
```

```formule En Excel
Turnos de voluntarios: una línea por turno
(Semana, Voluntario, Horas, Presente sí/no)
Tabla dinámica: filas = Semana · valores = Suma de Horas · filtro Presente = sí
```

No tiene nada de malo querer convalidar horas. Pero el cuadrante solo vale si anota la asistencia, no solo la inscripción.

## campus-doublons
lieu: campus
dimension: donnees
nuance: el registro
visible: pres
objet: registre
enigme: 40
ecart: Contados dos veces
position: 2, 2.6, 8

En el registro de donaciones, 200 líneas aparecen dos veces: el anuncio de 600 kits cuenta 40 de más.

### ¿Cuánto se ha recogido de verdad, y dónde?

#### Registro de donaciones: dos voluntarios anotaron la misma caja
| Fecha | Punto | Artículo | Cant. | Anotado por |
|---|---|---|---|---|
| 17/10 | Delegación | Jabón | 30 | Tom |
| 17/10 | Delegación | Jabón | 30 | Lea |
| 17/10 | Delegación | Cuaderno 96 p. | 20 | Tom |
| 18/10 | Vestíbulo A | Pasta de dientes | 25 | Inés |
surligne: 1, 2

```graphique barresH
{ "titre": "Artículos realmente recogidos, por punto (sin duplicados)", "items": [ { "label": "Farmacia", "valeur": 900 }, { "label": "Vestíbulo A", "valeur": 650 }, { "label": "Cafetería", "valeur": 500 }, { "label": "Delegación", "valeur": 450 }, { "label": "Biblioteca", "valeur": 300 } ], "note": "Total: 2800 artículos, es decir, 560 kits. Los duplicados venían de la Delegación (150) y del Vestíbulo A (50)." }
```

```formule Detectar los duplicados y después contar
Columna Clave:     =[@Fecha]&[@Punto]&[@Artículo]&[@[Cant.]]
Columna Duplicado: =CONTAR.SI([Clave]; [@Clave])>1
Tabla dinámica: filas = Punto · valores = Suma de Cant.
```

Cuidado: dos líneas idénticas no siempre son un duplicado. Compruébalo con quien las anotó antes de borrar nada.

## commerces-noble
lieu: commerces
dimension: motivation
nuance: declarada
visible: loin
position: -4, 5.6, 0

«Ayudamos al barrio y apoyamos a los jóvenes del campus.»

### Los convenios de colaboración

#### Lo que da cada uno, y lo que se le prometió
| Comercio | Donación | Contrapartida prometida | ¿Cumplida? |
|---|---|---|---|
| Farmacia | 900 artículos de higiene | Agradecimiento en Instagram | sí |
| Supermercado | Jabones a precio de coste | Cartel «punto de recogida» | sí |
| Papelería | Descuento en los cuadernos | Logo en el cartel | no |
| Panadería | Merienda de los voluntarios | Logo en el cartel | no |
surligne: 3, 4

El argumento es la visibilidad local. Si olvidas una contrapartida, el socio no vuelve el año que viene.

## commerces-sombre
lieu: commerces
dimension: motivation
nuance: oculta
visible: pres
objet: cartons
position: -2, 3.2, -7.5

Detrás de la farmacia: donar también sirve para dar salida a productos a punto de caducar.

### Lo que muestran las cifras de la clasificación

De los **900 artículos** donados por la farmacia, **50** se rechazaron en la clasificación, **45** de ellos porque estaban caducados.

```graphique barresH
{ "titre": "Rechazos de la farmacia, por motivo (en artículos)", "items": [ { "label": "Caducado", "valeur": 45 }, { "label": "Inadecuado", "valeur": 5 }, { "label": "Empezado", "valeur": 0 } ] }
```

No es necesariamente deshonesto: la donación sigue siendo útil. Pero clasificar tiene un coste. Puedes fijar una regla sencilla, por ejemplo «ningún producto a menos de 6 meses de su fecha de caducidad».

## commerces-part
lieu: commerces
dimension: donnees
nuance: una pregunta
visible: moyen
position: 4, 5.6, 1

«¿Quién ha dado más? ¿A quién hay que dar las gracias primero?»

### Responder con el % del total general

```graphique barresH
{ "titre": "Valor estimado de las donaciones, por comercio", "items": [ { "label": "Farmacia", "valeur": 1260, "texte": "1260 € · 46,7 %" }, { "label": "Supermercado", "valeur": 780, "texte": "780 € · 28,9 %" }, { "label": "Papelería", "valeur": 540, "texte": "540 € · 20,0 %" }, { "label": "Panadería", "valeur": 120, "texte": "120 € · 4,4 %" } ], "note": "Total: 2700 €. Barras ordenadas de mayor a menor." }
```

```formule En Excel
Tabla dinámica: filas = Comercio · valores = Suma de Valor estimado
Añadir Valor estimado una 2.ª vez
   → Mostrar valores como → «% del total general»
Ordenar por valor de mayor a menor
```

El valor lo estima el propio comerciante. Si sirve para un certificado fiscal, hay que justificarlo: compruébalo antes de escribirlo.

## mairie-noble
lieu: mairie
dimension: motivation
nuance: declarada
visible: loin
position: 3.5, 7, -2

«Una acción visible para la juventud del municipio. Os presto la sala, pero quiero el logo del ayuntamiento en el cartel.»

### Lo que el ayuntamiento espera a cambio

#### Seguimiento de la subvención
| Elemento | Valor |
|---|---|
| Importe solicitado | 1500 € |
| Importe concedido | 1200 € |
| Condiciones | logo en el cartel, foto de la entrega |
| Memoria justificativa | antes del 31/01 |
| Si no hay memoria | hay que devolver la subvención |

Una cantidad pequeña, pero un proyecto «presentable» para la política de juventud del municipio: los dos salen ganando.

## mairie-question
lieu: mairie
dimension: donnees
nuance: una pregunta
visible: moyen
position: 0, 7.5, 3

«Para renovar la subvención: ¿lo habéis hecho mejor que el año pasado?»

### Responder con una evolución en %

#### Los dos años, uno al lado del otro
| Indicador | Año N-1 | Año N | Evolución |
|---|---|---|---|
| Kits entregados a los alumnos | `380` | `410` | +7,9 % |
| Voluntarios activos | `22` | `31` | +40,9 % |
| Subvención del ayuntamiento | 1500 € | 1200 € | −20,0 % |
| Coste por kit entregado | 9,80 € | 11,40 € | +16,3 % |

```graphique evolution
{ "titre": "Evolución entre N-1 y N", "items": [ { "label": "Kits entregados", "pct": 7.9 }, { "label": "Voluntarios", "pct": 40.9 }, { "label": "Subvención", "pct": -20 }, { "label": "Coste por kit", "pct": 16.3 } ], "note": "El color indica el sentido de la variación, no si es bueno o malo: un coste que sube es una subida." }
```

```formule En Excel
Tabla dinámica → Mostrar valores como → «% de la diferencia de»
   campo base: Año · elemento base: (anterior)
O con fórmula: =(N − N-1) / N-1
```

Más kits y más voluntarios, pero cada kit cuesta más y la ayuda baja: la respuesta honesta no es ni «sí» ni «no».

## mairie-tresorerie
lieu: mairie
dimension: risque
nuance: el calendario
visible: pres
objet: calendrier
position: -8, 4.6, 4

En el tablón de anuncios: la subvención se pagará el 10/12. El transporte, en cambio, se paga el 12/11.

### Un agujero de tesorería, y un plazo que no hay que perder

#### Entradas y salidas de dinero, por orden de fecha
| Fecha | Operación | Importe | Saldo |
|---|---|---|---|
| 01/11 | Saldo inicial |  | 2300 € |
| 05/11 | Compras complementarias | −926 € | 1374 € |
| 12/11 | Transportista | −1248 € | 126 € |
| 24/11 | Puerto (manipulación y almacenaje) | −670 € | −544 € |
| 10/12 | Subvención del ayuntamiento | +1200 € | 656 € |
surligne: 3, 4

Durante 16 días, la cuenta está en números rojos: alguien de la junta adelanta el dinero. Y si la memoria no se entrega antes del 31/01, hay que devolver la subvención.

```formule Una alerta de fecha en Excel
Días restantes: =[@Vencimiento] - HOY()
Alerta:         =SI([@[Días restantes]]<15; "¡Pendiente!"; "")
+ formato condicional en la columna Alerta
```

## plateforme-noble
lieu: plateforme
dimension: motivation
nuance: declarada
visible: loin
position: 0, 8.5, 0

«Donar en dos clics, incluso desde lejos: las familias, los antiguos alumnos.»

### El dinero en línea

- **86** donaciones en línea
- **2150 €** donados
- **25 €** de donación mediana

Sencillo, rápido, fácil de compartir en redes: así llegan donantes que nunca pasarán por el campus. La plataforma se queda una parte de cada donación para cubrir sus gastos.

## plateforme-pourboire
lieu: plateforme
dimension: risque
nuance: la «propina»
visible: pres
objet: telephone
position: 4, 3.6, 3

En cada donación, la pantalla propone añadir un 12 % de «propina»… para la plataforma, no para el proyecto.

### Lo que paga el donante, lo que recibe la asociación

#### Una donación de 25 €
|  | Importe |
|---|---|
| Pagado por el donante (donación + propina) | 28,00 € |
| Propina, se la queda la plataforma | 3,00 € |
| Gastos de transacción (8 %) | 2,00 € |
| Recibido por la asociación | 23,00 € |

- **258 €** de propinas pagadas por los donantes
- **172 €** de gastos
- **1978 €** netos para la asociación

Muchos donantes creen que la propina va al proyecto. Decirlo claramente en la página de la campaña forma parte del respeto a los donantes.

## plateforme-rapprochement
lieu: plateforme
dimension: donnees
nuance: dos archivos
visible: moyen
position: -3, 5.2, 1.5

«¿El dinero anunciado ha llegado de verdad a la cuenta?» 1978 € anunciados, 1838 € en el extracto.

### Cruzar la exportación de la plataforma con el extracto bancario

#### Exportación de la plataforma (extracto)
| N.º transacción | Fecha | Neto | ¿En el extracto? |
|---|---|---|---|
| TR-4471 | 14/11 | 23,00 € | 18/11 |
| TR-4472 | 14/11 | 46,00 € | 18/11 |
| TR-4498 | 29/11 | 92,00 € | no encontrado |
| TR-4499 | 30/11 | 48,00 € | no encontrado |
surligne: 3, 4

```formule La columna «¿En el extracto?»
=BUSCARX([@[N.º transacción]]; Extracto[Referencia]; Extracto[Fecha]; "no encontrado")
```

Los 140 € «no encontrados» no se han perdido: la plataforma transfiere las donaciones en bloque, una vez al mes. El cruce te dice **cuáles** esperar, y a partir de cuándo preocuparte.

## tri-noble
lieu: tri
dimension: motivation
nuance: declarada
visible: loin
position: 0, 7.6, 0

«Convertir un montón de donaciones en kits útiles y dignos. Y ver cómo avanza el proyecto.»

### La lista de materiales: qué es un kit

#### Un kit = 5 artículos
| Artículo | Cant. por kit | Categoría |
|---|---|---|
| Jabón | 1 | Higiene |
| Cepillo de dientes | 1 | Higiene |
| Pasta de dientes | 1 | Higiene |
| Cuaderno 96 p. | 1 | Escolar |
| Bolígrafos (lote) | 1 | Escolar |

Esta tabla es la que permite pasar de los **artículos** (lo que se recoge) a los **kits** (lo que se promete).

## tri-rebuts
lieu: tri
dimension: donnees
nuance: un registro
visible: pres
objet: registre
enigme: 55
ecart: Donaciones inútiles
position: 0, 2.6, 5

El registro de la clasificación: 275 artículos rechazados, el equivalente a 55 kits.

### ¿De dónde vienen las donaciones inutilizables?

```graphique barres100
{ "titre": "Parte de artículos rechazados, por motivo (en % de los artículos de cada punto)", "categories": [ "Vestíbulo A", "Cafetería", "Delegación", "Biblioteca", "Farmacia" ], "segments": [ { "nom": "Aceptado", "couleur": "neutre", "valeurs": [ 625, 395, 368, 287, 850 ] }, { "nom": "Caducado", "couleur": "s1", "valeurs": [ 8, 40, 22, 5, 45 ] }, { "nom": "Empezado", "couleur": "s2", "valeurs": [ 10, 45, 40, 5, 0 ] }, { "nom": "Inadecuado", "couleur": "s3", "valeurs": [ 7, 20, 20, 3, 5 ] } ], "sansPremier": true, "note": "Los artículos aceptados (el resto, hasta el 100 %) no se dibujan." }
```

```formule En Excel
Tabla dinámica: filas = Motivo · columnas = Punto de recogida
     valores = Número de artículos
Mostrar valores como → «% del total de columnas»
```

En la cafetería y en la delegación, casi uno de cada cinco artículos acaba descartado: son las cajas sin vigilancia. La clasificación revela lo que la recogida no mostraba.

## tri-incomplets
lieu: tri
dimension: risque
nuance: el artículo que falta
visible: pres
objet: bac
enigme: 25
ecart: Kits incompletos
position: -7, 2.4, 3

La caja de los cepillos de dientes está vacía: no se pueden montar 25 kits.

### El artículo limitante

```graphique barresH
{ "titre": "Kits posibles con el stock de cada artículo", "items": [ { "label": "Jabón", "valeur": 525 }, { "label": "Pasta de dientes", "valeur": 515 }, { "label": "Cuaderno 96 p.", "valeur": 505 }, { "label": "Bolígrafos (lote)", "valeur": 500 }, { "label": "Cepillo de dientes", "valeur": 480, "accent": true } ], "note": "2525 artículos aceptados, suficientes para 505 kits de media. Pero un kit sin cepillo de dientes no es un kit: se montan 480." }
```

```formule En Excel
Kits posibles:      =ENTERO([@Stock] / [@[Cant. por kit]])
Kits montables:     =MIN(Stock[Kits posibles])
Artículo limitante: =BUSCARX(MIN(Stock[Kits posibles]); Stock[Kits posibles]; Stock[Artículo])
```

Una recogida «al azar» siempre trae demasiados jabones y pocos cepillos. Seguir este cálculo durante la recogida te permite pedir lo que falta.

## transport-noble
lieu: transport
dimension: motivation
nuance: declarada
visible: loin
position: 3, 5.4, 0

«Poner nuestros camiones al servicio de una causa: os hacemos una tarifa solidaria, −40 %.»

### El presupuesto del transportista

- **48** cajas que transportar
- **−40 %** de tarifa solidaria
- **1248 €** facturados

Para el transportista también es imagen: su logo en la página del proyecto, un nuevo tipo de cliente.

## transport-sombre
lieu: transport
dimension: motivation
nuance: oculta
visible: pres
objet: remorque
position: 7, 3, -2

El remolque iba a salir medio vacío de todos modos. Y al pie del presupuesto: «tarifa solidaria válida hasta el 31/12».

### Lo que costará el envío el año que viene

#### Precio por caja, según el peso
| Tramo de peso | Tarifa general | Tarifa solidaria |
|---|---|---|
| 0 a 5 kg | 25 € | 15 € |
| 5 a 10 kg | 40 € | 24 € |
| 10 a 15 kg | 57 € | 34 € |
| 15 a 20 kg | 73 € | 44 € |

- **1248 €** este año
- **2082 €** con la tarifa general
- **+834 €** que habrá que encontrar el año que viene

Llenar espacio vacío con un cliente «solidario» es un buen negocio para los dos. Solo hay que saberlo para el siguiente presupuesto.

## transport-tranches
lieu: transport
dimension: donnees
nuance: una pregunta
visible: moyen
position: -2, 6.8, -7

«¿Cuánto cuesta el envío según el peso de las cajas?»

### Una tabla dinámica por tramos de peso

```graphique barresH
{ "titre": "Número de cajas por tramo de peso", "items": [ { "label": "0 a 5 kg", "valeur": 6, "texte": "6 cajas · 90 €" }, { "label": "5 a 10 kg", "valeur": 30, "texte": "30 cajas · 720 €" }, { "label": "10 a 15 kg", "valeur": 9, "texte": "9 cajas · 306 €" }, { "label": "15 a 20 kg", "valeur": 3, "texte": "3 cajas · 132 €" } ], "note": "Total: 48 cajas, 1248 €." }
```

```formule En Excel
Tabla dinámica: filas = Peso (kg)
Clic derecho en un valor de Peso → Agrupar
   Comenzar en 0 · Terminar en 20 · Por 5
Valores = Número de cajas, Suma de Coste
```

Las 12 cajas de más de 10 kg cuestan más de un tercio del transporte. Equilibrar mejor las cajas en la clasificación bajaría la factura.

## port-noble
lieu: port
dimension: motivation
nuance: declarada
visible: loin
position: -4, 6.6, -3

«Hacer pasar la ayuda es nuestro oficio. Y una asociación es un cliente sencillo.»

### Los papeles que acompañan a las cajas

#### Documentos de envío
| Documento | Qué dice | Clave |
|---|---|---|
| Albarán del transportista | las cajas que salieron del almacén | n.º de caja |
| Lista de bultos | lo que contiene cada caja | n.º de caja |
| Conocimiento de embarque | lo que se ha cargado en el barco | n.º de contenedor |
| Factura proforma | el valor declarado para la aduana | n.º de caja |

Cuatro papeles, una misma clave: el n.º de caja. Es lo que permitirá saber dónde se perdió una caja.

## port-cartons
lieu: port
dimension: risque
nuance: dos archivos
visible: pres
objet: planchette
enigme: 20
ecart: Cajas perdidas
position: 3, 2.4, 1

Salieron 48 cajas del transportista y se embarcaron 46. Faltan 2 cajas, es decir, 20 kits.

### Cruzar dos archivos por el n.º de caja

#### Albarán del transportista (extracto)
| N.º caja | Kits | Salida | Embarcada el |
|---|---|---|---|
| C-015 | 10 | 12/11 | 14/11 |
| C-016 | 10 | 12/11 | 14/11 |
| C-017 | 10 | 12/11 | no encontrada |
| C-018 | 10 | 12/11 | 14/11 |
| C-030 | 10 | 13/11 | 15/11 |
| C-031 | 10 | 13/11 | no encontrada |
| C-032 | 10 | 13/11 | 15/11 |
surligne: 3, 6

#### Lista de bultos del puerto (extracto)
| N.º caja | Embarcada el | Contenedor |
|---|---|---|
| C-015 | 14/11 | MSKU 41 |
| C-016 | 14/11 | MSKU 41 |
| C-018 | 14/11 | MSKU 41 |
| C-030 | 15/11 | MSKU 41 |
| C-032 | 15/11 | MSKU 41 |

```formule La columna «Embarcada el» del albarán
=BUSCARX([@[N.º caja]]; Bultos[N.º caja]; Bultos[Embarcada el]; "no encontrada")
```

El n.º de caja es la clave común a los dos archivos. Sin él, sabrías que faltan 20 kits, pero no cuáles ni dónde buscarlos.

## port-attente
lieu: port
dimension: donnees
nuance: el contenedor
visible: pres
objet: conteneur
position: -7, 4, 5

El contenedor lleva 9 días esperando en el muelle. El almacenaje se paga por día.

### Un cálculo sencillo con fechas

#### El contenedor MSKU 41
| Etapa | Fecha |
|---|---|
| Contenedor lleno | 15/11 |
| Salida prevista del barco | 18/11 |
| Salida real | 24/11 |

- **9 días** en el muelle
- **30 €** por día de almacenaje
- **270 €** no previstos en el presupuesto

```formule En Excel
Días en muelle: =[@[Salida real]] - [@[Contenedor lleno]]
Coste:          =[@[Días en muelle]] * 30
(una fecha es un número: al restar se obtienen días)
```

## douane-noble
lieu: douane
dimension: motivation
nuance: su misión
visible: loin
position: 0, 5, 0

«Nuestra misión es controlar lo que entra. Un expediente limpio pasa rápido.»

### Lo que mira la aduana

#### La declaración, caja por caja
| Campo | Ejemplo |
|---|---|
| N.º de caja | C-024 |
| Contenido | 10 kits de higiene y escuela |
| Valor declarado | 62 € |
| Productos regulados | ninguno |

La aduana no tiene una «motivación» militante: aplica normas, que cambian de un país a otro. Las normas reales hay que comprobarlas para el país de destino.

## douane-medicaments
lieu: douane
dimension: risque
nuance: una caja abierta
visible: pres
objet: cartonOuvert
enigme: 15
ecart: Retirados en aduana
position: -2, 2.6, -4.5

Un donante había metido cajas de medicamentos en 15 neceseres: la aduana retira los 15 kits.

### ¿Cuánto tiempo se queda bloqueada una caja, según su contenido?

```graphique barresH
{ "titre": "Días de bloqueo en aduana, por contenido de las cajas (media)", "lw": 150, "items": [ { "label": "Solo material escolar", "valeur": 2, "texte": "2 d (máx. 4)" }, { "label": "Higiene", "valeur": 6, "texte": "6 d (máx. 11)" }, { "label": "Higiene + líquidos", "valeur": 9, "texte": "9 d (máx. 16)" }, { "label": "Con medicamentos", "valeur": 21, "texte": "21 d, y después retirados", "accent": true } ] }
```

```formule En Excel
Tabla dinámica: filas = Contenido · valores = Días de bloqueo
   → Configuración de campo de valor → Promedio
   añadir Días de bloqueo una 2.ª vez → Máx.
```

Un solo producto regulado bloquea toda una caja. La regla que hay que dar a los donantes: **ni medicamentos ni líquidos**.

## douane-facilitation
lieu: douane
dimension: risque
nuance: sin recibo
visible: pres
objet: enveloppe
position: 3, 2.2, -4

En los gastos: «gastos de facilitación, 80 €». Sin recibo.

### Un gasto sin justificante

#### Registro de gastos (extracto)
| Fecha | Concepto | Importe | Justificante |
|---|---|---|---|
| 26/11 | Derechos de aduana | 530 € | recibo n.º 8812 |
| 26/11 | Transporte puerto → escuela | 150 € | factura |
| 27/11 | Gastos de facilitación | 80 € |  |
surligne: 3

```formule Encontrar los gastos sin justificante
Filtro en Justificante → (Vacías)
o: =CONTAR.SI.CONJUNTO(Gastos[Justificante]; "")
```

No se sabe qué es: un gasto legal mal llamado, una propina, una petición de soborno. La regla que conviene fijarse: ningún pago sin recibo y, si no lo hay, anotarlo y avisar a la junta.

## ecole-noble
lieu: ecole
dimension: motivation
nuance: declarada
visible: loin
position: 0, 11, 0

«Equipar a nuestros alumnos para la vuelta al cole: aquí, muchas familias no pueden comprar un cuaderno.»

### El acuse de recibo

#### Lo que la escuela declara haber recibido
|  | Esperado | Recibido |
|---|---|---|
| Cajas | 46 | 46 |
| Kits | 460 | 445 |
| Cajas abiertas | 0 | 2 |

Para la escuela, es una colaboración que le da legitimidad ante las familias. Para la asociación, es el eslabón menos controlable: todo se basa en la confianza… y en dos listas.

## ecole-reserve
lieu: ecole
dimension: risque
nuance: el almacén
visible: pres
objet: reserve
enigme: 25
ecart: Quedan en reserva
position: -7, 4.2, -6

En el almacén, cajas sin abrir: 25 kits recibidos, pero no repartidos.

### Recibido no quiere decir repartido

```graphique cascade
{ "titre": "Del recibido al repartido (en kits)", "etapes": [ { "label": "Recibidos", "valeur": 445, "total": true }, { "label": "En reserva", "valeur": -25 }, { "label": "Repartidos", "valeur": 420, "total": true } ] }
```

```formule Cruzar el acuse de recibo con la lista de reparto
=BUSCARX([@[N.º kit]]; Reparto[N.º kit]; Reparto[Entregado el]; "no repartido")
```

Los «no repartido» te dan los n.º de los kits que se quedaron en el almacén. ¿Por qué? Un reparto previsto más tarde, un stock guardado para otros usos… La lista no lo dice: hay que preguntárselo al socio.

## ecole-horsliste
lieu: ecole
dimension: risque
nuance: dos listas
visible: pres
objet: liste
enigme: 10
ecart: Fuera de la lista
position: 7, 4.6, 6

En la lista de reparto, 10 niños no aparecen en la lista de inscritos.

### Repartidos, pero ¿a quién?

#### Lista de reparto (extracto)
| N.º kit | Alumno | Curso | ¿Inscrito? |
|---|---|---|---|
| K-0311 | Alumno 112 | 3.º Primaria | 3.º Primaria |
| K-0312 | Alumno 113 | 3.º Primaria | 3.º Primaria |
| K-0313 | Alumno 507 | — | no está en la lista |
| K-0314 | Alumno 114 | 4.º Primaria | 4.º Primaria |
| K-0315 | Alumno 508 | — | no está en la lista |
surligne: 3, 5

```formule La columna «¿Inscrito?»
=BUSCARX([@Alumno]; Inscritos[Alumno]; Inscritos[Curso]; "no está en la lista")
```

No saques conclusiones demasiado rápido: ¿hermanos? ¿niños que llegaron después del inicio de curso? ¿los contactos del responsable? El archivo plantea la pregunta; es el socio quien tiene que responderla.

## familles-noble
lieu: familles
dimension: motivation
nuance: declarada
visible: loin
position: 0, 6, 1

«Un kit útil, entregado con respeto. No una foto de “personas agradecidas”.»

### El único dato que dice si el proyecto ha servido

Todas las demás tablas dicen si el proyecto se ha **hecho**. Solo la encuesta a las familias dice si ha **servido**.

#### Encuesta de uso: 3 preguntas por artículo
| Pregunta | Respuestas posibles |
|---|---|
| ¿Se ha usado el artículo? | Usado · Inútil · Revendido o cambiado |
| ¿Por qué inútil? | ya lo tenían · no adecuado · otro |
| ¿Qué faltaba? | texto libre |

## familles-usage
lieu: familles
dimension: donnees
nuance: la encuesta
visible: pres
objet: planchette
position: 6, 2.4, 4

«¿Qué artículos del kit sirven de verdad?» Han respondido 120 familias.

### Responder con el % de las filas

```graphique barres100
{ "titre": "Uso de cada artículo del kit (en % de las respuestas)", "categories": [ "Jabón", "Cepillo", "Pasta de dientes", "Cuaderno", "Bolígrafos" ], "segments": [ { "nom": "Usado", "couleur": "s1", "valeurs": [ 110, 112, 100, 95, 60 ] }, { "nom": "Inútil", "couleur": "s2", "valeurs": [ 2, 3, 5, 5, 40 ] }, { "nom": "Revendido o cambiado", "couleur": "s3", "valeurs": [ 8, 5, 15, 20, 20 ] } ], "note": "Encima de cada barra: la parte «Usado». Los bolígrafos le sirven a uno de cada dos niños: muchos ya tenían." }
```

```formule En Excel
Tabla dinámica: filas = Artículo · columnas = Uso
     valores = Número de respuestas
Mostrar valores como → «% del total de filas»
```

Revender un cuaderno para comprar aceite no es una «falta»: es una estrategia de supervivencia. La cifra dice sobre todo qué habría que meter en el kit.

## familles-photo
lieu: familles
dimension: risque
nuance: las fotos
visible: pres
objet: appareil
position: -6, 3.4, -4

En las 12 fotos de la entrega que envió la escuela, siempre se reconoce a los mismos 4 niños.

### Una foto no es una prueba

- **12** fotos recibidas
- **4** niños distintos
- **420** kits declarados como repartidos

Dos riesgos a la vez: una **prueba frágil** (las fotos no demuestran 420 entregas) y una **puesta en escena** que puede humillar a los niños. Una lista firmada, cruzada con la lista de inscritos, demuestra más, y sin caras.

## fournisseur-noble
lieu: fournisseur
dimension: motivation
nuance: declarada
visible: loin
position: 0, 5.4, 0

«Productos adaptados al clima y a las costumbres de aquí, y la economía local trabajando.»

### Comprar allí: el precio de un kit

#### Precios en el mercado local
| Artículo | Precio |
|---|---|
| Jabón | 0,90 € |
| Cepillo de dientes | 0,60 € |
| Pasta de dientes | 1,40 € |
| Cuaderno 96 p. | 1,80 € |
| Bolígrafos (lote) | 1,50 € |
| Kit completo | 6,20 € |

Sin transporte, sin aduana, con marcas que las familias conocen. Es la alternativa que nadie plantea al principio.

## fournisseur-scenarios
lieu: fournisseur
dimension: donnees
nuance: una pregunta
visible: moyen
position: 0, 5.4, -4

«Enviar kits o comprarlos allí: ¿cuánto cuesta un kit entregado?»

### Dos escenarios, partida por partida

```graphique empile
{ "titre": "Coste total de 410 kits entregados, por partida", "categories": [ "Recoger y enviar", "Comprar allí" ], "segments": [ { "nom": "Compras", "couleur": "s1", "valeurs": [ 926, 2542 ] }, { "nom": "Clasificación, embalaje, transporte", "couleur": "s2", "valeurs": [ 1668, 150 ] }, { "nom": "Puerto, aduana, seguro", "couleur": "s3", "valeurs": [ 2080, 76 ] } ], "totaux": [ "4674 € · 11,40 € / kit", "2768 € · 6,75 € / kit" ], "note": "Enviar: compras complementarias 926 €, clasificación y embalaje 420 €, transporte 1248 €, puerto 670 €, aduana 610 €, seguro 800 €. Allí: 410 kits a 6,20 €, transporte local 150 €, gastos de transferencia 76 €." }
```

```formule En Excel
Una fila por partida, una columna por escenario
Total:         =SUMA(Enviar[Importe])
Coste por kit: =[@Total] / Kits_entregados
Gráfico: columna apilada, una barra por escenario
```

Comprar allí cuesta casi la mitad por kit. Pero la recogida también genera compromiso en el campus, y eso no tiene precio en esta tabla. Es el debate final.

## fournisseur-prix
lieu: fournisseur
dimension: risque
nuance: la pizarra de precios
visible: pres
objet: prix
position: -6, 4.6, 4

En la pizarra, los precios han cambiado desde que se sabe que una asociación va a comprar 410 kits.

### Cuando llega el comprador, los precios suben

```graphique evolution
{ "titre": "Evolución de los precios desde el anuncio de la compra", "items": [ { "label": "Jabón", "pct": 11.1 }, { "label": "Cepillo", "pct": 16.7 }, { "label": "Pasta de dientes", "pct": 14.3 }, { "label": "Cuaderno", "pct": 22.2 }, { "label": "Bolígrafos", "pct": 6.7 } ], "note": "El kit pasa de 6,20 € a 7,10 € (+14,5 %)." }
```

Incluso a 7,10 €, comprar allí sigue siendo más barato que enviar. Pero hay que transferir el dinero (gastos, confianza) y el proyecto es menos «visible» para los donantes: cada escenario tiene sus riesgos.
