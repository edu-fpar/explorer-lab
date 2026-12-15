---
format: explorer-lab
titre: Excel for humanitarian work
langue: en
auteur: François Parlant
question: Where did the other 190 go?
---

Every place hides a **motivation**, a **risk** and some **data**. Everything you find goes into the notebook 📋.

## @dimensions
- motivation · 💬 · Motivation
- risque · ⚠️ · Risk
- donnees · 📊 · Data

## @enigme
depart: 600
arrivee: 410
unite: kits
libelle_depart: kits announced at the start
libelle_arrivee: handed to enrolled pupils
court_depart: Kits announced
court_arrivee: Given to enrolled
titre_cascade: From 600 kits announced to 410 delivered

## @lieux
siege: Charity HQ
campus: Campus
commerces: Shops & pharmacy
mairie: Town hall
plateforme: Donation platform
tri: Sorting room (charity)
transport: Haulier
port: Departure port
douane: Customs
ecole: Partner school
familles: Families
fournisseur: Local market

## siege-noble
lieu: siege
dimension: motivation
nuance: stated
visible: loin
position: 0, 6.2, 1

“Get the aid there… and be able to prove to donors that it arrived.”

### The HQ workbook: one table per stage, one key to link them

HQ sees nothing directly: everything reaches it through files. Every place on the map keeps one.

#### The tables in the workbook
| Table | Kept by | Shared key |
|---|---|---|
| Donation log | Campus, shops | row no. |
| Stock and rejects | Sorting room | item |
| Packing list | Sorting room | box no. |
| Shipping note | Haulier | box no. |
| Receipt note | Partner school | box no. |
| Distribution list | Partner school | kit no. |
| Online donations export | Platform | transaction no. |
| Bank statement | Bank | transaction no. |

No shared ID, no tracking: you know kits are missing, but never which ones.

## siege-versions
lieu: siege
dimension: risque
nuance: three versions
visible: pres
objet: ecran
position: 6, 3.4, 4.5

On the office computer: three “FINAL” files, three different totals.

### Which figure is the right one?

#### In the shared folder
| File | Modified by | On | Total kits |
|---|---|---|---|
| Kit_tracking_FINAL.xlsx | Léa | 02/11 | 600 |
| Kit_tracking_FINAL2.xlsx | Tom | 08/11 | 560 |
| Kit_tracking_v3_office.xlsx | Inès | 20/11 | 480 |
surligne: 1

All three figures are “true”, but at different stages: **announced**, **collected**, **shipped**. The danger is publishing the first one when you mean the last.

```formule The rule
One single table, one row per box (or per kit),
a “Stage” column: Collected · Packed · Shipped · Received · Distributed.
Then a PivotTable: Rows = Stage, Values = Number of kits.
```

## siege-tableau
lieu: siege
dimension: donnees
nuance: the dashboard
visible: moyen
position: -3, 5.8, -1.5

“What do we show the donors and the committee?” The dashboard fills up as you make your discoveries.

### The HQ dashboard

[[enigme]]

- **410** kits handed to enrolled pupils
- **€11.40** cost per kit delivered
- **68%** of the kits announced

#### Which chart for which indicator?
| Indicator | Recommended chart |
|---|---|
| From announced to delivered | waterfall (as above) |
| Items per collection point | sorted bars |
| Share of rejects per point | 100% stacked bars |
| Change compared with last year | % change bars |
| Cost of a kit by scenario | bars stacked by cost item |
| A single key figure | figure card, no chart |

No pie chart beyond 5 slices, no dual axis: one indicator, one question, one chart.

## campus-noble
lieu: campus
dimension: motivation
nuance: stated
visible: loin
position: 3, 9.5, 4

“A bar of soap, a notebook: it’s easy, and it’s fellow students who carry it.”

### What HQ will track here: the donation log

Every donation is recorded when it is dropped off. It’s the first table in the workbook: every reconciliation will start from it.

