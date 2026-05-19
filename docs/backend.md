# 🖥️ Solar Panel Analytics System - Backend Dokümantasyonu

> **Proje Adı:** Solar Panel Analytics System  
> **Framework:** FastAPI (Python)  
> **Veritabanı:** MongoDB (Motor async driver)  
> **Versiyon:** 1.0.0  
> **Son Güncelleme:** Aralık 2025

---

## 📋 İçindekiler

1. [Proje Amacı ve Kapsamı](#-proje-amacı-ve-kapsamı)
2. [Teknoloji Yığını](#-teknoloji-yığını)
3. [Mimari Yapı](#-mimari-yapı)
4. [Dosya ve Klasör Yapısı](#-dosya-ve-klasör-yapısı)
5. [Bağımlılıklar](#-bağımlılıklar)
6. [Konfigürasyon](#-konfigürasyon)
7. [Veritabanı Şeması](#-veritabanı-şeması)
8. [API Endpoint'leri](#-api-endpointleri)
9. [Servis Katmanı](#-servis-katmanı)
10. [Zamanlanmış Görevler](#-zamanlanmış-görevler)
11. [Dış Servis Entegrasyonları](#-dış-servis-entegrasyonları)
12. [Geliştirme Aşamaları](#-geliştirme-aşamaları)
13. [Kurulum ve Çalıştırma](#-kurulum-ve-çalıştırma)
14. [API Kullanım Örnekleri](#-api-kullanım-örnekleri)
15. [Gelecek Planları](#-gelecek-planları)

---

## 🎯 Proje Amacı ve Kapsamı

### Amaç

Bu backend sistemi, ESP cihazlarından gelen solar panel verilerini toplamak, analiz etmek, tahminler üretmek ve akıllı uyarılar oluşturmak için tasarlanmış üretime hazır bir FastAPI uygulamasıdır.

### Kapsam

#### Veri Alımı

- ESP cihazlarından her 3-4 saniyede voltaj ölçümü
- Otomatik veri doğrulama ve MongoDB'ye kayıt
- Aktif ESP polling desteği

#### Analitik

- Anlık panel durumu hesaplama
- Saatlik, günlük, haftalık, aylık, yıllık istatistikler
- Yıl içi gün ve ay içi gün bazlı desenler
- Dönem karşılaştırma

#### Tahmin

- Saatlik voltaj tahminleri
- Hava durumu bazlı ayarlamalar
- Mevsimsel desenlere dayalı tahminler

#### Uyarılar

- Panel temizlik önerileri
- Anomali tespiti
- Gerçek zamanlı WebSocket bildirimleri

#### AI Entegrasyonu

- Gemini 2.0 Flash ile akıllı öneriler
- Doğal dil soru-cevap
- Bağlamsal veri analizi

---

## 🛠️ Teknoloji Yığını

### Core Framework

| Teknoloji | Versiyon | Açıklama                        |
| --------- | -------- | ------------------------------- |
| Python    | 3.11+    | Programlama dili                |
| FastAPI   | ≥0.104.0 | Modern async web framework      |
| Uvicorn   | ≥0.24.0  | ASGI server                     |
| Pydantic  | ≥2.5.0   | Veri doğrulama ve serialization |

### Veritabanı

| Teknoloji | Versiyon | Açıklama             |
| --------- | -------- | -------------------- |
| MongoDB   | 6.0+     | NoSQL veritabanı     |
| Motor     | ≥3.3.0   | Async MongoDB driver |

### İstatistik ve Bilimsel Hesaplama

| Paket | Versiyon | Kullanım              |
| ----- | -------- | --------------------- |
| NumPy | ≥1.24.0  | Sayısal hesaplamalar  |
| SciPy | ≥1.11.0  | Bilimsel hesaplamalar |

### Arka Plan Görevleri

| Paket       | Versiyon | Kullanım          |
| ----------- | -------- | ----------------- |
| APScheduler | ≥3.10.0  | Görev zamanlayıcı |

### Harici API'ler

| Paket      | Versiyon | Kullanım          |
| ---------- | -------- | ----------------- |
| httpx      | ≥0.25.0  | Async HTTP client |
| websockets | ≥12.0    | WebSocket desteği |

### Konfigürasyon

| Paket             | Versiyon | Kullanım           |
| ----------------- | -------- | ------------------ |
| pydantic-settings | ≥2.1.0   | Ortam değişkenleri |
| python-dotenv     | ≥1.0.0   | .env dosya okuma   |

---

## 🏗️ Mimari Yapı

### Katmanlı Mimari (Layered Architecture)

```
┌─────────────────────────────────────────────────────────────────┐
│                        API Layer (Routers)                      │
│  ┌─────────┐ ┌──────────┐ ┌──────────┐ ┌────────┐ ┌──────────┐ │
│  │ Ingest  │ │Analytics │ │ Forecast │ │ Alerts │ │    AI    │ │
│  └─────────┘ └──────────┘ └──────────┘ └────────┘ └──────────┘ │
├─────────────────────────────────────────────────────────────────┤
│                     Service Layer (Business Logic)              │
│  ┌─────────────────┐ ┌─────────────────┐ ┌─────────────────────┐│
│  │   Aggregation   │ │  Forecast       │ │     Alert           ││
│  │   Service       │ │  Engine         │ │     Engine          ││
│  └─────────────────┘ └─────────────────┘ └─────────────────────┘│
│  ┌─────────────────┐ ┌─────────────────┐                        │
│  │    Weather      │ │     Gemini      │                        │
│  │    Service      │ │     Service     │                        │
│  └─────────────────┘ └─────────────────┘                        │
├─────────────────────────────────────────────────────────────────┤
│                      Data Access Layer                          │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │                    MongoDB (Motor)                          ││
│  └─────────────────────────────────────────────────────────────┘│
├─────────────────────────────────────────────────────────────────┤
│                      Models Layer (Pydantic)                    │
│  ┌───────────┐ ┌───────────┐ ┌───────────┐ ┌───────────────────┐│
│  │ ESP Data  │ │   Stats   │ │  Weather  │ │    Responses      ││
│  └───────────┘ └───────────┘ └───────────┘ └───────────────────┘│
├─────────────────────────────────────────────────────────────────┤
│                     Background Tasks (Scheduler)                │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │  Hourly Agg │ Daily Agg │ Weather │ Forecast │ Alert Check │ │
│  └────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

### Tasarım Prensipleri

#### 1. Async First

- Tüm I/O işlemleri asenkron
- Motor (async MongoDB driver) kullanımı
- httpx ile async HTTP istekleri

#### 2. Dependency Injection

- FastAPI'nin native DI sistemi
- Singleton servis instance'ları
- LRU cache ile konfigürasyon

#### 3. Single Responsibility

- Her router tek bir domain
- Her servis tek bir iş mantığı
- Modeller yalnızca veri yapısı

#### 4. Error Handling

- Global exception handler'lar
- Pydantic validation errors
- Graceful degradation

---

## 📁 Dosya ve Klasör Yapısı

```
solarpanel/
├── 📄 .env                      # Ortam değişkenleri
├── 📄 .env.example              # Örnek ortam değişkenleri
├── 📄 requirements.txt          # Python bağımlılıkları
├── 📄 README.md                 # Proje README
├── 📄 API_DOCS.md               # API dokümantasyonu
├── 📄 seed_data.py              # Veritabanı seed script
│
└── 📁 app/                      # Ana uygulama dizini
    │
    ├── 📄 __init__.py           # Package init
    ├── 📄 main.py               # FastAPI uygulama giriş noktası
    ├── 📄 config.py             # Konfigürasyon yönetimi
    │
    ├── 📁 api/                  # API Router'ları
    │   ├── 📄 __init__.py       # Router exports
    │   ├── 📄 ingest.py         # Veri alım endpoint'leri
    │   ├── 📄 analytics.py      # Analitik endpoint'leri
    │   ├── 📄 forecast.py       # Tahmin endpoint'leri
    │   ├── 📄 alerts.py         # Uyarı endpoint'leri
    │   └── 📄 ai_router.py      # AI endpoint'leri
    │
    ├── 📁 db/                   # Veritabanı katmanı
    │   ├── 📄 __init__.py
    │   └── 📄 mongodb.py        # MongoDB bağlantı yönetimi
    │
    ├── 📁 models/               # Pydantic modelleri
    │   ├── 📄 __init__.py       # Model exports
    │   ├── 📄 esp_data.py       # ESP veri modelleri
    │   ├── 📄 stats.py          # İstatistik modelleri
    │   ├── 📄 weather.py        # Hava durumu modelleri
    │   └── 📄 responses.py      # API response modelleri
    │
    ├── 📁 services/             # İş mantığı servisleri
    │   ├── 📄 __init__.py       # Service exports
    │   ├── 📄 aggregation_service.py  # İstatistik hesaplama
    │   ├── 📄 forecast_engine.py      # Tahmin motoru
    │   ├── 📄 alert_engine.py         # Uyarı motoru
    │   ├── 📄 weather_service.py      # Hava durumu servisi
    │   └── 📄 gemini_service.py       # Gemini AI servisi
    │
    └── 📁 tasks/                # Arka plan görevleri
        ├── 📄 __init__.py
        └── 📄 scheduler.py      # APScheduler yapılandırması
```

---

## 📦 Bağımlılıklar

### requirements.txt

```txt
# Core Framework
fastapi>=0.104.0
uvicorn[standard]>=0.24.0
pydantic>=2.5.0
pydantic-settings>=2.1.0

# Database
motor>=3.3.0

# Configuration
python-dotenv>=1.0.0

# HTTP Client
httpx>=0.25.0

# Background Tasks
apscheduler>=3.10.0

# Scientific Computing
numpy>=1.24.0
scipy>=1.11.0

# WebSocket
websockets>=12.0
```

### Bağımlılık Açıklamaları

| Bağımlılık    | Amaç                  | Kategori      |
| ------------- | --------------------- | ------------- |
| `fastapi`     | Web framework         | Core          |
| `uvicorn`     | ASGI server           | Core          |
| `pydantic`    | Veri doğrulama        | Validation    |
| `motor`       | Async MongoDB driver  | Database      |
| `httpx`       | Async HTTP client     | Networking    |
| `apscheduler` | Görev zamanlama       | Scheduling    |
| `numpy`       | Sayısal hesaplamalar  | Analytics     |
| `scipy`       | Bilimsel hesaplamalar | Analytics     |
| `websockets`  | Real-time iletişim    | Communication |

---

## ⚙️ Konfigürasyon

### Ortam Değişkenleri (.env)

```env
# MongoDB Bağlantısı
MONGODB_URI=mongodb+srv://<user>:<password>@cluster0.mongodb.net/
DATABASE_NAME=solarpanel_analytics

# Hava Durumu API (Open-Meteo - API key gerektirmez)
WEATHER_API_BASE_URL=https://api.open-meteo.com/v1

# Panel Konumu (varsayılan: İstanbul)
PANEL_LATITUDE=41.0082
PANEL_LONGITUDE=28.9784

# Uyarı Eşikleri
VOLTAGE_THRESHOLD_RATIO=0.75
ALERT_PERSISTENCE_MINUTES=30

# Server Konfigürasyonu
HOST=0.0.0.0
PORT=8000
DEBUG=true

# ESP Cihazı Veri Kaynağı
ESP_DATA_URL=http://<esp-ip>/data
ESP_POLL_INTERVAL_SECONDS=4

# Gemini AI API
GEMINI_API_KEY=<your-api-key>
```

### Settings Modeli

```python
# app/config.py

class Settings(BaseSettings):
    """Application settings loaded from environment variables."""

    # MongoDB
    mongodb_uri: str = "mongodb://localhost:27017"
    database_name: str = "solarpanel_analytics"

    # Weather API
    weather_api_base_url: str = "https://api.open-meteo.com/v1"

    # Panel Location
    panel_latitude: float = 41.6350
    panel_longitude: float = 32.3375

    # Alert Configuration
    voltage_threshold_ratio: float = 0.75
    alert_persistence_minutes: int = 30

    # Server
    host: str = "0.0.0.0"
    port: int = 8000
    debug: bool = True

    # ESP Device
    esp_data_url: Optional[str] = None
    esp_poll_interval_seconds: int = 4

    # Gemini AI
    gemini_api_key: Optional[str] = None

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"
        extra = "ignore"
```

---

## 📊 Veritabanı Şeması

### MongoDB Collections

```
solarpanel_analytics/
├── 📁 measurements           # Ham voltaj ölçümleri
├── 📁 hourly_stats           # Saatlik istatistikler
├── 📁 daily_stats            # Günlük istatistikler
├── 📁 weekly_stats           # Haftalık istatistikler
├── 📁 monthly_stats          # Aylık istatistikler
├── 📁 yearly_stats           # Yıllık istatistikler
├── 📁 monthly_day_stats      # Ay içi günlük bazlı
├── 📁 yearly_day_stats       # Yıl içi gün bazlı
├── 📁 alerts                 # Uyarılar
├── 📁 weather_data           # Hava durumu verileri
└── 📁 forecasts              # Tahmin verileri
```

### Collection Şemaları

#### measurements

```json
{
  "_id": ObjectId,
  "device_id": "ESP001",
  "timestamp": ISODate("2025-12-25T14:32:21Z"),
  "voltage": 18.4,
  "created_at": ISODate("2025-12-25T14:32:21Z")
}
```

#### hourly_stats

```json
{
  "_id": ObjectId,
  "device_id": "ESP001",
  "hour_start": ISODate("2025-12-25T14:00:00Z"),
  "hour": 14,
  "avg_voltage": 17.2,
  "max_voltage": 18.9,
  "min_voltage": 15.1,
  "median_voltage": 17.0,
  "std_deviation": 1.2,
  "variance": 1.44,
  "trend": 0.05,
  "avg_power_watts": 111.8,
  "energy_wh": 111.8,
  "measurement_count": 1200,
  "updated_at": ISODate
}
```

#### daily_stats

```json
{
  "_id": ObjectId,
  "device_id": "ESP001",
  "date": ISODate("2025-12-25T00:00:00Z"),
  "day": 25,
  "month": 12,
  "year": 2025,
  "avg_voltage": 12.5,
  "max_voltage": 19.2,
  "min_voltage": 0,
  "avg_power_watts": 81.25,
  "total_energy_wh": 975.0,
  "production_hours": 12,
  "hourly_distribution": [0, 0, 0, 0, 0, 0, 2.1, 8.5, ...], // 24 değer
  "updated_at": ISODate
}
```

#### monthly_stats

```json
{
  "_id": ObjectId,
  "device_id": "ESP001",
  "year": 2025,
  "month": 12,
  "avg_voltage": 10.2,
  "max_voltage": 19.5,
  "min_voltage": 0,
  "total_energy_wh": 29250.0,
  "total_production_hours": 285,
  "daily_distribution": [8.5, 9.2, 10.1, ...], // 31 değer
  "updated_at": ISODate
}
```

#### yearly_stats

```json
{
  "_id": ObjectId,
  "device_id": "ESP001",
  "year": 2025,
  "avg_voltage": 11.8,
  "max_voltage": 21.5,
  "min_voltage": 0,
  "total_energy_wh": 350000.0,
  "total_production_hours": 4200,
  "monthly_distribution": [5.2, 7.1, 10.5, ...], // 12 değer
  "best_month": 7,
  "worst_month": 1,
  "updated_at": ISODate
}
```

#### alerts

```json
{
  "_id": ObjectId,
  "device_id": "ESP001",
  "type": "warning",
  "message": "Paneliniz temizlenmelidir",
  "confidence": 0.91,
  "created_at": ISODate,
  "acknowledged": false,
  "acknowledged_at": null,
  "metadata": {
    "expected_voltage": 19.8,
    "actual_voltage": 12.5,
    "duration_minutes": 35
  }
}
```

### İndeksler

```javascript
// Performans için gerekli indeksler
db.measurements.createIndex({ device_id: 1, timestamp: -1 });
db.hourly_stats.createIndex({ device_id: 1, hour_start: -1 });
db.daily_stats.createIndex({ device_id: 1, date: -1 });
db.alerts.createIndex({ device_id: 1, acknowledged: 1, created_at: -1 });
```

---

## 📡 API Endpoint'leri

### Base URL

```
http://localhost:8000
```

### Interaktif Dokümantasyon

- **Swagger UI:** http://localhost:8000/docs
- **ReDoc:** http://localhost:8000/redoc

---

### 🔌 Veri Alım (Ingest)

| Endpoint              | Method | Açıklama            |
| --------------------- | ------ | ------------------- |
| `/api/v1/data/ingest` | POST   | ESP'den tek veri al |
| `/api/v1/data/batch`  | POST   | Toplu veri al       |

#### POST `/api/v1/data/ingest`

**Request:**

```json
{
  "device_id": "ESP001",
  "timestamp": "2025-12-25T14:32:21Z",
  "voltage": 18.4
}
```

**Response:**

```json
{
  "status": "success",
  "measurement_id": "507f1f77bcf86cd799439011",
  "device_id": "ESP001",
  "aggregation_triggered": true
}
```

---

### 📊 Analitik (Analytics)

| Endpoint                                     | Method | Açıklama               |
| -------------------------------------------- | ------ | ---------------------- |
| `/api/v1/analytics/realtime/{device_id}`     | GET    | Anlık durum            |
| `/api/v1/analytics/hourly/{device_id}`       | GET    | Saatlik istatistikler  |
| `/api/v1/analytics/daily/{device_id}`        | GET    | Günlük istatistikler   |
| `/api/v1/analytics/weekly/{device_id}`       | GET    | Haftalık istatistikler |
| `/api/v1/analytics/monthly/{device_id}`      | GET    | Aylık istatistikler    |
| `/api/v1/analytics/yearly/{device_id}`       | GET    | Yıllık istatistikler   |
| `/api/v1/analytics/monthly-days/{device_id}` | GET    | Ay içi günlük bazlı    |
| `/api/v1/analytics/yearly-days/{device_id}`  | GET    | Yıl içi gün bazlı      |
| `/api/v1/analytics/compare/{device_id}`      | GET    | Dönem karşılaştırma    |

#### GET `/api/v1/analytics/realtime/{device_id}`

**Response:**

```json
{
  "status": "success",
  "panel": {
    "device_id": "ESP001",
    "last_measurement": "2025-12-25T14:32:21Z",
    "current_voltage": 18.4,
    "expected_voltage": 19.8,
    "efficiency_percentage": 92.9,
    "status": "normal",
    "alerts": []
  }
}
```

**Status Değerleri:**

- `normal`: Verimlilik > 75%
- `warning`: Verimlilik 50-75%
- `critical`: Verimlilik < 50%
- `night`: Gece modu (güneş battı)

#### GET `/api/v1/analytics/hourly/{device_id}`

**Query Parameters:**
| Parametre | Tip | Varsayılan | Açıklama |
|-----------|-----|------------|----------|
| `date` | string | - | YYYY-MM-DD |
| `hours` | int | 24 | 1-168 saat |

**Response:**

```json
{
  "status": "success",
  "device_id": "ESP001",
  "period": "hourly",
  "stats": {
    "hourly_stats": [
      {
        "hour_start": "2025-12-25T10:00:00Z",
        "hour": 10,
        "avg_voltage": 17.2,
        "max_voltage": 18.9,
        "min_voltage": 15.1,
        "median_voltage": 17.0,
        "std_deviation": 1.2,
        "trend": 0.05,
        "avg_power_watts": 111.8,
        "energy_wh": 111.8,
        "measurement_count": 1200
      }
    ]
  }
}
```

---

### 🔮 Tahmin (Forecast)

| Endpoint                                | Method | Açıklama        |
| --------------------------------------- | ------ | --------------- |
| `/api/v1/forecast/hourly/{device_id}`   | GET    | Saatlik tahmin  |
| `/api/v1/forecast/daily/{device_id}`    | GET    | Günlük tahmin   |
| `/api/v1/forecast/weather`              | GET    | Hava durumu     |
| `/api/v1/forecast/expected/{device_id}` | GET    | Beklenen voltaj |

#### GET `/api/v1/forecast/hourly/{device_id}`

**Query Parameters:**
| Parametre | Tip | Varsayılan |
|-----------|-----|------------|
| `hours` | int | 24 (1-168) |

**Response:**

```json
{
  "status": "success",
  "device_id": "ESP001",
  "forecast_generated_at": "2025-12-25T14:00:00Z",
  "hourly_forecast": [
    {
      "hour": "14:00",
      "expected_voltage": 19.8,
      "confidence": 0.85,
      "weather_factor": 0.92
    }
  ]
}
```

#### GET `/api/v1/forecast/weather`

**Response:**

```json
{
  "status": "success",
  "fetched_at": "2025-12-25T14:00:00Z",
  "location": {
    "latitude": 41.0082,
    "longitude": 28.9784
  },
  "current": {
    "timestamp": "2025-12-25T14:00:00Z",
    "temperature": 8.5,
    "relative_humidity": 65,
    "cloud_cover": 25,
    "wind_speed": 12.5,
    "precipitation": 0,
    "uv_index": 2.1,
    "solar_irradiance_factor": 0.78
  },
  "hourly_forecast": [...],
  "daily_forecast": [...]
}
```

---

### ⚠️ Uyarılar (Alerts)

| Endpoint                                            | Method    | Açıklama       |
| --------------------------------------------------- | --------- | -------------- |
| `/api/v1/alerts/{device_id}`                        | GET       | Aktif uyarılar |
| `/api/v1/alerts/history/{device_id}`                | GET       | Uyarı geçmişi  |
| `/api/v1/alerts/{device_id}/{alert_id}/acknowledge` | POST      | Uyarıyı onayla |
| `/api/v1/alerts/ws/{device_id}`                     | WebSocket | Gerçek zamanlı |

#### GET `/api/v1/alerts/{device_id}`

**Response:**

```json
{
  "status": "success",
  "device_id": "ESP001",
  "active_alerts": [
    {
      "id": "507f1f77bcf86cd799439011",
      "device_id": "ESP001",
      "type": "warning",
      "message": "Paneliniz temizlenmelidir",
      "confidence": 0.91,
      "created_at": "2025-12-25T14:00:00Z",
      "acknowledged": false,
      "metadata": {
        "expected_voltage": 19.8,
        "actual_voltage": 12.5,
        "duration_minutes": 35
      }
    }
  ],
  "alert_count": 1
}
```

#### WebSocket `/api/v1/alerts/ws/{device_id}`

```javascript
// JavaScript Example
const ws = new WebSocket("ws://localhost:8000/api/v1/alerts/ws/ESP001");

ws.onmessage = (event) => {
  const data = JSON.parse(event.data);

  if (data.type === "connected") {
    console.log("Bağlandı");
  } else if (data.type === "warning") {
    alert(data.message);
  }
};

// Ping gönder (bağlantıyı canlı tut)
setInterval(() => ws.send("ping"), 30000);

// Aktif uyarıları iste
ws.send("get_alerts");
```

---

### 🤖 AI (Gemini)

| Endpoint                | Method | Açıklama      |
| ----------------------- | ------ | ------------- |
| `/api/v1/ai/suggestion` | POST   | AI önerisi al |
| `/api/v1/ai/analyze`    | POST   | Veri analizi  |

#### POST `/api/v1/ai/suggestion`

**Request:**

```json
{
  "device_id": "ESP001",
  "context": "Panel verimi düşük görünüyor. Ne yapmalıyım?"
}
```

**Response:**

```json
{
  "status": "success",
  "suggestion": {
    "title": "Panel Bakım Önerisi",
    "content": "Mevcut verilere göre paneliniz optimal üretim yapmıyor...",
    "priority": "high",
    "actions": [
      "Panel yüzeyini yumuşak bezle temizleyin",
      "Gölgeleme olup olmadığını kontrol edin",
      "Bağlantı kablolarını inceleyin"
    ],
    "generated_at": "2025-12-25T14:32:21Z"
  }
}
```

---

### 🏥 Sistem Sağlığı

| Endpoint         | Method | Açıklama       |
| ---------------- | ------ | -------------- |
| `/api/v1/health` | GET    | Sistem durumu  |
| `/api/v1/info`   | GET    | Sistem bilgisi |
| `/`              | GET    | Root endpoint  |

#### GET `/api/v1/health`

**Response:**

```json
{
  "status": "success",
  "health": {
    "status": "healthy",
    "mongodb_connected": true,
    "weather_api_available": true,
    "scheduler_running": true,
    "active_devices": 3,
    "last_measurement_at": "2025-12-25T14:32:21Z",
    "uptime_seconds": 3600.5
  }
}
```

---

## 🔧 Servis Katmanı

### AggregationService

**Dosya:** `app/services/aggregation_service.py`

**Sorumluluk:** Zaman bazlı istatistik hesaplama

**Metodlar:**

```python
class AggregationService:
    REFERENCE_AMPERE = 6.5  # Referans akım değeri

    @classmethod
    def calculate_stats(cls, voltages: List[float]) -> Dict:
        """Voltaj okumalarından istatistiksel metrikler hesaplar."""
        # avg, max, min, median, std_deviation, variance, trend

    @classmethod
    async def aggregate_hourly(cls, device_id: str, hour_start: datetime):
        """Belirli bir saat için ölçümleri toplar."""

    @classmethod
    async def aggregate_daily(cls, device_id: str, date: datetime):
        """Belirli bir gün için ölçümleri toplar."""

    @classmethod
    async def aggregate_weekly(cls, device_id: str, week_start: datetime):
        """Belirli bir hafta için ölçümleri toplar."""

    @classmethod
    async def aggregate_monthly(cls, device_id: str, year: int, month: int):
        """Belirli bir ay için ölçümleri toplar."""

    @classmethod
    async def aggregate_yearly(cls, device_id: str, year: int):
        """Belirli bir yıl için ölçümleri toplar."""

    @classmethod
    async def trigger_aggregations(cls, device_id: str, timestamp: datetime):
        """Yeni ölçüm için tüm toplamaları tetikler."""
```

**İstatistik Hesaplama:**

```python
# Güç hesabı (Watts)
power_watts = voltage * REFERENCE_AMPERE

# Enerji hesabı (Wh)
energy_wh = power_watts * hours

# Trend hesabı (lineer regresyon)
slope, _, r_value, _, _ = stats.linregress(x_indices, voltages)
trend = slope  # Pozitif = artıyor, negatif = azalıyor
```

---

### ForecastEngine

**Dosya:** `app/services/forecast_engine.py`

**Sorumluluk:** Voltaj tahminleri üretme

**Tahmin Faktörleri:**

1. **Mevsimsel Faktör:** Yıl içi gün bazlı (güneş açısı)
2. **Saatlik Faktör:** Gün içi saat bazlı (güneş konumu)
3. **Hava Durumu Faktörü:** Bulutluluk, UV indeksi

```python
class ForecastEngine:
    MAX_SUMMER_VOLTAGE = 21.0  # Yaz maksimum
    MIN_WINTER_VOLTAGE = 15.0  # Kış maksimum

    @classmethod
    def get_seasonal_factor(cls, day_of_year: int) -> float:
        """Yılın gününe göre mevsimsel faktör (0-1)."""
        # 21 Haziran = maksimum (172. gün)
        # 21 Aralık = minimum (355. gün)

    @classmethod
    def get_hourly_factor(cls, hour: int) -> float:
        """Saat bazlı güneş faktörü (0-1)."""
        # 12:00-13:00 = maksimum
        # 06:00-18:00 = üretim saatleri

    @classmethod
    async def generate_hourly_forecast(
        cls,
        device_id: str,
        hours: int = 24
    ) -> List[Dict]:
        """Saatlik voltaj tahminleri üret."""
```

---

### WeatherService

**Dosya:** `app/services/weather_service.py`

**Sorumluluk:** Open-Meteo API entegrasyonu

**Özellikler:**

- Anlık hava durumu
- Saatlik tahmin (168 saat)
- Günlük tahmin (14 gün)
- Güneş ışınımı faktörü hesaplama

```python
class WeatherService:
    BASE_URL = "https://api.open-meteo.com/v1"

    async def fetch_weather(self) -> Dict:
        """Hava durumu verilerini çek."""
        # current, hourly_forecast, daily_forecast

    def calculate_solar_factor(self, weather_data: Dict) -> float:
        """Hava koşullarından güneş faktörü hesapla (0-1)."""
        # Bulutluluk, UV indeksi, yağış etkisi
```

**Güneş Faktörü Hesaplama:**

```python
def calculate_solar_factor(self, data):
    cloud_factor = 1 - (data['cloud_cover'] / 100) * 0.8
    uv_factor = min(data['uv_index'] / 10, 1.0)
    precipitation_penalty = 0.1 if data['precipitation'] > 0 else 0

    return (cloud_factor * 0.6 + uv_factor * 0.4) - precipitation_penalty
```

---

### AlertEngine

**Dosya:** `app/services/alert_engine.py`

**Sorumluluk:** Uyarı oluşturma ve yönetimi

**Uyarı Türleri:**

1. **warning:** Panel temizlik önerisi
2. **critical:** Ciddi verim düşüşü
3. **info:** Bilgilendirme

```python
class AlertEngine:
    @classmethod
    async def check_anomaly(
        cls,
        device_id: str,
        current_voltage: float,
        expected_voltage: float
    ) -> Optional[Dict]:
        """Anomali kontrolü yap."""
        efficiency = current_voltage / expected_voltage

        if efficiency < VOLTAGE_THRESHOLD_RATIO:
            # 30 dakika sürmüşse uyarı oluştur
            return await cls.create_alert(...)

    @classmethod
    async def create_alert(cls, device_id: str, alert_type: str, message: str):
        """Yeni uyarı oluştur."""
```

---

### GeminiService

**Dosya:** `app/services/gemini_service.py`

**Sorumluluk:** Gemini 2.0 Flash AI entegrasyonu

```python
class GeminiService:
    MODEL = "gemini-2.0-flash-exp"

    async def generate_suggestion(
        self,
        device_id: str,
        context: str,
        panel_data: Dict
    ) -> Dict:
        """AI önerisi üret."""
        # Sistem promptu + veri konteksti + kullanıcı sorusu
```

---

## ⏰ Zamanlanmış Görevler

### Scheduler Konfigürasyonu

**Dosya:** `app/tasks/scheduler.py`

```python
from apscheduler.schedulers.asyncio import AsyncIOScheduler

scheduler = AsyncIOScheduler()

def start_scheduler():
    """Tüm görevleri başlat."""
    scheduler.start()

def stop_scheduler():
    """Scheduler'ı durdur."""
    scheduler.shutdown()
```

### Görev Listesi

| Görev              | Trigger  | Periyot               | Açıklama               |
| ------------------ | -------- | --------------------- | ---------------------- |
| ESP Polling        | interval | 4 saniye              | ESP'den veri çekme     |
| Hourly Aggregation | cron     | Her saat başı (xx:01) | Saatlik istatistik     |
| Daily Aggregation  | cron     | 00:05                 | Günlük istatistik      |
| Weather Fetch      | interval | 30 dakika             | Hava durumu güncelleme |
| Forecast Update    | cron     | Her saat başı         | Tahmin güncelleme      |
| Alert Check        | interval | 5 dakika              | Anomali kontrolü       |

### Görev Tanımları

```python
# ESP'den veri çekme
@scheduler.scheduled_job('interval', seconds=4)
async def poll_esp_data():
    async with httpx.AsyncClient() as client:
        response = await client.get(settings.esp_data_url)
        # Veriyi işle ve kaydet

# Saatlik toplama
@scheduler.scheduled_job('cron', minute=1)
async def hourly_aggregation():
    devices = await get_active_devices()
    for device_id in devices:
        await aggregation_service.aggregate_hourly(
            device_id,
            datetime.utcnow().replace(minute=0, second=0)
        )

# Hava durumu güncelleme
@scheduler.scheduled_job('interval', minutes=30)
async def update_weather():
    await weather_service.fetch_weather()
```

---

## 🌐 Dış Servis Entegrasyonları

### Open-Meteo (Hava Durumu)

**Base URL:** `https://api.open-meteo.com/v1`

**Kullanılan Endpoint'ler:**

- `/forecast` - Hava durumu tahmini

**Örnek İstek:**

```
GET /forecast?latitude=41.0082&longitude=28.9784
    &current=temperature_2m,relative_humidity_2m,cloud_cover,wind_speed_10m
    &hourly=temperature_2m,cloud_cover,uv_index
    &daily=temperature_2m_max,temperature_2m_min,sunrise,sunset
    &timezone=auto
```

**Avantajlar:**

- ✅ API key gerektirmez
- ✅ Ücretsiz ve açık kaynak
- ✅ Yüksek doğruluk
- ✅ UV indeksi desteği

---

### Google Gemini AI

**Model:** `gemini-2.0-flash-exp`

**Kullanım Alanları:**

- Panel optimizasyon önerileri
- Anomali analizi
- Doğal dil soru-cevap
- Bakım tavsiyeleri

**API Endpoint:** `https://generativelanguage.googleapis.com/v1/models/gemini-2.0-flash-exp:generateContent`

---

## 📈 Geliştirme Aşamaları

### Faz 1: Temel Altyapı ✅

- [x] FastAPI projesi kurulumu
- [x] MongoDB bağlantısı (Motor)
- [x] Pydantic model tanımları
- [x] Temel API endpoint'leri
- [x] Konfigürasyon yönetimi

### Faz 2: Veri İşleme ✅

- [x] ESP veri alım endpoint'i
- [x] Aggregation servisi
- [x] Saatlik/günlük/haftalık/aylık/yıllık istatistikler
- [x] Verimlilik hesaplama

### Faz 3: Tahmin ve Hava Durumu ✅

- [x] Open-Meteo entegrasyonu
- [x] Forecast engine
- [x] Mevsimsel ve saatlik faktörler
- [x] Hava durumu bazlı düzeltmeler

### Faz 4: Uyarı Sistemi ✅

- [x] Anomali tespiti
- [x] Alert engine
- [x] WebSocket bildirimleri
- [x] Uyarı geçmişi

### Faz 5: AI Entegrasyonu ✅

- [x] Gemini servisi
- [x] Akıllı öneriler
- [x] Bağlamsal analiz

### Faz 6: Optimizasyon 🔄

- [x] Background scheduler
- [x] ESP polling
- [ ] Caching (Redis)
- [ ] Rate limiting
- [ ] API authentication

---

## 🚀 Kurulum ve Çalıştırma

### Gereksinimler

- Python >= 3.11
- MongoDB >= 6.0 (local veya Atlas)
- pip veya Poetry

### Kurulum Adımları

```bash
# 1. Proje dizinine git
cd solarpanel

# 2. Virtual environment oluştur
python -m venv .venv

# 3. Virtual environment'ı aktifle
# Windows:
.venv\Scripts\activate
# Linux/Mac:
source .venv/bin/activate

# 4. Bağımlılıkları yükle
pip install -r requirements.txt

# 5. .env dosyasını yapılandır
cp .env.example .env
# .env dosyasını düzenle

# 6. Uygulamayı başlat
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### Docker ile Kurulum

```bash
# MongoDB başlat
docker run -d -p 27017:27017 --name mongodb mongo:latest

# Uygulama başlat
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

### Seed Data

```bash
# Test verileri oluştur
python seed_data.py
```

---

## 📝 API Kullanım Örnekleri

### cURL Örnekleri

**Veri Gönderme:**

```bash
curl -X POST "http://localhost:8000/api/v1/data/ingest" \
  -H "Content-Type: application/json" \
  -d '{
    "device_id": "ESP001",
    "timestamp": "2025-12-25T14:32:21Z",
    "voltage": 18.4
  }'
```

**Anlık Durum:**

```bash
curl "http://localhost:8000/api/v1/analytics/realtime/ESP001"
```

**Saatlik İstatistikler:**

```bash
curl "http://localhost:8000/api/v1/analytics/hourly/ESP001?hours=24"
```

**Hava Durumu:**

```bash
curl "http://localhost:8000/api/v1/forecast/weather"
```

**AI Öneri:**

```bash
curl -X POST "http://localhost:8000/api/v1/ai/suggestion" \
  -H "Content-Type: application/json" \
  -d '{
    "device_id": "ESP001",
    "context": "Panel verimliliğini nasıl artırabilirim?"
  }'
```

### Python Client Örneği

```python
import httpx
import asyncio

async def main():
    async with httpx.AsyncClient(base_url="http://localhost:8000") as client:
        # Anlık durum
        response = await client.get("/api/v1/analytics/realtime/ESP001")
        data = response.json()
        print(f"Anlık Voltaj: {data['panel']['current_voltage']}V")
        print(f"Verimlilik: {data['panel']['efficiency_percentage']}%")

        # Günlük istatistikler
        stats = await client.get("/api/v1/analytics/daily/ESP001?days=7")
        for day in stats.json()['stats']['daily_stats']:
            print(f"{day['date']}: Ort. {day['avg_voltage']:.1f}V")

asyncio.run(main())
```

---

## 🔮 Gelecek Planları

### Kısa Vadeli (1-3 Ay)

- [ ] Redis caching
- [ ] API rate limiting
- [ ] JWT authentication
- [ ] Swagger özelleştirme
- [ ] Test coverage artırma

### Orta Vadeli (3-6 Ay)

- [ ] Multi-tenant destek
- [ ] Grafana/Prometheus monitoring
- [ ] Kubernetes deployment
- [ ] gRPC desteği
- [ ] Event sourcing

### Uzun Vadeli (6-12 Ay)

- [ ] ML model training pipeline
- [ ] Edge computing desteği
- [ ] Çoklu lokasyon yönetimi
- [ ] Billing ve abonelik sistemi
- [ ] White-label API

---

## 📞 İletişim ve Destek

**Proje Reposu:** [GitHub - Solar Panel Monitoring App](https://github.com/NuhDemir/solar-panel-monitoring-app)

**API Docs:** http://localhost:8000/docs

**Lisans:** MIT License

---

> 📝 **Not:** Bu dokümantasyon, projenin mevcut durumunu yansıtmaktadır ve geliştirme sürecinde güncellenebilir.
