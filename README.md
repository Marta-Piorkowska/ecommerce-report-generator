## Opis
Proof of Concept (PoC) dla generatora raportów e-commerce. 
System pozwala właścicielom sklepów na generowanie raportów sprzedaży, wizualizację danych i przeglądanie szczegółów zamówień. 
System wspiera różne role użytkowników i kontrolę dostępu do danych (RLS).

---

## Funkcjonalności
- Uwierzytelnianie użytkowników (JWT)
- Zarządzanie sklepami
- Generowanie raportów w oparciu o:
  - Okres czasu
  - Produkty
  - Zakres kwot
- Wizualizacja danych:
  - Wykres liniowy: ilość zamówień
  - Wykres liniowy: przychód
  - Wykres kołowy: top 5 produktów
- Tabela zamówień z rozwijanymi szczegółami (dropdown)
- Responsywny, estetyczny frontend z Material UI
- Row-Level Security (RLS) dla danych sklepu
- Filtry raportu pamiętają ostatnio wybrane wartości
- Loading tylko dla komponentów raportów i tabeli

---

## Stos technologiczny

### Backend
- Node.js + Express
- SQLite (ORM: Sequelize)
- JWT dla uwierzytelniania

### Frontend
- React
- Material UI (MUI)
- Recharts (wykresy)
- React Router

---

## Instalacja i uruchomienie

### Backend
1. Wejdź do folderu `backend`:
   ```bash
   cd backend
   -Utwórz plik .env i dodaj klucze 
    PORT=3001
    DB_STORAGE=./database.sqlite
    DB_DIALECT=sqlite
    JWT_SECRET=moj_super_tajny_klucz    
  -Uruchom migracje i zasiej dane testowe:
    npm run  run-migrate
    npm run  run-seed
  -Uruchom serwer w trybie deweloperskim:
    npm run dev

  W bazie danych dodano przykładowe dane w uproszczeniu:
  -Stworzono użytkowników i sklepy.
  -Zamówienia dla sklepów obejmują ostatnie 90 dni, z różną ilością produktów i kwotami, aby móc przetestować raporty.
  
2. Wejdź do folderu `frontend`:
   ```bash
   cd backend
   - Zainstaluj zależności:
    npm install
   - Uruchom aplikację:
    npm start
  Frontend nasłuchuje domyślnie na http://localhost:3000.