#### Donation log (extract)
| Date | Collection point | Item | Category | Qty | Condition |
|---|---|---|---|---|---|
| 03/10 | Hall A | Soap | Hygiene | 4 | New |
| 03/10 | Cafeteria | Notebook (96 p.) | School | 2 | Opened |
| 04/10 | Students’ Union | Toothpaste | Hygiene | 3 | New |
| 04/10 | Library | Pens (pack) | School | 5 | New |
| 05/10 | Pharmacy | Toothbrush | Hygiene | 12 | New |

- **3,000** items entered
- **600** kits announced (5 items per kit)

## campus-sombre
lieu: campus
dimension: motivation
nuance: hidden
visible: pres
objet: affiche
position: -9, 4.6, 6

On the poster, in small print: “20 hours counted towards the volunteering certificate”. People sign up… and don’t always show up.

### Hours signed up, hours done

```graphique barresH
{ "titre": "Volunteer hours actually done, per week", "lw": 110, "items": [ { "label": "Week 1", "valeur": 62, "texte": "62 h of 80 signed up" }, { "label": "Week 2", "valeur": 58, "texte": "58 h of 80" }, { "label": "Week 3", "valeur": 70, "texte": "70 h of 84" }, { "label": "Wk 4 (exams)", "valeur": 21, "texte": "21 h of 76", "accent": true }, { "label": "Wk 5 (exams)", "valeur": 18, "texte": "18 h of 72", "accent": true }, { "label": "Week 6", "valeur": 55, "texte": "55 h of 70" } ], "note": "In orange: exam weeks." }
```

```formule In Excel
Volunteer rota: one row per slot
(Week, Volunteer, Hours, Present yes/no)
PivotTable: Rows = Week · Values = Sum of Hours · Filter Present = yes
```

Nothing shameful about wanting your hours signed off. But the rota is only worth something if it records attendance, not just sign-ups.

## campus-doublons
lieu: campus
dimension: donnees
nuance: the log
visible: pres
objet: registre
enigme: 40
ecart: Entered twice
position: 2, 2.6, 8

In the donation log, 200 rows appear twice: the announcement of 600 kits counts 40 too many.

### How much was really collected, and where?

#### Donation log: two volunteers entered the same box
| Date | Point | Item | Qty | Entered by |
|---|---|---|---|---|
| 17/10 | Students’ Union | Soap | 30 | Tom |
| 17/10 | Students’ Union | Soap | 30 | Léa |
| 17/10 | Students’ Union | Notebook (96 p.) | 20 | Tom |
| 18/10 | Hall A | Toothpaste | 25 | Inès |
surligne: 1, 2

```graphique barresH
{ "titre": "Items actually collected, per point (duplicates removed)", "items": [ { "label": "Pharmacy", "valeur": 900 }, { "label": "Hall A", "valeur": 650 }, { "label": "Cafeteria", "valeur": 500 }, { "label": "Students’ Union", "valeur": 450 }, { "label": "Library", "valeur": 300 } ], "note": "Total: 2,800 items, i.e. 560 kits. The duplicates came from the Students’ Union (150) and Hall A (50)." }
```

```formule Spot the duplicates, then count
Key column:       =[@Date]&[@Point]&[@Item]&[@Qty]
Duplicate column: =COUNTIF([Key], [@Key])>1
PivotTable: Rows = Point · Values = Sum of Qty
```

Careful: two identical rows are not always a duplicate. Check with the person who entered them before deleting anything.

## commerces-noble
lieu: commerces
dimension: motivation
nuance: stated
visible: loin
position: -4, 5.6, 0

“We help the neighbourhood, and we support the young people on campus.”

### The partnership agreements

#### What each one gives, and what they were promised
| Shop | Donation | Promised in return | Done? |
|---|---|---|---|
| Pharmacy | 900 hygiene items | Thank-you on Instagram | yes |
| Corner shop | Soap at cost price | “Collection point” poster | yes |
| Stationer’s | Discount on notebooks | Logo on the poster | no |
| Bakery | Volunteers’ snacks | Logo on the poster | no |
surligne: 3, 4

The selling point is local visibility. Forget one promise, and the partner won’t come back next year.

## commerces-sombre
lieu: commerces
dimension: motivation
nuance: hidden
visible: pres
objet: cartons
position: -2, 3.2, -7.5

