# BlueTech – Digitalisering av produksjon og energiforvaltning

Bacheloroppgave ved Universitetet i Sørøst-Norge (USN), gjennomført i samarbeid med Bouvet.
<img width="1901" height="889" alt="image" src="https://github.com/user-attachments/assets/c9a5f72a-c564-4554-8d02-eaa593a46e3d" />


## Om prosjektet

BlueTech er et system for å digitalisere håndtering av produksjons- og energidata.

I dagens situasjon blir mye informasjon behandlet manuelt. Produksjonsrapporter kommer ofte i etterkant, og ansatte må bruke tid på å:

- selge eller lagre ferdigproduserte varer
- analysere resultatene fra dagen før
- planlegge neste produksjonsdag

Målet med prosjektet er å gjøre denne prosessen digital og mer løpende, slik at beslutninger kan tas per produksjonsbatch i stedet for i etterkant.

Dette skal bidra til å:

- øke lønnsomheten
- redusere unødvendig lagring
- frigjøre tid for operatører og ledelse
- gi bedre beslutningsgrunnlag gjennom historiske data og rapporter

<img width="1905" height="913" alt="image" src="https://github.com/user-attachments/assets/59479816-3e39-4230-8190-9eefb604f22c" />


## Funksjonalitet

Løsningen støtter blant annet:

- visning av detaljer om fabrikker og kraftverk
- visning av produksjonsresultater i sanntid og historisk
- visning av finansielle resultater i sanntid og historisk
- generering av rapporter for produksjon og økonomi
- manuell styring av produksjonsparametere
- post-produksjonsoperasjoner som:
  - salg
  - lagring
  - salg fra lager

På sikt kan systemet utvides med mer automatiserte beslutninger.

## Tilgang og roller

Systemet bruker autentisering og rollebasert tilgang.

### Operator

En operator kan:

- se produksjonsdata for fabrikker og kraftverk
- slå fabrikker og kraftverk av og på
- justere produksjonsrater
- velge energikilde
- sette produksjonskapasitet for kullkraftverk

Alle handlinger skal loggføres i et audit-logg-system.

### Supervisor

En supervisor har alle rettigheter som operator, og kan i tillegg:

- sette salgspris
- selge produkter direkte fra produksjon
- lagre produkter
- selge produkter fra lager

Alle handlinger logges med bruker og tidspunkt.

### Manager

En manager har tilgang til:

- all historisk produksjonsdata
- all finansiell data
- rapportgenerering per fabrikk og kraftverk
- administrasjon av brukere og roller

## Støttede enheter

Systemet er laget for å fungere på:

- datamaskin
- nettbrett
- mobil

Dette gjør det mulig å bruke løsningen både på kontor og ute i fabrikk eller kraftverk.

## Systembeskrivelse

BlueTech er et fiktivt selskap med to hovedområder:

- produksjon og salg av varer gjennom fabrikker
- produksjon og salg av energi gjennom kraftverk

Alle lokasjoner befinner seg på:

- Latitude: 59.097656
- Longitude: 9.673696

## Fabrikker

### Aluminum Can Factory

| Produkt | Maks kapasitet per time | Materiale (kg) | Energi (kWh) | Lager |
|---|---:|---:|---:|---:|
| Aluminiumsboks (330 ml) | 5000 | 0.020 | 0.25 | 60000 |

### Plywood Factory

| Produkt | Maks kapasitet per time | Materiale (kg) | Energi (kWh) | Lager |
|---|---:|---:|---:|---:|
| Sponplate | 200 | 36.0 | 25.0 | 2400 |

### Catalytic Converter Factory

| Produkt | Maks kapasitet per time | Materiale (kg) | Energi (kWh) | Lager |
|---|---:|---:|---:|---:|
| Katalytisk omformer | 40 | 0.005 | 150 | 480 |

## Kraftverk

### Solar Plant

- 8000 solpaneler
- 5 m² per panel
- 20 % effektivitet

### Wind Plant

- 20 vindturbiner
- rotorblad på 80 meter

### Coal Power Plant

| Produkt | Maks kapasitet per time | Materiale (kg) | Lager |
|---|---:|---:|---:|
| Elektrisitet (kWh) | 8000 | 0.5 | 100000 |

## Lager

- alle produkter har eget lager
- energi lagres i batterier
- lagerkostnad er 1 ‰ av produksjonskostnad per time
- energi har ingen lagringskostnad
- lagrede varer kan selges til gjeldende pris

## API

BlueTech tilbyr et REST-API for tilgang til:

- fabrikker
- kraftverk
- produkter
- lager
- produksjonsdata
- salg og lagring

### API-nøkkel

Alle forespørsler må inneholde API-nøkkel i header:

| Header | Verdi |
|---|---|
| ApiKey | Tildeles ved oppstart og må ikke deles |

### Swagger

API-dokumentasjon er tilgjengelig her:

`https://bluetech-webapi.azurewebsites.net/swagger`

## Prosjektkontekst

Prosjektet er utviklet som en bacheloroppgave ved Universitetet i Sørøst-Norge, i samarbeid med Bouvet.

Arbeidet har hatt særlig fokus på:

- systemdesign
- rollebasert tilgang
- datadrevne beslutninger
- digitalisering av industrielle prosesser
