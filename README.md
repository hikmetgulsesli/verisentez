# VeriSentez - Akıllı Log Analiz Paneli

Sistem yöneticilerinin ve geliştiricilerin, karmaşık sunucu loglarını yükleyip AI yardımıyla hata analizi ve performans raporu alabileceği minimalist bir web aracı.

## Tech Stack

- **Backend**: Node.js/Express
- **Frontend**: React (Vite)
- **Database**: SQLite
- **Visualization**: Chart.js
- **Infrastructure**: Docker

## Quick Start

```bash
# Start the services
docker-compose up -d

# Backend: http://localhost:3001
# Frontend: http://localhost:5173
```

## Development

### Backend
```bash
cd backend
npm install
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Testing

```bash
# Run all tests
node --test test/*.test.js

# Backend tests
cd backend && node --test test/*.test.js
```

## Project Structure

```
verisentez/
├── backend/          # Express API
├── frontend/         # React app
├── docker-compose.yml
└── README.md
```
