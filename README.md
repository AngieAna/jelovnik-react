# 🍽️ Jelovnik – React frontend

React aplikacija za prikaz i uređivanje jelovnika. Podaci se ne čuvaju u samoj aplikaciji, već se preuzimaju sa REST API-ja napisanog u Node.js-u i Express-u, koji ih čuva u PostgreSQL bazi.

🔗 Backend (Express API): [node-express-jelovnik](https://github.com/AngieAna/node-express-jelovnik)

## Šta aplikacija radi

Aplikacija podržava kompletan CRUD nad jelima:

- prikazuje listu jela sa servera (GET)
- dodaje novo jelo preko forme (POST)
- menja postojeće jelo klikom na „Izmeni” i „Sačuvaj” (PUT)
- briše jelo klikom na dugme „Obriši” (DELETE)
- klikom na naziv jela otvara stranicu sa detaljima tog jela
- prikazuje jasne poruke o greškama na osnovu HTTP status koda

## Poruke o greškama

| Situacija | Status | Poruka |
|---|---|---|
| neispravni podaci | 400 | poruka sa servera (npr. „Cena mora biti broj veći od 0”) |
| jelo ne postoji | 404 | Jelo nije pronađeno |
| greška na serveru | 500 | Došlo je do greške na serveru |
| server ne radi | 502+ / bez odgovora | Server nije dostupan |

## Tehnologije

- React (Vite)
- React Router
- JavaScript, JSX
- `useState`, `useEffect`, `useParams`, `fetch`
- Vite proxy za povezivanje sa Express serverom

## Pokretanje

Potrebno je pokrenuti **oba servera**, svaki u svom terminalu.

**1. Backend (port 5000)**: uputstvo za bazu i pokretanje je u README-u backend projekta.

**2. Frontend (port 5173)**

```
cd jelovnik-react
npm install
npm run dev
```

Zatim otvoriti u browseru:

```
http://localhost:5173/
```

## Stranice

| Adresa | Stranica |
|---|---|
| `/` | lista jela i forma za dodavanje |
| `/jelo/:id` | detalji jednog jela |
| bilo koja druga | 404 – stranica ne postoji |

## Kako su povezani frontend i backend

U `vite.config.js` je podešen proxy: svaki zahtev koji počinje sa `/api` prosleđuje se na `http://localhost:5000`. Zbog toga se u kodu koristi kratka adresa `fetch('/api/menu')`.

## Struktura

```
src/
├── pages/
│   ├── MenuPage.jsx       lista jela, forma i komunikacija sa API-jem
│   └── MenuItemPage.jsx   detalji jednog jela
├── components/
│   └── MenuItem.jsx       prikaz jednog jela, link, izmena i brisanje
├── utils/
│   └── errorMessage.js    poruka za korisnika na osnovu status koda
├── App.jsx                rute (React Router)
├── main.jsx               ulazna tačka, BrowserRouter
└── index.css              stilovi
```

## Naučeno

- pravljenje React projekta pomoću Vite-a
- komponente, JSX i props (uključujući slanje funkcije kao propsa)
- state (`useState`) i učitavanje podataka (`useEffect` + `fetch`)
- kontrolisana polja forme i uslovni prikaz
- slanje POST, PUT i DELETE zahteva iz Reacta
- React Router: rute, `Link`, `useParams`, 404 stranica
- obrada grešaka sa `try...catch` i porukama po status kodu
- podešavanje proxy-ja u Vite-u

## Sledeći koraci

- prelazak na TypeScript
- prijava korisnika i uloge (admin / običan korisnik)

## Autor

Ana Tanasijević