# Архитектура games.filatech.ru — мультиигровая платформа

## Контекст

Платформа для хостинга нескольких мини-игр (веб + опциональные мобильные приложения). Первая игра — Scuba Diver (HTML/CSS/JS).

## Утверждённые решения

- **Плоские URL:** `/scuba-diver/` (без `/web/`)
- **Отдельный репозиторий на каждую игру + портал**
- **Все репозитории хранятся в:** `~/Documents/antigravity-projects/games/`

## 1. Репозитории для мобильных приложений

**Принцип: один репозиторий на одну кодовую базу, не на платформу.**
Для HTML/CSS/JS игр (как Scuba Diver): один репозиторий, веб-игра в корне, мобильная обёртка Capacitor/TWA — в папке `mobile/`.
```
FilatovDm/scuba-diver
  index.html (и другие файлы веба)
  mobile/
    android/
    ios/
    capacitor.config.ts
```
Три отдельные нативные кодовые базы для мини-игр не рекомендуются.

## 2. Группировка репозиториев на GitHub

Для организации репозиториев без создания GitHub Organization используется GitHub Topics и индекс в README портала.
- Всем игровым репозиториям добавляется топик: `filatech-games`
- В `games-portal/README.md` ведётся список игр.

## 3. Документация и AGENTS.md

- `games-portal/docs/architecture.md`: единственный источник правды по архитектуре (этот файл).
- `AGENTS.md` в каждой игре: лёгкий, только специфика игры + ссылка на эту архитектуру.
- `AGENTS.md` в корне `~/Documents/antigravity-projects/games/`: локальный навигатор для AI (не в git).

## 4. Итоговая структура (полная картина)

### Локально

```
~/Documents/antigravity-projects/games/
  AGENTS.md                          # Локальный навигатор (не в git)
  games-portal/                      # git → FilatovDm/games-portal
    AGENTS.md
    docs/
      architecture.md                # Единый источник правды
    index.html
    assets/
    games.json
  scuba-diver/                       # git → FilatovDm/scuba-diver
    AGENTS.md
    index.html
    ...
```

### На сервере (Nunki: 130.49.146.188)

```
/var/www/games.filatech.ru/
  portal/                     # ← из games-portal
    index.html
    assets/
    games.json
  games/
    scuba-diver/               # ← из scuba-diver (веб-билд)
  downloads/                   # ← APK/IPA, загружаются отдельно
```

### URL

```
games.filatech.ru/                   → portal/index.html
games.filatech.ru/scuba-diver/       → games/scuba-diver/index.html
games.filatech.ru/downloads/...      → downloads/...
```