Behind the pharmacy: giving is also a way to clear out products close to their use-by date.

### What the sorting figures show

Of the **900 items** given by the pharmacy, **50** were rejected at sorting, **45** of them because they were out of date.

```graphique barresH
{ "titre": "Pharmacy rejects, by reason (in items)", "items": [ { "label": "Out of date", "valeur": 45 }, { "label": "Unsuitable", "valeur": 5 }, { "label": "Opened", "valeur": 0 } ] }
```

It isn’t necessarily dishonest: the donation is still useful. But sorting has a cost. You can set a simple rule, for example “no product within 6 months of its use-by date”.

## commerces-part
lieu: commerces
dimension: donnees
nuance: a question
visible: moyen
position: 4, 5.6, 1

“Who gave the most? Who should we thank first?”

### Answer with % of Grand Total

```graphique barresH
{ "titre": "Estimated value of donations, by shop", "items": [ { "label": "Pharmacy", "valeur": 1260, "texte": "€1,260 · 46.7%" }, { "label": "Corner shop", "valeur": 780, "texte": "€780 · 28.9%" }, { "label": "Stationer’s", "valeur": 540, "texte": "€540 · 20.0%" }, { "label": "Bakery", "valeur": 120, "texte": "€120 · 4.4%" } ], "note": "Total: €2,700. Bars sorted from largest to smallest." }
```

```formule In Excel
PivotTable: Rows = Shop · Values = Sum of Estimated value
Add Estimated value a 2nd time
   → Show Values As → “% of Grand Total”
Sort by value, largest to smallest
```

The value is estimated by the shopkeeper. If it is used for a tax receipt, it must be backed up: check it before you write it down.

## mairie-noble
lieu: mairie
dimension: motivation
nuance: stated
visible: loin
position: 3.5, 7, -2

“A visible project for the town’s young people. I’ll lend you the hall, but I want the town hall logo on the poster.”

### What the town hall expects in return

#### Grant tracking
| Item | Value |
|---|---|
| Amount requested | €1,500 |
| Amount granted | €1,200 |
| Conditions | logo on the poster, photo of the handover |
| Report on how it was spent | before 31/01 |
| If no report | grant must be repaid |

A small sum, but a “presentable” project for the town’s youth policy: both sides win.

## mairie-question
lieu: mairie
dimension: donnees
nuance: a question
visible: moyen
position: 0, 7.5, 3

“To renew the grant: did you do better than last year?”

### Answer with a % change

#### The two years side by side
| Indicator | Year N-1 | Year N | Change |
|---|---|---|---|
| Kits handed to pupils | `380` | `410` | +7.9% |
| Active volunteers | `22` | `31` | +40.9% |
| Town hall grant | €1,500 | €1,200 | −20.0% |
| Cost per kit delivered | €9.80 | €11.40 | +16.3% |

```graphique evolution
{ "titre": "Change between N-1 and N", "items": [ { "label": "Kits delivered", "pct": 7.9 }, { "label": "Volunteers", "pct": 40.9 }, { "label": "Grant", "pct": -20 }, { "label": "Cost per kit", "pct": 16.3 } ], "note": "The colour shows the direction of the change, not whether it is good or bad: a cost going up is an increase." }
```

```formule In Excel
PivotTable → Show Values As → “% Difference From”
   Base field: Year · Base item: (previous)
Or as a formula: =(N − N-1) / N-1
```

More kits and more volunteers, but each kit costs more and the funding is down: the honest answer is neither “yes” nor “no”.

## mairie-tresorerie
lieu: mairie
dimension: risque
nuance: the calendar
visible: pres
objet: calendrier
position: -8, 4.6, 4

On the noticeboard: the grant will be paid on 10/12. The haulier has to be paid on 12/11.

### A cash-flow gap, and a deadline not to miss

#### Money in and out, in date order
| Date | Transaction | Amount | Balance |
|---|---|---|---|
| 01/11 | Opening balance |  | €2,300 |
| 05/11 | Additional purchases | −€926 | €1,374 |
| 12/11 | Haulier | −€1,248 | €126 |
| 24/11 | Port (handling and storage) | −€670 | −€544 |
| 10/12 | Town hall grant | +€1,200 | €656 |
surligne: 3, 4

