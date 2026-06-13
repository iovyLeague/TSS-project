# Proiect TSS - Testare unitara si mutation testing pentru `validRegister`

## 1. Descrierea proiectului

Acest proiect are ca scop testarea unei functii JavaScript care valideaza datele introduse intr-un formular de inregistrare. 
Functia principala testata este `validRegister`. Aceasta primeste un obiect cu datele formularului si returneaza un rezultat de forma:

{
  valid: true / false,
  erori: { ... }
}

Daca toate campurile respecta regulile, `valid` este `true`, iar obiectul `erori` este gol. Daca cel putin o regula nu este respectata, `valid` este `false`, iar in obiectul `erori` este adaugat mesajul corespunzator.

Proiectul foloseste:

- Vitest pentru testare unitara
- Vitest Coverage V8 pentru masurarea acoperirii codului
- StrykerJS pentru mutation testing

## 2. Functia testata

Functia `validRegister` valideaza urmatoarele campuri:

- `username` | trebuie sa fie text si sa aiba minim 8 caractere 
- `parola` | trebuie sa fie text si sa aiba cel putin 10 caractere 
- `parola` | trebuie sa contina cel putin o majuscula 
- `parola` | trebuie sa contina cel putin o cifra 
- `confirmareParola` | trebuie sa fie aceeasi cu `parola` 
- `varsta` | trebuie sa fie numar intre 16 si 99 ani, inclusiv 

Exemplu de input valid:
{
  username: "ioanaden",
  parola: "Testing1299",
  confirmareParola: "Testing1299",
  varsta: 26
}

Rezultat asteptat:
{
  valid: true,
  erori: {}
}

## 3. Tehnologii folosite si frameworks

- JavaScript 
- Node.js - Runtime pentru rularea proiectului: v22.18.0 
- npm - Package manager: 10.9.3 
- Vitest - Framework de testare unitara: 4.1.7
- @vitest/coverage-v8 - Tool pentru code coverage: 4.1.7
- StrykerJS - Tool pentru mutation testing: 9.6.1

## 4. Configuratie hardware si software

Proiectul a fost rulat local, fara utilizarea unei masini virtuale.

- Dispozitiv: MacBook Pro 
- Sistem de operare: macOS 
- Terminal: Terminal macOS 
- Editor: Visual Studio Code 
- Runtime: Node.js 
- Package manager: npm 

## 5. Strategii de testare folosite

### 5.1 Testare functionala

Testarea a fost aplicata pe baza specificatiei functiei astfel ca pentru fiecare camp al formularului au fost identificate clase de valori valide si invalide.

### 5.2 Partitionare in clase de echivalenta

Prin partitionarea in clase de echivalenta, valorile de intrare au fost impartite in clase care ar trebui sa fie tratate in acelasi mod de functie. Pentru fiecare clasa a fost ales cel putin un reprezentant.

Exemple: 
| Camp | Clasa valida | Clase invalide | Teste |
- `username` | text cu minim 8 caractere | username prea scurt, username care nu este text | `ioanaden`, `ioana`, `12345678` |
- `parola` - lungime | text cu minim 10 caractere | parola prea scurta, parola care nu este text | `Testing1299`, `Test123`, `1234567890` |
- `parola` - majuscula | contine cel putin o majuscula | nu contine majuscula | `Testing1299`, `testing1299` |
- `parola` - cifra | contine cel putin o cifra | nu contine cifra | `Testing1299`, `TestingTest` |
- `confirmareParola` | la fel ca parola | diferita de parola | `Testing1299`, `Testing0000` |
- `varsta` | numar intre 16 si 99 | sub 16, peste 99, strinh | `26`, `15`, `100`, `"26"` |

### 5.3 Analiza valorilor de frontiera

Analiza valorilor de frontiera a fost folosita pentru campurile care au limite definite: `username`, `parola` si `varsta`.

