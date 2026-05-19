# ☀️ Solar Panel Monitoring App

> **ESP tabanlı solar panel sistemleri için üretime hazır, gerçek zamanlı izleme, analiz ve AI destekli mobil yönetim platformu.**

[![FastAPI](https://img.shields.io/badge/FastAPI-009688?logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![React Native](https://img.shields.io/badge/React_Native-61DAFB?logo=react&logoColor=black)](https://reactnative.dev)
[![Expo](https://img.shields.io/badge/Expo-000020?logo=expo&logoColor=white)](https://expo.dev)
[![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white)](https://mongodb.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

---

## 🚀 Tek Özellikler

| Modül | Özellik | Teknik Detay |
|-------|---------|--------------|
| **Gerçek Zamanlı Veri** | ESP cihazlarından 3–4 sn aralıklarla voltaj ölçümü, otomatik doğrulama ve MongoDB kaydı | Async Motor driver, Pydantic validation |
| **Zaman Serisi Analizi** | Saatlik, günlük, haftalık, aylık, yıllık istatistikler; yıl içi gün / ay içi gün bazlı desenler | NumPy + SciPy ile istatistiksel hesaplama (ortalama, medyan, standart sapma, trend) |
| **Hava Durumu Entegrasyonu** | Open-Meteo API (ücretsiz, API key gerektirmez); bulutluluk, UV indeksi, sıcaklık, güneş ışınımı faktörü | `httpx` async client; 30 dk’da bir otomatik güncelleme |
| **Voltaj Tahmini** | Mevsimsel (gün bazlı), saatlik (güneş konumu) ve hava durumu faktörlerine dayalı 24–168 saat tahmin | `ForecastEngine` — üç faktörlü regresyon modeli |
| **Akıllı Uyarılar** | Panel temizlik önerisi, anomali tespiti, verimlilik eşik kontrolü (%75 altı = uyarı) | WebSocket üzerinden gerçek zamanlı bildirim; 30 dk süreklilik kontrolü |
| **AI Destekli Öneriler** | Gemini 2.0 Flash ile doğal dil soru-cevap, bağlamsal veri analizi, bakım ve optimizasyon önerileri | `GeminiService` — Pydantic response şeması ile yapılandırılmış çıktı |
| **Finansal Analiz** | Günlük/aylık/yıllık tasarruf, amortisman, kâra geçiş tahmini, fatura simülasyonu | Kullanıcı tanımlı birim fiyat ve panel kapasitesi ile dinamik hesaplama |
| **Mobil Uygulama** | Cross-platform (iOS/Android) React Native + Expo; offline-first mimari hazırlığı | Feature-Sliced Design (FSD); Axios + retry stratejisi; Lottie animasyonlar |

---

## 🏗️ Sistem Mimarisi

```
┌─────────────────────────────────────────────────────────────────┐
│                  🎨 Mobil (React Native + Expo)                  │
│  Dashboard │ Stats │ Forecast │ AI Hub │ Finance │ Settings    │
│  ──────────┴───────┴──────────┴────────┴─────────┴──────────   │
│  Axios + Retry │ AsyncStorage │ Chart Kit │ WebSocket Client   │
└──────────────────────────┬──────────────────────────────────────┘
                           │ HTTP / WebSocket
┌──────────────────────────▼──────────────────────────────────────┐
│                  ⚡ Backend (FastAPI + Python)                   │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐            │
│  │  Ingest  │ │Analytics │ │ Forecast │ │  Alerts  │ │    AI    │
│  │  Router  │ │ Router   │ │ Router   │ │  Router  │ │ Router   │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘ └──────────┘
│  ┌─────────────────────────────────────────────────────────────┐│
│  │  AggregationService │ ForecastEngine │ AlertEngine          ││
│  │  WeatherService     │ GeminiService  │ Scheduler (APScheduler)│
│  └─────────────────────────────────────────────────────────────┘│
│  ┌─────────────────────────────────────────────────────────────┐│
│  │              MongoDB (Motor Async Driver)                   ││
│  │  measurements │ hourly/daily/weekly/monthly/yearly_stats    ││
│  │  alerts │ weather_data │ forecasts                          ││
│  └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

---

## 🛠️ Teknoloji Yığını

### Backend
| Teknoloji | Sürüm | Görev |
|-----------|-------|-------|
| Python | 3.11+ | Çekirdek dil |
| FastAPI | ≥0.104.0 | Async web framework, OpenAPI dokümantasyonu |
| Uvicorn | ≥0.24.0 | ASGI sunucusu |
| Motor | ≥3.3.0 | Async MongoDB driver |
| Pydantic | ≥2.5.0 | Veri doğrulama ve ayar yönetimi |
| NumPy / SciPy | ≥1.24.0 / ≥1.11.0 | İstatistiksel hesaplama ve trend analizi |
| APScheduler | ≥3.10.0 | Saatlik/günlük arka plan görevleri |
| httpx / websockets | ≥0.25.0 / ≥12.0 | Dış API ve real-time iletişim |

### Mobil
| Teknoloji | Sürüm | Görev |
|-----------|-------|-------|
| React Native | 0.81.5 | Cross-platform UI |
| Expo | ~54.0.30 | Managed workflow ve build ortamı |
| React Navigation | v7 | Tab + Stack navigasyonu |
| Axios + axios-retry | ^1.13.2 / ^4.5.0 | HTTP istemcisi ve otomatik retry |
| react-native-chart-kit | ^6.12.0 | Çizgi, bar ve pasta grafikleri |
| Lottie + Phosphor/Lucide | ~7.3.1 | Animasyon ve ikon sistemi |
| AsyncStorage | 2.2.0 | Kalıcı yerel veri depolama |

---

## ⚡ Hızlı Başlangıç

### Gereksinimler
- Python ≥ 3.11
- Node.js ≥ 18
- MongoDB (Local veya Atlas)
- Expo CLI (`npm install -g expo-cli`)

### 1. Depoyu Klonla
```bash
git clone https://github.com/NuhDemir/solar-panel-monitoring-app.git
cd solar-panel-monitoring-app
```

### 2. Windows — Tek Tıkla Başlat
```bash
start.bat
```
> Backend (`localhost:8000`) ve Expo development server aynı anda başlar.

### 3. Manuel Kurulum

**Backend:**
```bash
cd solarpanel
pip install -r requirements.txt
# .env dosyasını düzenle (MongoDB URI, Gemini API key, panel koordinatları)
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

**Mobil:**
```bash
cd SolarMonitoringApp
npm install
npx expo start
# Android: `a` │ iOS: `i` │ Web: `w`
```

---

## 📡 API Endpoints (Özet)

> Tam dokümantasyon: `http://localhost:8000/docs` (Swagger UI) veya `http://localhost:8000/redoc`

| Kategori | Endpoint | Metod | Açıklama |
|----------|----------|-------|----------|
| **Veri Alımı** | `/api/v1/data/ingest` | `POST` | ESP'den tek ölçüm kaydet |
| | `/api/v1/data/batch` | `POST` | Toplu ölçüm kaydet |
| **Analitik** | `/api/v1/analytics/realtime/{device_id}` | `GET` | Anlık panel durumu ve verimlilik |
| | `/api/v1/analytics/hourly/{device_id}` | `GET` | Saatlik istatistikler |
| | `/api/v1/analytics/daily/{device_id}` | `GET` | Günlük istatistikler |
| | `/api/v1/analytics/monthly/{device_id}` | `GET` | Aylık istatistikler |
| | `/api/v1/analytics/yearly/{device_id}` | `GET` | Yıllık istatistikler |
| | `/api/v1/analytics/compare/{device_id}` | `GET` | Dönem karşılaştırma |
| **Tahmin** | `/api/v1/forecast/hourly/{device_id}` | `GET` | 1–168 saat voltaj tahmini |
| | `/api/v1/forecast/weather` | `GET` | Anlık ve tahmini hava durumu |
| **Uyarılar** | `/api/v1/alerts/{device_id}` | `GET` | Aktif uyarıları listele |
| | `/api/v1/alerts/ws/{device_id}` | `WS` | Gerçek zamanlı uyarı WebSocket’i |
| **AI** | `/api/v1/ai/suggestion` | `POST` | Gemini ile akıllı öneri |
| | `/api/v1/ai/analyze` | `POST` | Bağlamsal veri analizi |
| **Sistem** | `/api/v1/health` | `GET` | Sağlık ve bağlantı durumu |

---

## 📂 Proje Yapısı

```
solar-panel-monitoring-app/
├── 📁 solarpanel/              # FastAPI Backend
│   ├── app/
│   │   ├── main.py             # Uygulama giriş noktası
│   │   ├── config.py           # Ortam değişkenleri ve ayarlar
│   │   ├── api/                # Router’lar (ingest, analytics, forecast, alerts, ai)
│   │   ├── services/           # İş mantığı (aggregation, forecast, alert, weather, gemini)
│   │   ├── models/             # Pydantic şemaları
│   │   ├── db/mongodb.py       # Async MongoDB bağlantı yönetimi
│   │   └── tasks/scheduler.py  # APScheduler arka plan görevleri
│   ├── requirements.txt
│   ├── .env.example
│   └── API_DOCS.md
│
├── 📁 SolarMonitoringApp/      # React Native Mobil Uygulama
│   ├── src/
│   │   ├── features/           # Ekran modülleri (dashboard, stats, forecast, ai, finance, settings)
│   │   ├── components/         # Paylaşılan UI bileşenleri (atoms, molecules)
│   │   ├── services/           # API servis katmanı
│   │   ├── core/               # API client, tema, konfigürasyon
│   │   ├── hooks/              # Paylaşılan React hook’ları
│   │   └── navigation/         # Tab + Stack navigator yapılandırması
│   ├── assets/
│   └── package.json
│
├── 📁 docs/                    # Detaylı dokümantasyon
│   ├── backend.md
│   └── mobil.md
│
├── 📁 scripts/                 # Başlatma betikleri
│   ├── start-backend.bat
│   ├── start-frontend.bat
│   └── stop-all.bat
│
├── start.bat                   # Tek tıkla backend + frontend başlatıcı
├── LICENSE                     # MIT License
└── README.md                   # Bu dosya
```

---

## 🤖 AI Entegrasyonu

**Gemini 2.0 Flash** kullanılarak doğal dilde panel durumu sorgulama, bakım önerileri alma ve veri odaklı analiz yapma desteklenir.

```bash
curl -X POST "http://localhost:8000/api/v1/ai/suggestion" \
  -H "Content-Type: application/json" \
  -d '{
    "device_id": "ESP001",
    "context": "Panel verimi düşük görünüyor, ne yapmalıyım?"
  }'
```

**Örnek Yanıt:**
```json
{
  "suggestion": {
    "title": "Panel Bakım Önerisi",
    "content": "Mevcut verilere göre paneliniz optimal üretim yapmıyor...",
    "priority": "high",
    "actions": [
      "Panel yüzeyini yumuşak bezle temizleyin",
      "Gölgeleme olup olmadığını kontrol edin",
      "Bağlantı kablolarını inceleyin"
    ]
  }
}
```

---

## 🔄 Arka Plan Görevleri (Scheduler)

| Görev | Periyot | Açıklama |
|-------|---------|----------|
| Saatlik Aggregation | Her saat başı | Ölçümlerden istatistik hesaplama |
| Günlük Aggregation | Gece yarısı | Günlük özet ve enerji üretimi |
| Hava Durumu Güncelleme | Her 30 dk | Open-Meteo’dan veri çekme |
| Tahmin Güncelleme | Her saat | Voltaj tahminlerini yeniden üretme |
| Uyarı Kontrolü | Her 5 dk | Anomali ve verimlilik düşüşü tespiti |

---

## 📱 Mobil Ekranlar

| Ekran | Özellikler |
|-------|-----------|
| **🏠 Dashboard** | Anlık voltaj, verimlilik yüzdesi, durum rozeti (Normal/Uyarı/Kritik/Gece), hızlı istatistikler, aktif uyarılar |
| **📊 İstatistikler** | Periyot seçici, interaktif grafikler, maks/min/ortalama/trend kartları |
| **🔮 Tahmin** | Saatlik voltaj tahminleri, hava durumu faktörü, güven aralıkları, 7 günlük öngörü |
| **🤖 AI Hub** | Doğal dil sohbet, akıllı öneriler, panel bakım analizi |
| **💰 Finansal Analiz** | Tasarruf takibi, amortisman, ROI hesaplama |
| **⚙️ Ayarlar** | Cihaz ID, backend URL, elektrik birim fiyatı, panel kapasitesi, bildirim tercihleri |

---

## 🧪 Örnek Kullanım

### ESP’den Veri Gönderme
```bash
curl -X POST "http://localhost:8000/api/v1/data/ingest" \
  -H "Content-Type: application/json" \
  -d '{
    "device_id": "ESP001",
    "timestamp": "2025-12-25T14:32:21Z",
    "voltage": 18.4
  }'
```

### Anlık Durum Sorgulama
```bash
curl "http://localhost:8000/api/v1/analytics/realtime/ESP001"
```

### WebSocket ile Uyarı Dinleme
```javascript
const ws = new WebSocket('ws://localhost:8000/api/v1/alerts/ws/ESP001');
ws.onmessage = (event) => {
  const alert = JSON.parse(event.data);
  console.log('Yeni uyarı:', alert.message);
};
```

---

## 📋 Geliştirme Yol Haritası

- [x] FastAPI backend ve MongoDB entegrasyonu
- [x] React Native + Expo mobil uygulama
- [x] Hava durumu entegrasyonu ve voltaj tahmini
- [x] WebSocket ile gerçek zamanlı uyarılar
- [x] Gemini AI öneri sistemi
- [x] Finansal analiz modülü
- [ ] Offline mod ve veri senkronizasyonu
- [ ] Push bildirim sistemi
- [ ] iOS/Android widget desteği
- [ ] Apple Watch / WearOS companion
- [ ] Çoklu panel ve çoklu cihaz yönetimi

---

## 📄 Lisans

Bu proje [MIT Lisansı](LICENSE) ile lisanslanmıştır. © 2025 Nuh Demir.

---

> ⭐️ Projeyi beğendiyseniz GitHub’da yıldız vermeyi unutmayın!