For 16 days, the account is overdrawn: someone on the committee advances the money. And if the report isn’t handed in by 31/01, the grant has to be repaid.

```formule A date alert in Excel
Days left: =[@[Due date]] - TODAY()
Alert:     =IF([@[Days left]]<15, "To do!", "")
+ conditional formatting on the Alert column
```

## plateforme-noble
lieu: plateforme
dimension: motivation
nuance: stated
visible: loin
position: 0, 8.5, 0

“Give in two clicks, even from far away: families, former students.”

### Money online

- **86** online donations
- **€2,150** given
- **€25** median donation

Simple, quick, easy to share on social media: that’s what brings in donors who will never set foot on campus. The platform keeps part of each donation for its fees.

## plateforme-pourboire
lieu: plateforme
dimension: risque
nuance: the “tip”
visible: pres
objet: telephone
position: 4, 3.6, 3

With every donation, the screen suggests adding a 12% “tip”… for the platform, not for the project.

### What the donor pays, what the charity receives

#### A €25 donation
|  | Amount |
|---|---|
| Paid by the donor (donation + tip) | €28.00 |
| Tip, kept by the platform | €3.00 |
| Transaction fees (8%) | €2.00 |
| Received by the charity | €23.00 |

- **€258** in tips paid by donors
- **€172** in fees
- **€1,978** net for the charity

Many donors think the tip goes to the project. Saying so clearly on the fundraising page is part of respecting your donors.

## plateforme-rapprochement
lieu: plateforme
dimension: donnees
nuance: two files
visible: moyen
position: -3, 5.2, 1.5

“Has the money announced actually reached the account?” €1,978 announced, €1,838 on the statement.

### Reconcile the platform export with the bank statement

#### Platform export (extract)
| Transaction no. | Date | Net | On the statement? |
|---|---|---|---|
| TR-4471 | 14/11 | €23.00 | 18/11 |
| TR-4472 | 14/11 | €46.00 | 18/11 |
| TR-4498 | 29/11 | €92.00 | not found |
| TR-4499 | 30/11 | €48.00 | not found |
surligne: 3, 4

```formule The “On the statement?” column
=XLOOKUP([@[Transaction no.]], Statement[Reference], Statement[Date], "not found")
```

The €140 “not found” isn’t lost: the platform pays donations out in batches, once a month. The reconciliation tells you **which ones** to wait for, and when to start worrying.

## tri-noble
lieu: tri
dimension: motivation
nuance: stated
visible: loin
position: 0, 7.6, 0

“Turn a pile of donations into useful, dignified kits. And you can see the project moving forward.”

### The bill of materials: what a kit is

#### One kit = 5 items
| Item | Qty per kit | Category |
|---|---|---|
| Soap | 1 | Hygiene |
| Toothbrush | 1 | Hygiene |
| Toothpaste | 1 | Hygiene |
| Notebook (96 p.) | 1 | School |
| Pens (pack) | 1 | School |

This table is what lets you move from **items** (what you collect) to **kits** (what you promise).

## tri-rebuts
lieu: tri
dimension: donnees
nuance: a register
visible: pres
objet: registre
enigme: 55
ecart: Unusable donations
position: 0, 2.6, 5

The sorting register: 275 items rejected, the equivalent of 55 kits.

### Where do the unusable donations come from?

```graphique barres100
{ "titre": "Share of items rejected, by reason (as % of each point’s items)", "categories": [ "Hall A", "Cafeteria", "Students’ Union", "Library", "Pharmacy" ], "segments": [ { "nom": "Accepted", "couleur": "neutre", "valeurs": [ 625, 395, 368, 287, 850 ] }, { "nom": "Out of date", "couleur": "s1", "valeurs": [ 8, 40, 22, 5, 45 ] }, { "nom": "Opened", "couleur": "s2", "valeurs": [ 10, 45, 40, 5, 0 ] }, { "nom": "Unsuitable", "couleur": "s3", "valeurs": [ 7, 20, 20, 3, 5 ] } ], "sansPremier": true, "note": "Accepted items (the rest, up to 100%) are not drawn." }
```

