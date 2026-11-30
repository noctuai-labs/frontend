# NCT Standalone Frontend

Aplikacja Standalone
This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Uruchomienie lokalne

### Wymagania

- Zainstalowane:
  - NodeJS (^12.22.0 || ^14.17.0 || >=16.0.0)
  - Yarn

### Uruchamianie

```
yarn (instaluje zależności)
yarn start
```

Aplikacja w trybie deweloperskim będzie dostępna na [http://localhost:3000](http://localhost:3000).

## Budowanie

```
yarn build
```

Buduje produkcyjną wersję aplikacji w folderze `build`. Build jest zminifiowany.

## Formatowanie kodu

Automatyczne formatowanie kodu za pomocą `Prettier`

```
yarn prettier:fix
```

## Sprawdzanie składni

Za pomocą lintera - `ESLint`

```
yarn lint
```

## Uruchamianie testów

Biblioteki wykorzystanie do testów - `Jest`, `React Testing Library`.

```
yarn test
```

## Pre-commit hooks

Narzędzia - `Husky`, `Lint staged`

Projekt posiada skonfigurowane pre-commit hooks, które uruchamiają Prettier, ESLint i testy przed wykonaniem commita. Prettier automatycznie formatuje kod. W przypadku błędów składni lub błędów w testach commit się nie wykona.

## `yarn eject`

Eject Create React App - tej operacji nie można odwrócić. Po tej operacji zarządzanie wszystkimi zależnościami aplikacji i jej konfiguracją będzie się odbywać ręcznie.

## Licencja

Kod projektu można wykorzystywać w badaniach i komercyjnie na warunkach [GNU Affero General Public License w wersji 3](LICENSE) (`AGPL-3.0-only`). Oferujemy również osobną licencję Enterprise na wykorzystanie naszego kodu w zamkniętych produktach i usługach. Komponenty zewnętrzne zachowują własne licencje.
