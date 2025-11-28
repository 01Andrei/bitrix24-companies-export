# Bitrix24 Companies Export

Простое приложение для экспорта компаний из Bitrix24 через REST API.

## 🚀 Установка и запуск

1. **Клонировать репозиторий:**
```bash
git clone https://github.com/your-username/bitrix24-companies-export.git
cd bitrix24-companies-export
```

2. **Установить зависимости:**
```bash
npm install
```

3. **Создать файл .env:**
```env
BITRIX_WEBHOOK_URL=https://your-domain.bitrix24.ru/rest/1/your-webhook-code/
PORT=3000
```

4. **Запустить приложение:**
```bash
npm start
```

5. **Открыть в браузере:** http://localhost:3000

## 📋 Функционал

- Экспорт до 10,000 компаний из Bitrix24
- Отображение в виде таблицы
- Пагинация через Bitrix24 REST API
- Простой и чистый интерфейс на Vue.js

## 🛠 Технологии

- Node.js + Express
- Vue.js 3
- Bitrix24 REST API
- Axios для HTTP запросов