```formule In Excel
PivotTable: Rows = Reason · Columns = Collection point
     Values = Number of items
Show Values As → “% of Column Total”
```

At the cafeteria and the Students’ Union, nearly one item in five ends up rejected: those are the unsupervised boxes. Sorting reveals what collecting didn’t show.

## tri-incomplets
lieu: tri
dimension: risque
nuance: the missing item
visible: pres
objet: bac
enigme: 25
ecart: Incomplete kits
position: -7, 2.4, 3

The toothbrush box is empty: 25 kits can’t be put together.

### The limiting item

```graphique barresH
{ "titre": "Kits possible with the stock of each item", "items": [ { "label": "Soap", "valeur": 525 }, { "label": "Toothpaste", "valeur": 515 }, { "label": "Notebook (96 p.)", "valeur": 505 }, { "label": "Pens (pack)", "valeur": 500 }, { "label": "Toothbrush", "valeur": 480, "accent": true } ], "note": "2,525 items accepted, enough for 505 kits on average. But a kit without a toothbrush isn’t a kit: 480 get packed." }
```

```formule In Excel
Possible kits: =INT([@Stock] / [@[Qty per kit]])
Kits we can pack: =MIN(Stock[Possible kits])
Limiting item: =XLOOKUP(MIN(Stock[Possible kits]), Stock[Possible kits], Stock[Item])
```

A “random” collection always brings too much soap and not enough toothbrushes. Tracking this calculation during the collection lets you ask for what’s missing.

## transport-noble
lieu: transport
dimension: motivation
nuance: stated
visible: loin
position: 3, 5.4, 0

“Putting our lorries to work for a cause: we’ll give you a charity rate, −40%.”

### The haulier’s quote

- **48** boxes to transport
- **−40%** charity rate
- **€1,248** invoiced

For the haulier, it’s also about image: its logo on the project page, a new type of customer.

## transport-sombre
lieu: transport
dimension: motivation
nuance: hidden
visible: pres
objet: remorque
position: 7, 3, -2

The trailer was leaving half empty anyway. And at the bottom of the quote: “charity rate valid until 31/12”.

### What shipping will cost next year

#### Price per box, by weight
| Weight band | Standard rate | Charity rate |
|---|---|---|
| 0 to 5 kg | €25 | €15 |
| 5 to 10 kg | €40 | €24 |
| 10 to 15 kg | €57 | €34 |
| 15 to 20 kg | €73 | €44 |

- **€1,248** this year
- **€2,082** at the standard rate
- **+€834** to find next year

Filling empty space with a “charity” customer is a good deal for both sides. You just need to know it for next year’s budget.

## transport-tranches
lieu: transport
dimension: donnees
nuance: a question
visible: moyen
position: -2, 6.8, -7

“How much does shipping cost depending on the weight of the boxes?”

### A PivotTable by weight band

```graphique barresH
{ "titre": "Number of boxes per weight band", "items": [ { "label": "0 to 5 kg", "valeur": 6, "texte": "6 boxes · €90" }, { "label": "5 to 10 kg", "valeur": 30, "texte": "30 boxes · €720" }, { "label": "10 to 15 kg", "valeur": 9, "texte": "9 boxes · €306" }, { "label": "15 to 20 kg", "valeur": 3, "texte": "3 boxes · €132" } ], "note": "Total: 48 boxes, €1,248." }
```

```formule In Excel
PivotTable: Rows = Weight (kg)
Right-click a Weight value → Group
   Starting at 0 · Ending at 20 · By 5
Values = Count of boxes, Sum of Cost
```

The 12 boxes over 10 kg cost more than a third of the transport. Balancing the boxes better at sorting would bring the bill down.

## port-noble
lieu: port
dimension: motivation
nuance: stated
visible: loin
position: -4, 6.6, -3

“Getting aid through is our job. And a charity is an easy customer.”

### The paperwork that goes with the boxes