| Camp | Valoare | Rezultat asteptat | Motiv |
- `username` | 7 caractere | invalid | imediat sub limita |
- `username` | 8 caractere | valid | limita minima valida |
- `parola` | 9 caractere | invalid | imediat sub limita |
- `parola` | 10 caractere | valid | limita minima valida |
- `varsta` | 15 | invalid | imediat sub limita minima |
- `varsta` | 16 | valid | limita minima valida |
- `varsta` | 99 | valid | limita maxima valida |
- `varsta` | 100 | invalid | imediat peste limita maxima |

## 6. Testare structurala

Testarea structurala a fost realizata pe baza implementarii functiei.

Deciziile din functie sunt:
D1: typeof username !== "string" || username.length < 8
D2: typeof parola !== "string" || parola.length < 10
D3: parola fara majuscula
D4: parola fara cifra
D5: parola !== confirmareParola
D6: typeof varsta !== "number" || Number.isNaN(varsta) || varsta < 16 || varsta > 99
D7: Object.keys(erori).length === 0

### 6.1 Diagrama CFG

Diagrama urmatoare reprezinta graful de flux de control al functiei `validRegister` pentru primele teste rulate. 

Diagrama se regaseste in sreenshots sub denumirea: (screenshots/Diagrama-teste-init.png)

Pentru nodul final `exista erori?`, interpretarea corecta este:

- daca exista erori, functia returneaza `valid: false`;
- daca nu exista erori, functia returneaza `valid: true`.

### 6.2 Acoperire la nivel de instructiune

Acoperirea la nivel de instructiune urmareste ca fiecare instructiune din functie sa fie executata cel putin o data. 

### 6.3 Acoperire la nivel de decizie / ramura

Pentru fiecare decizie principala, testele acopera atat cazul in care decizia este adevarata, cat si cazul in care decizia este falsa.

### 6.4 Acoperire la nivel de conditie

Unele decizii sunt conditii compuse. De exemplu: typeof varsta !== "number" || varsta < 16 || varsta > 99; Pentru aceasta decizie au fost create teste care verifica:

- varsta care nu este numar: `"26"`;
- varsta sub limita: `15`;
- varsta peste limita: `100`;
- varsta valida: `26`, `16`, `99`.

## 7. Teste unitare cu Vitest

Testele unitare sunt scrise in fisierul:

tests/validRegister.test.js

Comanda de rulare este:
npm test

Rezultale de rulare pentru teste re regasesc in fisierul screenshots. Au fost rulate 2 teste:
1. Prima rulare pentru testele initiale
2. A doua rulare cu teste incluse dupa rulare stryker
3. A treia rulare cu teste create de AI

## 8. Code coverage cu Vitest

Pentru code coverage a fost folosita configuratia din `vitest.config.js`.

Comanda folosita:
npm run coverage

Rezultatul din terminal este in sectiunea screnshots (screenshots/coverage-final);


## 9. Mutation testing cu Stryker

Mutation testing a fost realizat folosind StrykerJS. Tool-ul genereaza versiuni modificate ale codului (mutanti), si ruleaza testele pe fiecare mutant. Daca testele detecteaza diferenta dintre programul original si mutant, mutantul este omorat. Daca testele trec si pe mutant, acesta supravietuieste.

Configuratia Stryker se afla in fisierul:
stryker.conf.json

Comanda folosita:
npm run mutation

### 9.1 Prima rulare Stryker

La prima rulare Stryker, au fost folosite cele 8 teste initiale.

Rezultat:
- Mutanti testati | 60 |
- Mutanti omorati | 54 |
- Mutanti supravietuitori | 6 |
- Mutation score | 90% |

Screenshot prima rulare Strykerin fisierul screenshots: (screenshots/stryker-initial1 si screenshots/stryker-initial2)

### 9.2 Analiza mutantilor supravietuitori

Dupa prima rulare, Stryker a raportat 6 mutanti supravietuitori. Acestia au indicat faptul ca testele initiale nu verificau suficient tipurile de date si valorile de frontiera.

