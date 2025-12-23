# BlueTech
Bacheloroppgave for studenter ved USN


## 1. Introduksjon

BlueTech er et fiktivt selskap med virksomhet innen to hovedområdet:

- Produksjon og salg av varer (Fabrikker)
- Produksjon og salg av energi (Kraftverk)

Selskapet har som mål å balansere miljøhensyn og lønnsomhet.

Alle fabrikkene og kraftverkene befinner seg på følgende koordinater:
Lat: 59.097656
Lon: 9.673696

## 2. Fabrikker
BlueTech har 3 fabrikker som produserer hvert sitt sluttprodukt i et gitt produksjonsintervall.
Ved hvert produksjonsintervall må de produserte produktene enten selges, lagres eller en kombinasjon av disse to.
Dersom de produserte varene ikke selges/lagres for hvert produksjonsintervall, er de å anse som tapt.

- Produksjonsfrekvensen kan justeres for hver av fabrikkene.
- Fabrikkene kan stoppes og startes.
- Fabrikkene kan kjøpe energi fra markedet eller bruke energi produsert av selskapets egne kraftverk.
- Salgsprisen på et produkt kan justeres for å sørge for fortsatt margin ved svingninger i material- og energipriser. 
*Merk at økte priser kan påvirke etterspørselen til et produkt og dermed gjøre det vanskeligere å selge.*

### 2.1 BlueTech Aluminum Can Factory
BlueTech Aluminum Can Factory produserer aluminiumsbokser til drikkevareindustrien, mer spesifikt bokser i størrelsen 330ml.
Kostnadene knyttet til produksjon av en aluminiumsboks er **aluminium** og **energi**.

| Produkt    | Maksimal produksjonskapasitet / time | Materialkostnad / enhet (kg) | Energikostnad / enhet (kWh) | Lagerkapasitet
| -------- | ------- | --- | --- | --- |
| Aluminiumsboks (330ml)  | 5000    | 0.020 | 0.25| 60000|


### 2.2 BlueTech Plywood Factory
BlueTech Plywood Factory produserer sponplater til byggevareindustrien, mer spesifikt plater i størrelsen 2.44m × 1.22m × 0.018m (L x H x B).
Kostnadene knyttet til produksjon av en sponplate er **trevirke** og **energi**.


| Produkt    | Maksimal produksjonskapasitet / time | Materialkostnad / enhet (kg) | Energikostnad / enhet (kWh) | Lagerkapasitet
| -------- | ------- | --- | --- | --- |
| Sponplate (2.44m × 1.22m × 0.018m)  | 200    | 36.0 | 25.0| 2400|

### 2.3 BlueTech Catalytic Converter Factory
BlueTech Catalytic Converter  Factory produserer katalytiske omformere til bilindustrien, mer spesifikt palladium-baserte omformere.
Kostnadene knyttet til produksjon av en katalytisk omformer er **palladium** og **energi**.


| Produkt    | Maksimal produksjonskapasitet / time | Materialkostnad / enhet (kg) | Energikostnad / enhet (kWh) | Lagerkapasitet
| -------- | ------- | --- | --- | --- |
| Katalytisk omformer (palladium)  | 40    | 0.005 | 150 | 480|


## 3. Kraftverk
BlueTech har 3 kraftverk som produserer både grønn og skitten energi i et gitt produksjonsintervall.
Ved hvert produksjonsintervall må den produserte energien enten selges, lagres eller en kombinasjon av disse to.
Dersom den produserte energien ikke selges/lagres for hvert produksjonsintervall, er den å anse som tapt.

- Produksjonsfrekvensen kan justeres for kullkraftverket
- Kraftverkene kan stoppes og startes
- Salgsprisen for energi styres av markedet.

### 3.1 BlueTech Solar
BlueTech Solar er en solpark bestående av 8000 Mono-SI paneler med flateareal på 5m² per panel. Disse panelene har en effektivitetsgrad på 20%.


| Produkt    |  Lagerkapasitet
| -------- | ------- | 
| Elektrisitet (kWh) | 100000 (delt på alle kraftverk) |


### 3.2 BlueTech Wind

BlueTech Wind er en vindpark bestående av 20 horisontal-aksede vindturbiner med rotorbladlengde på 80 meter.

| Produkt    |  Lagerkapasitet
| -------- | ------- | 
| Elektrisitet (kWh) | 100000 (delt på alle kraftverk) |


### 3.3 Kullkraftverk
BlueTech Coal er et kullkraftverk med en maksimal produksjonskapasitet på 8000 kWh.
Kostnadene knyttet til produksjon av energi basert på kull er **kull**.

| Produkt    | Maksimal produksjonskapasitet / time | Materialkostnad / enhet (kg) | Lagerkapasitet
| -------- | ------- | --- | --- |
| Elektrisitet (kWh) | 8000   | 0.5 | 100000 (delt på alle kraftverk)|


## 4. Lager

Hvert av produktene som produserer ved BlueTech har sitt eget lager. Dette gjelder også for energiproduksjonen, som lagres på batterier.

- Lagrede produkter kan selges direkte fra lager. De selges da til produktets nåværende salgspris.
- Lagring av produkter har en kostnad på 1‰ av produktets produksjonskostnad per enhet per påbegynte time. 
**Eksempel**: Dersom et produkt kostet 100 kroner å produsere *(materialkostnad + energikostnad)* ved produksjonstidspunktet, vil kostnaden for å lagre dette produktet være 10 øre per påbegynte time. Denne kostnaden tilfaller når produktet selges fra lager. 
- Lagret energi kan benyttes som energikilde av BlueTech sine fabrikker.
- Energi har ingen kostnad tilknyttet lagring.


## 5 API og data
BlueTech har et tilgjengelig API som tilbyr uthenting og oppdatering av data om fabrikker, kraftverk, produkter og lager. 
I tillegg finnes endepunkter for henting av produksjonsdata, samt salg og lagring av produserte varer.

### 5.1 API-nøkkel
For å få tilgang til data via BlueTech API, må en API-nøkkel inkluderes som en Header-verdi i alle HTTP-forespørsler.
| Header Name    | Value| 
| -------- | ------- | 
| ApiKey | *Nøkkel tildeles ved oppstart og må IKKE deles*  

### 5.2 Swagger
Det er tilgjengeliggjort et Swagger-grensesnitt som API-dokumentasjon. Dette kan nåes på følgende URL:
https://bluetech-webapi.azurewebsites.net/swagger