#### Shipping documents
| Document | What it says | Key |
|---|---|---|
| Haulier’s shipping note | the boxes that left the depot | box no. |
| Packing list | what each box contains | box no. |
| Bill of lading | what is loaded onto the ship | container no. |
| Pro forma invoice | the value declared to customs | box no. |

Four documents, one shared key: the box number. That’s what will tell you where a box went missing.

## port-cartons
lieu: port
dimension: risque
nuance: two files
visible: pres
objet: planchette
enigme: 20
ecart: Lost boxes
position: 3, 2.4, 1

48 boxes left the haulier, 46 were loaded onto the ship. 2 boxes are missing, that’s 20 kits.

### Reconcile two files by box number

#### Haulier’s shipping note (extract)
| Box no. | Kits | Left on | Loaded on |
|---|---|---|---|
| C-015 | 10 | 12/11 | 14/11 |
| C-016 | 10 | 12/11 | 14/11 |
| C-017 | 10 | 12/11 | not found |
| C-018 | 10 | 12/11 | 14/11 |
| C-030 | 10 | 13/11 | 15/11 |
| C-031 | 10 | 13/11 | not found |
| C-032 | 10 | 13/11 | 15/11 |
surligne: 3, 6

#### Port packing list (extract)
| Box no. | Loaded on | Container |
|---|---|---|
| C-015 | 14/11 | MSKU 41 |
| C-016 | 14/11 | MSKU 41 |
| C-018 | 14/11 | MSKU 41 |
| C-030 | 15/11 | MSKU 41 |
| C-032 | 15/11 | MSKU 41 |

```formule The “Loaded on” column of the shipping note
=XLOOKUP([@[Box no.]], PackingList[Box no.], PackingList[Loaded on], "not found")
```

The box number is the key shared by both files. Without it, you’d know 20 kits are missing, but not which ones or where to look.

## port-attente
lieu: port
dimension: donnees
nuance: the container
visible: pres
objet: conteneur
position: -7, 4, 5

The container has been waiting on the quay for 9 days. Storage is charged by the day.

### A simple calculation with dates

#### Container MSKU 41
| Stage | Date |
|---|---|
| Container filled | 15/11 |
| Planned sailing | 18/11 |
| Actual sailing | 24/11 |

- **9 days** on the quay
- **€30** per day of storage
- **€270** not in the budget

```formule In Excel
Days on quay: =[@[Actual sailing]] - [@[Container filled]]
Cost:         =[@[Days on quay]] * 30
(a date is a number: subtracting gives days)
```

## douane-noble
lieu: douane
dimension: motivation
nuance: its mission
visible: loin
position: 0, 5, 0

“Our mission is to check what comes in. A clean file goes through quickly.”

### What customs looks at

#### The declaration, box by box
| Field | Example |
|---|---|
| Box no. | C-024 |
| Contents | 10 hygiene and school kits |
| Declared value | €62 |
| Restricted products | none |

Customs has no activist “motivation”: it applies rules, and they change from one country to another. The real rules have to be checked for the destination country.

## douane-medicaments
lieu: douane
dimension: risque
nuance: an opened box
visible: pres
objet: cartonOuvert
enigme: 15
ecart: Removed at customs
position: -2, 2.6, -4.5

A donor had slipped boxes of medicine into 15 wash bags: customs removes the 15 kits.

### How long do you stay stuck, depending on the contents?

```graphique barresH
{ "titre": "Days held at customs, by box contents (average)", "lw": 150, "items": [ { "label": "School items only", "valeur": 2, "texte": "2 d (max 4)" }, { "label": "Hygiene", "valeur": 6, "texte": "6 d (max 11)" }, { "label": "Hygiene + liquids", "valeur": 9, "texte": "9 d (max 16)" }, { "label": "With medicine", "valeur": 21, "texte": "21 d, then removed", "accent": true } ] }
```

```formule In Excel
PivotTable: Rows = Contents · Values = Days held
   → Value Field Settings → Average
   add Days held a 2nd time → Max
```

A single restricted product holds up a whole box. The rule to give donors: **no medicine, no liquids**.

## douane-facilitation
lieu: douane
dimension: risque
nuance: no receipt
visible: pres
objet: enveloppe
position: 3, 2.2, -4