| Mutant | Modificare observata | De ce a supravietuit | Test suplimentar necesar 
- M1 | `typeof username !== "string"` inlocuit cu `false` | Nu exista test cu username cu alt tip de date | username numeric 
- M2 | `typeof parola !== "string"` inlocuit cu `false` | Nu exista test cu parola cu alt tip de date | parola numeric 
- M3 | `parola.length < 10` modificat in `parola.length <= 10` | Nu era testata parola cu 10 caractere | parola cu exact 10 caractere 
- M4 | `typeof varsta !== "number"` inlocuit cu `false` | Nu exista test cu varsta string | varsta `"26"` 
- M5 | `varsta < 16` modificat in `varsta <= 16` | Nu era testata varsta exacta 16 | varsta `16` 
- M6 | `varsta > 99` modificat in `varsta >= 99` | Nu era testata varsta exacta 99 | varsta `99` 

### 9.3 Diagrama analiza mutanti

Diagrama urmatoare prezinta fluxul dupa prima rulare Stryker: generarea mutantilor, rularea testelor initiale, identificarea mutantilor supravietuitori si adaugarea testelor suplimentare.
Screenshot siagrama prima rulare Strykerin in fisierul screenshots: (screenshots/Diagrama-mutanti.png)

### 9.4 Teste suplimentare adaugate

Pe baza raportului Stryker au fost adaugate teste suplimentare pentru:

- username care nu este text;
- parola care nu este text;
- parola cu exact 10 caractere;
- varsta care nu este numar;
- varsta minima valida, 16 ani;
- varsta maxima valida, 99 ani.

### 9.5 Rulare finala Stryker

Dupa adaugarea testelor suplimentare, Stryker a fost rulat din nou.
- Mutanti testati | 60 |
- Mutanti omorati | 60 |

Screenshot rulare finala in fisierul screenshots: (screenshots/stryker-mutanti.png)

## 10. Raport despre folosirea AI

In timpul realizarii proiectului a fost folosit ChatGPT 5.5 pentru generarea testelor suplimentare care nu au fost integrate de la inceput.

### 10.1 Prompt folosit

Exemplu de prompt:

I am writing a more complex function for a registration form which needs to be tested via vitest and stryker (for mutants).
the current function includes checks for: username, password, validation password and the age of the user. I have included multiple if cases which check for the following - username has at least 8 chars, the password must be at least 10 chars, it must include one uppercase letter, one number, the passwords must be the same (password and validation password) and the age of the user (older than 16 years old, included and the max age is 99 years old included as well). the current tests include: -> a valid test -> shorter password than 10 letters -> password without an uppercase letter -> password without a number -> non-matching passwords -> the username being shorter than 8 chars -> the age is under 16 and over 99 I have checked the tests with vitest and then stryker which resulted in 6 surviving mutants for different data types and limit values. 
This is the current code for the function and the tests: *insert code*
What other tests should be included apart from the above mentioned?

Raspuns: 
After your current tests, I would add targeted tests, not many random ones. The most useful missing areas are:
1.	missing fields 
2.	boundary values for username 
3.	confirmation password missing / wrong type 
4.	invalid numeric edge cases for age 
5.	multiple errors at the same time 
6.	default empty object case

### 10.2 Comparatie intre suita proprie si suita generata cu AI

Testele scrise manual au fost concentrate pe cerintele proiectului si pe strategiile de testare din curs spre deosebire de testele sugerate de AI care au inclus o serie de teste extinse care include si edge cases precum: formular fara username, formular fara parola, formular fara varsta, varsta: NaN si formular complet gol. 
Testele generate cu ajutorul AI au fost utile pentru construirea unei suite complete si mult mai complexe de testare.

## 17. Bibliografie

1. Materiale curs 
2. Vitest Documentation: 
https://vitest.dev/guide/#adding-vitest-to-your-project
https://vitest.dev/guide/learn/writing-tests.html#grouping-tests-with-describe
https://vitest.dev/config/coverage.html
3. StrykerJS Documentation:
https://stryker-mutator.io/docs/stryker-js/config-file/
https://stryker-mutator.io/docs/stryker-js/vitest-runner/
4. diagrams.net: https://app.diagrams.net/
