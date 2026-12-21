# 🍽️ Jelovnik – React frontend

React aplikacija za prikaz i uređivanje jelovnika. Podaci se ne čuvaju u samoj aplikaciji, već se preuzimaju sa REST API-ja napisanog u Node.js-u i Express-u.

🔗 Backend (Express API): [node-express-jelovnik](https://github.com/AngieAna/node-express-jelovnik)

## Šta aplikacija radi

Aplikacija podržava kompletan CRUD nad jelima:

- prikazuje listu jela sa servera (GET)
- dodaje novo jelo preko forme (POST)
- menja postojeće jelo klikom na „Izmeni” i „Sačuvaj” (PUT)
- briše jelo klikom na dugme „Obriši” (DELETE)
- prikazuje poruke o uspehu i greškama koje vraća server (npr. „Naziv jela je obavezan”)

## Tehnologije

- React (Vite)
- JavaScript, JSX
- `useState`, `useEffect`, `fetch`
- Vite proxy za povezivanje sa Express serverom

## Pokretanje

Potrebno je pokrenuti **oba servera**, svaki u svom terminalu.

**1. Backend (port 5000)**

```
cd node-express-jelovnik
npm install
npm run dev
```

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

## Kako su povezani frontend i backend

U `vite.config.js` je podešen proxy: svaki zahtev koji počinje sa `/api` prosleđuje se na `http://localhost:5000`. Zbog toga se u kodu koristi kratka adresa `fetch('/api/menu')`.

## Struktura

```
src/
├── components/
│   └── MenuItem.jsx   prikaz jednog jela, izmena i brisanje
├── App.jsx            lista jela, forma i komunikacija sa API-jem
├── main.jsx           ulazna tačka aplikacije
└── index.css, App.css stilovi
```

## Naučeno

- pravljenje React projekta pomoću Vite-a
- komponente, JSX i props (uključujući slanje funkcije kao propsa)
- state (`useState`) i učitavanje podataka (`useEffect` + `fetch`)
- kontrolisana polja forme
- uslovni prikaz (npr. režim izmene jela)
- slanje POST, PUT i DELETE zahteva iz Reacta
- podešavanje proxy-ja u Vite-u

## Sledeći koraci

- PostgreSQL baza umesto podataka u memoriji
- prijava korisnika i uloge (admin / običan korisnik)
- uređivanje izgleda (CSS)

## Autor

Ana Tanasijević · praksa u Ingsoftware-u