In the expenses: “facilitation fee, €80”. No receipt.

### An expense with no proof

#### Expense log (extract)
| Date | Description | Amount | Proof |
|---|---|---|---|
| 26/11 | Customs duties | €530 | receipt no. 8812 |
| 26/11 | Transport port → school | €150 | invoice |
| 27/11 | Facilitation fee | €80 |  |
surligne: 3

```formule Find expenses with no proof
Filter on Proof → (Blanks)
or: =COUNTIFS(Expenses[Proof], "")
```

We don’t know what it is: a legal fee with the wrong name, a tip, a bribe request. The rule to set yourself: no payment without a receipt, and if there isn’t one, write it down and report it to the committee.

## ecole-noble
lieu: ecole
dimension: motivation
nuance: stated
visible: loin
position: 0, 11, 0

“Equipping our pupils for the new school year: here, many families can’t afford a notebook.”

### The receipt note

#### What the school says it received
|  | Expected | Received |
|---|---|---|
| Boxes | 46 | 46 |
| Kits | 460 | 445 |
| Opened boxes | 0 | 2 |

For the school, it’s a partnership that gives it credibility with families. For the charity, it’s the hardest link to check: everything rests on trust… and on two lists.

## ecole-reserve
lieu: ecole
dimension: risque
nuance: the storeroom
visible: pres
objet: reserve
enigme: 25
ecart: Left in storeroom
position: -7, 4.2, -6

In the storeroom, boxes that were never opened: 25 kits received, but not handed out.

### Received doesn’t mean distributed

```graphique cascade
{ "titre": "From received to distributed (in kits)", "etapes": [ { "label": "Received", "valeur": 445, "total": true }, { "label": "In storeroom", "valeur": -25 }, { "label": "Distributed", "valeur": 420, "total": true } ] }
```

```formule Reconcile the receipt note with the distribution list
=XLOOKUP([@[Kit no.]], Distribution[Kit no.], Distribution[Handed out on], "not distributed")
```

The “not distributed” rows give you the numbers of the kits left in the storeroom. Why? A distribution planned for later, stock kept for other uses… The list doesn’t say: you have to ask the partner.

## ecole-horsliste
lieu: ecole
dimension: risque
nuance: two lists
visible: pres
objet: liste
enigme: 10
ecart: Given off-list
position: 7, 4.6, 6

On the distribution list, 10 children aren’t on the list of enrolled pupils.

### Distributed, but to whom?

#### Distribution list (extract)
| Kit no. | Pupil | Class | Enrolled? |
|---|---|---|---|
| K-0311 | Pupil 112 | Year 4 | Year 4 |
| K-0312 | Pupil 113 | Year 4 | Year 4 |
| K-0313 | Pupil 507 | — | not on the list |
| K-0314 | Pupil 114 | Year 5 | Year 5 |
| K-0315 | Pupil 508 | — | not on the list |
surligne: 3, 5

```formule The “Enrolled?” column
=XLOOKUP([@Pupil], Enrolled[Pupil], Enrolled[Class], "not on the list")
```

Don’t jump to conclusions: brothers and sisters? children who arrived after term started? the head’s own network? The file raises the question; it’s up to the partner to answer it.

## familles-noble
lieu: familles
dimension: motivation
nuance: stated
visible: loin
position: 0, 6, 1

“A useful kit, handed over with respect. Not a photo of ‘grateful people’.”

### The only data that tells you whether the project was useful

All the other tables tell you whether the project was **done**. Only the family survey tells you whether it was **useful**.

#### Usage survey: 3 questions per item
| Question | Possible answers |
|---|---|
| Was the item used? | Used · Not needed · Sold or swapped |
| Why not needed? | already had one · not suitable · other |
| What was missing? | free text |

## familles-usage
lieu: familles
dimension: donnees
nuance: the survey
visible: pres
objet: planchette
position: 6, 2.4, 4

“Which items in the kit are really used?” 120 families answered.

### Answer with % of Row Total

```graphique barres100
{ "titre": "Use of each item in the kit (as % of answers)", "categories": [ "Soap", "Toothbrush", "Toothpaste", "Notebook", "Pens" ], "segments": [ { "nom": "Used", "couleur": "s1", "valeurs": [ 110, 112, 100, 95, 60 ] }, { "nom": "Not needed", "couleur": "s2", "valeurs": [ 2, 3, 5, 5, 40 ] }, { "nom": "Sold or swapped", "couleur": "s3", "valeurs": [ 8, 5, 15, 20, 20 ] } ], "note": "Above each bar: the “Used” share. The pens are used by one child in two: many already had some." }
```

```formule In Excel
PivotTable: Rows = Item · Columns = Use
     Values = Number of answers
Show Values As → “% of Row Total”
```

Selling a notebook to buy cooking oil isn’t “wrong”: it’s a survival strategy. Above all, the figure tells you what should go in the kit.

## familles-photo
lieu: familles
dimension: risque
nuance: the photos
visible: pres
objet: appareil
position: -6, 3.4, -4

In the 12 handover photos sent by the school, you always recognise the same 4 children.

### A photo isn’t proof

- **12** photos received
- **4** different children
- **420** kits reported as distributed

Two risks at once: **weak proof** (the photos don’t prove 420 handovers) and **staging** that can humiliate the children. A signed list, checked against the list of enrolled pupils, proves more, with no faces.

## fournisseur-noble
lieu: fournisseur
dimension: motivation
nuance: stated
visible: loin
position: 0, 5.4, 0

“Products suited to the local climate and habits, and the local economy at work.”

### Buying locally: the price of a kit

#### Prices at the local market
| Item | Price |
|---|---|
| Soap | €0.90 |
| Toothbrush | €0.60 |
| Toothpaste | €1.40 |
| Notebook (96 p.) | €1.80 |
| Pens (pack) | €1.50 |
| Full kit | €6.20 |

No transport, no customs, brands the families know. It’s the option nobody puts on the table at the start.

## fournisseur-scenarios
lieu: fournisseur
dimension: donnees
nuance: a question
visible: moyen
position: 0, 5.4, -4

“Ship kits or buy them locally: how much does a delivered kit cost?”

### Two scenarios, cost by cost

```graphique empile
{ "titre": "Total cost for 410 kits delivered, by cost item", "categories": [ "Collect and ship", "Buy locally" ], "segments": [ { "nom": "Purchases", "couleur": "s1", "valeurs": [ 926, 2542 ] }, { "nom": "Sorting, packing, transport", "couleur": "s2", "valeurs": [ 1668, 150 ] }, { "nom": "Port, customs, insurance", "couleur": "s3", "valeurs": [ 2080, 76 ] } ], "totaux": [ "€4,674 · €11.40 / kit", "€2,768 · €6.75 / kit" ], "note": "Ship: additional purchases €926, sorting and packing €420, transport €1,248, port €670, customs €610, insurance €800. Locally: 410 kits at €6.20, local transport €150, transfer fees €76." }
```

```formule In Excel
One row per cost item, one column per scenario
Total:          =SUM(Ship[Amount])
Cost per kit:   =[@Total] / Kits_delivered
Chart: stacked column, one bar per scenario
```

Buying locally costs almost half as much per kit. But collecting also builds engagement on campus, and that has no price in this table. That’s the final debate.

## fournisseur-prix
lieu: fournisseur
dimension: risque
nuance: the price board
visible: pres
objet: prix
position: -6, 4.6, 4

On the board, the prices have changed since word got out that a charity is going to buy 410 kits.

### When the buyer arrives, prices go up

```graphique evolution
{ "titre": "Change in prices since the purchase was announced", "items": [ { "label": "Soap", "pct": 11.1 }, { "label": "Toothbrush", "pct": 16.7 }, { "label": "Toothpaste", "pct": 14.3 }, { "label": "Notebook", "pct": 22.2 }, { "label": "Pens", "pct": 6.7 } ], "note": "The kit goes from €6.20 to €7.10 (+14.5%)." }
```

Even at €7.10, buying locally is still cheaper than shipping. But the money has to be transferred (fees, trust) and the project is less “visible” to donors: every scenario has its risks.
