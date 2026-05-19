# 📱 Solar Panel Monitoring - Mobil Uygulama Dokümantasyonu

> **Proje Adı:** SolarMonitoringApp  
> **Platform:** React Native (Expo Managed Workflow)  
> **Dil:** JavaScript (ES6+)  
> **Versiyon:** 1.0.0  
> **Son Güncelleme:** Aralık 2025

---

## 📋 İçindekiler

1. [Proje Amacı ve Kapsamı](#-proje-amacı-ve-kapsamı)
2. [Teknoloji Yığını](#-teknoloji-yığını)
3. [Mimari Yapı](#-mimari-yapı)
4. [Dosya ve Klasör Yapısı](#-dosya-ve-klasör-yapısı)
5. [Bağımlılıklar](#-bağımlılıklar)
6. [Özellikler ve Ekranlar](#-özellikler-ve-ekranlar)
7. [Servisler ve API Entegrasyonu](#-servisler-ve-api-entegrasyonu)
8. [Tema ve Tasarım Sistemi](#-tema-ve-tasarım-sistemi)
9. [Navigasyon Yapısı](#-navigasyon-yapısı)
10. [Geliştirme Aşamaları](#-geliştirme-aşamaları)
11. [Kurulum ve Çalıştırma](#-kurulum-ve-çalıştırma)
12. [Gelecek Planları](#-gelecek-planları)

---

## 🎯 Proje Amacı ve Kapsamı

### Amaç

Bu mobil uygulama, solar panel sistemlerinin gerçek zamanlı izlenmesi, performans analizi ve akıllı enerji yönetimi için geliştirilmiş cross-platform bir çözümdür.

### Kapsam

- **Gerçek Zamanlı İzleme:** ESP cihazlarından gelen voltaj verilerinin anlık takibi
- **Performans Analizi:** Saatlik, günlük, haftalık, aylık ve yıllık istatistikler
- **Hava Durumu Entegrasyonu:** Güneş enerjisi verimliliğini etkileyen hava koşulları
- **Tahmin Sistemi:** AI destekli voltaj ve üretim tahminleri
- **Finansal Analiz:** Enerji tasarrufu ve maliyet hesaplamaları
- **Akıllı Öneriler:** Gemini AI ile panel bakım ve optimizasyon önerileri

### Hedef Kullanıcılar

- Bireysel solar panel sahipleri
- Konut enerji yöneticileri
- Yenilenebilir enerji meraklıları

---

## 🛠️ Teknoloji Yığını

### Core Framework

| Teknoloji    | Versiyon | Açıklama                           |
| ------------ | -------- | ---------------------------------- |
| React Native | 0.81.5   | Cross-platform mobil geliştirme    |
| Expo         | ~54.0.30 | Managed workflow geliştirme ortamı |
| React        | 19.1.0   | UI kütüphanesi                     |

### Navigasyon

| Paket                          | Versiyon | Kullanım              |
| ------------------------------ | -------- | --------------------- |
| @react-navigation/native       | ^7.1.26  | Temel navigasyon      |
| @react-navigation/bottom-tabs  | ^7.9.0   | Alt sekme navigasyonu |
| @react-navigation/native-stack | ^7.9.0   | Yığın navigasyonu     |

### UI ve Animasyon

| Paket                 | Versiyon | Kullanım             |
| --------------------- | -------- | -------------------- |
| expo-linear-gradient  | ~15.0.8  | Gradyan arka planlar |
| lottie-react-native   | ~7.3.1   | Lottie animasyonları |
| phosphor-react-native | ^3.0.2   | İkon kütüphanesi     |
| lucide-react-native   | ^0.562.0 | Alternatif ikonlar   |
| react-native-svg      | ^15.12.1 | SVG desteği          |

### Veri Görselleştirme

| Paket                  | Versiyon | Kullanım            |
| ---------------------- | -------- | ------------------- |
| react-native-chart-kit | ^6.12.0  | Grafik ve chart'lar |

### Veri Yönetimi

| Paket                                     | Versiyon | Kullanım                |
| ----------------------------------------- | -------- | ----------------------- |
| axios                                     | ^1.13.2  | HTTP istekleri          |
| axios-retry                               | ^4.5.0   | Otomatik yeniden deneme |
| @react-native-async-storage/async-storage | 2.2.0    | Lokal veri saklama      |
| lodash                                    | ^4.17.21 | Utility fonksiyonları   |

### Platform Desteği

| Paket                          | Versiyon | Kullanım                 |
| ------------------------------ | -------- | ------------------------ |
| react-native-safe-area-context | ~5.6.0   | Güvenli alan yönetimi    |
| react-native-screens           | ~4.16.0  | Performans optimizasyonu |
| expo-status-bar                | ~3.0.9   | Status bar kontrolü      |

---

## 🏗️ Mimari Yapı

### Mimari Desen: Feature-Sliced Design (FSD)

```
┌─────────────────────────────────────────────────────────────┐
│                        App.js                                │
│                   (Root Component)                           │
├─────────────────────────────────────────────────────────────┤
│                    Navigation Layer                          │
│              (AppNavigator - Tab + Stack)                    │
├─────────────────────────────────────────────────────────────┤
│                     Features Layer                           │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐       │
│  │Dashboard │ │  Stats   │ │ Forecast │ │    AI    │ ...   │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘       │
├─────────────────────────────────────────────────────────────┤
│                    Components Layer                          │
│  ┌──────────────────────┐  ┌──────────────────────┐        │
│  │    Atoms (Base UI)   │  │ Molecules (Composed) │        │
│  └──────────────────────┘  └──────────────────────┘        │
├─────────────────────────────────────────────────────────────┤
│                     Services Layer                           │
│  ┌─────┐ ┌─────────┐ ┌──────────┐ ┌─────────┐ ┌────────┐   │
│  │Solar│ │Analytics│ │ Forecast │ │ Weather │ │   AI   │   │
│  └─────┘ └─────────┘ └──────────┘ └─────────┘ └────────┘   │
├─────────────────────────────────────────────────────────────┤
│                       Core Layer                             │
│  ┌───────┐  ┌───────┐  ┌────────┐  ┌─────────────────────┐ │
│  │ Theme │  │  API  │  │ Config │  │      Utilities      │ │
│  └───────┘  └───────┘  └────────┘  └─────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

### Tasarım Prensipleri

#### 1. Single Responsibility Principle (SRP)

- Her bileşen tek bir iş yapmalı
- Ekranlar yalnızca UI rendering
- Servisler yalnızca API iletişimi
- Hook'lar yalnızca state yönetimi

#### 2. Separation of Concerns

- UI bileşenleri: `components/`
- İş mantığı: `hooks/`
- Veri erişimi: `services/`
- Konfigürasyon: `core/`

#### 3. Composition over Inheritance

- Atomik bileşenler (Button, Card, etc.)
- Moleküler bileşenler (StatCard, WeatherCard)
- Feature bileşenleri (Dashboard, Stats)

---

## 📁 Dosya ve Klasör Yapısı

```
SolarMonitoringApp/
├── 📄 App.js                    # Ana uygulama giriş noktası
├── 📄 app.json                  # Expo konfigürasyonu
├── 📄 babel.config.js           # Babel yapılandırması
├── 📄 index.js                  # Uygulama kayıt noktası
├── 📄 package.json              # Proje bağımlılıkları
│
├── 📁 assets/                   # Statik varlıklar
│   └── 📁 (resimler, fontlar)
│
└── 📁 src/                      # Kaynak kod
    │
    ├── 📄 index.js              # Barrel export
    │
    ├── 📁 components/           # Paylaşılan UI bileşenleri
    │   ├── 📁 atoms/            # Temel bileşenler
    │   │   ├── Button.js
    │   │   ├── Card.js
    │   │   ├── Skeleton.js
    │   │   ├── AnimatedEntry.js
    │   │   └── index.js
    │   │
    │   ├── 📁 molecules/        # Birleşik bileşenler
    │   │   ├── StatCard.js
    │   │   ├── WeatherCard.js
    │   │   └── index.js
    │   │
    │   ├── ErrorBoundary.js     # Hata yakalama
    │   ├── LoadingScreen.js     # Yükleme ekranı
    │   ├── QuickAccessMenu.js   # Hızlı erişim menüsü
    │   └── index.js
    │
    ├── 📁 core/                 # Çekirdek modüller
    │   ├── 📁 api/              # API istemcisi ve endpoint'ler
    │   │   ├── client.js        # Axios instance
    │   │   ├── endpoints.js     # API endpoint tanımları
    │   │   └── index.js
    │   │
    │   ├── 📁 config/           # Uygulama konfigürasyonu
    │   │   ├── constants.js     # Sabit değerler
    │   │   ├── thresholds.js    # Eşik değerleri
    │   │   └── index.js
    │   │
    │   └── 📁 theme/            # Tasarım sistemi
    │       ├── colors.js        # Renk paleti
    │       ├── typography.js    # Tipografi
    │       ├── spacing.js       # Boşluk ve gölgeler
    │       └── index.js
    │
    ├── 📁 data/                 # Statik veri ve mock'lar
    │   ├── mockData.js
    │   └── index.js
    │
    ├── 📁 features/             # Feature modülleri
    │   │
    │   ├── 📁 ai/               # AI Hub özelliği
    │   │   ├── AiHubScreen.js
    │   │   ├── components/
    │   │   ├── hooks/
    │   │   └── index.js
    │   │
    │   ├── 📁 dashboard/        # Ana panel özelliği
    │   │   ├── DashboardScreen.js
    │   │   ├── components/
    │   │   │   ├── PanelStatus.js
    │   │   │   ├── QuickStats.js
    │   │   │   └── AlertsWidget.js
    │   │   ├── hooks/
    │   │   │   └── useDashboard.js
    │   │   └── index.js
    │   │
    │   ├── 📁 finance/          # Finansal analiz özelliği
    │   │   ├── FinanceScreen.js
    │   │   ├── components/
    │   │   └── index.js
    │   │
    │   ├── 📁 forecast/         # Tahmin özelliği
    │   │   ├── ForecastScreen.js
    │   │   ├── components/
    │   │   ├── hooks/
    │   │   └── index.js
    │   │
    │   ├── 📁 settings/         # Ayarlar özelliği
    │   │   ├── SettingsScreen.js
    │   │   ├── components/
    │   │   └── index.js
    │   │
    │   ├── 📁 stats/            # İstatistik özelliği
    │   │   ├── StatsScreen.js
    │   │   ├── components/
    │   │   │   ├── PeriodSelector.js
    │   │   │   ├── StatsChart.js
    │   │   │   └── StatsSummary.js
    │   │   ├── hooks/
    │   │   │   └── useStats.js
    │   │   └── index.js
    │   │
    │   ├── 📁 suggestions/      # Öneriler özelliği
    │   │   ├── SuggestionsScreen.js
    │   │   ├── components/
    │   │   └── index.js
    │   │
    │   ├── 📁 welcome/          # Hoşgeldin ekranı
    │   │   ├── WelcomeScreen.js
    │   │   └── index.js
    │   │
    │   └── 📄 index.js          # Features barrel export
    │
    ├── 📁 hooks/                # Paylaşılan hook'lar
    │   ├── usePolling.js        # Periyodik veri çekme
    │   ├── useRefresh.js        # Pull-to-refresh
    │   └── index.js
    │
    ├── 📁 navigation/           # Navigasyon yapılandırması
    │   └── AppNavigator.js      # Ana navigator
    │
    ├── 📁 services/             # API servisleri
    │   ├── aiService.js         # AI API çağrıları
    │   ├── alertService.js      # Uyarı servisi
    │   ├── analyticsService.js  # İstatistik servisi
    │   ├── forecastService.js   # Tahmin servisi
    │   ├── healthService.js     # Sağlık kontrolü
    │   ├── solarService.js      # Solar panel servisi
    │   ├── weatherService.js    # Hava durumu servisi
    │   └── index.js
    │
    └── 📁 utils/                # Yardımcı fonksiyonlar
        ├── formatters.js        # Veri formatlama
        ├── validators.js        # Doğrulama fonksiyonları
        └── index.js
```

---

## 📦 Bağımlılıklar

### Üretim Bağımlılıkları (dependencies)

```json
{
  "@react-native-async-storage/async-storage": "2.2.0",
  "@react-navigation/bottom-tabs": "^7.9.0",
  "@react-navigation/native": "^7.1.26",
  "@react-navigation/native-stack": "^7.9.0",
  "axios": "^1.13.2",
  "axios-retry": "^4.5.0",
  "babel-preset-expo": "~54.0.9",
  "expo": "~54.0.30",
  "expo-linear-gradient": "~15.0.8",
  "expo-status-bar": "~3.0.9",
  "lodash": "^4.17.21",
  "lottie-react-native": "~7.3.1",
  "lucide-react-native": "^0.562.0",
  "phosphor-react-native": "^3.0.2",
  "react": "19.1.0",
  "react-native": "0.81.5",
  "react-native-chart-kit": "^6.12.0",
  "react-native-safe-area-context": "~5.6.0",
  "react-native-screens": "~4.16.0",
  "react-native-svg": "^15.12.1"
}
```

### Bağımlılık Açıklamaları

| Bağımlılık               | Amaç                             | Kategori   |
| ------------------------ | -------------------------------- | ---------- |
| `axios`                  | HTTP istekleri için              | Networking |
| `axios-retry`            | Başarısız istekleri yeniden dene | Networking |
| `async-storage`          | Kalıcı yerel depolama            | Storage    |
| `react-navigation/*`     | Ekranlar arası geçiş             | Navigation |
| `expo-linear-gradient`   | Gradyan arka planlar             | UI         |
| `lottie-react-native`    | Mikro-animasyonlar               | Animation  |
| `phosphor-react-native`  | Modern ikonlar                   | UI         |
| `react-native-chart-kit` | Veri görselleştirme              | Charts     |
| `react-native-svg`       | SVG rendering                    | Graphics   |

---

## 🎨 Özellikler ve Ekranlar

### 1. 🏠 Dashboard (Ana Ekran)

**Dosya:** `src/features/dashboard/DashboardScreen.js`

**Özellikler:**

- Anlık panel durumu (voltaj, verimlilik)
- Durum rozetleri (Normal, Uyarı, Kritik, Gece)
- Hızlı istatistikler grid'i
- Aktif uyarılar listesi
- Pull-to-refresh desteği
- Real-time veri güncelleme

**Hook:** `useDashboard()`

- Anlık veri çekme
- Polling mekanizması
- Hata yönetimi

### 2. 📊 İstatistikler (Stats)

**Dosya:** `src/features/stats/StatsScreen.js`

**Özellikler:**

- Periyod seçici (Saatlik/Günlük/Haftalık/Aylık/Yıllık)
- Interaktif grafikler
- Özet kartları (Maks, Min, Ortalama)
- Trend analizi
- Veri export seçenekleri

**Hook:** `useStats(deviceId, period)`

- Periyoda göre veri çekme
- Veri normalizasyonu
- Özet hesaplama

### 3. 🔮 Tahmin (Forecast)

**Dosya:** `src/features/forecast/ForecastScreen.js`

**Özellikler:**

- Saatlik voltaj tahminleri
- Hava durumu faktörü gösterimi
- Güven aralıkları
- 7 günlük tahmin
- Mevsimsel analiz

### 4. 🤖 AI Hub

**Dosya:** `src/features/ai/AiHubScreen.js`

**Özellikler:**

- Gemini 2.0 Flash entegrasyonu
- Akıllı optimizasyon önerileri
- Panel bakım uyarıları
- Doğal dil soru-cevap
- Bağlamsal analiz

### 5. ⚙️ Ayarlar (Settings)

**Dosya:** `src/features/settings/SettingsScreen.js`

**Özellikler:**

- Cihaz ID yapılandırması
- Backend URL ayarları
- Bildirim tercihleri
- Elektrik birim fiyatı
- Panel kapasitesi
- Tema seçimi

### 6. 💰 Finansal Analiz (Finance)

**Dosya:** `src/features/finance/FinanceScreen.js`

**Özellikler:**

- Günlük/Aylık/Yıllık tasarruf
- Amortisman hesabı
- Kâra geçiş tahmini
- Fatura simülasyonu

### 7. 💡 Öneriler (Suggestions)

**Dosya:** `src/features/suggestions/SuggestionsScreen.js`

**Özellikler:**

- Panel temizlik önerileri
- Yağmur beklentisi bildirimleri
- Bakım takvimi
- Verimlilik ipuçları

### 8. 👋 Hoşgeldin (Welcome)

**Dosya:** `src/features/welcome/WelcomeScreen.js`

**Özellikler:**

- İlk kullanım onboarding
- Uygulama tanıtımı
- Hızlı kurulum

---

## 🔌 Servisler ve API Entegrasyonu

### API İstemcisi (Axios)

**Dosya:** `src/core/api/client.js`

```javascript
// Temel konfigürasyon
const apiClient = axios.create({
  baseURL: "http://<backend-ip>:8000",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Retry stratejisi
axiosRetry(apiClient, {
  retries: 3,
  retryDelay: axiosRetry.exponentialDelay,
  retryCondition: (error) =>
    axiosRetry.isNetworkOrIdempotentRequestError(error),
});
```

### Servis Yapısı

| Servis               | Dosya                 | Sorumluluk               |
| -------------------- | --------------------- | ------------------------ |
| **solarService**     | `solarService.js`     | Anlık panel verisi       |
| **analyticsService** | `analyticsService.js` | İstatistik sorguları     |
| **forecastService**  | `forecastService.js`  | Tahmin verileri          |
| **weatherService**   | `weatherService.js`   | Hava durumu entegrasyonu |
| **alertService**     | `alertService.js`     | Uyarı yönetimi           |
| **aiService**        | `aiService.js`        | AI öneri sistemi         |
| **healthService**    | `healthService.js`    | Backend sağlık kontrolü  |

### Endpoint Tanımları

```javascript
const ENDPOINTS = {
  // Anlık Durum
  REALTIME: (deviceId) => `/api/v1/analytics/realtime/${deviceId}`,

  // İstatistikler
  HOURLY: (deviceId) => `/api/v1/analytics/hourly/${deviceId}`,
  DAILY: (deviceId) => `/api/v1/analytics/daily/${deviceId}`,
  WEEKLY: (deviceId) => `/api/v1/analytics/weekly/${deviceId}`,
  MONTHLY: (deviceId) => `/api/v1/analytics/monthly/${deviceId}`,
  YEARLY: (deviceId) => `/api/v1/analytics/yearly/${deviceId}`,

  // Tahmin
  FORECAST_HOURLY: (deviceId) => `/api/v1/forecast/hourly/${deviceId}`,
  FORECAST_DAILY: (deviceId) => `/api/v1/forecast/daily/${deviceId}`,
  WEATHER: "/api/v1/forecast/weather",

  // Uyarılar
  ALERTS: (deviceId) => `/api/v1/alerts/${deviceId}`,
  ALERTS_HISTORY: (deviceId) => `/api/v1/alerts/history/${deviceId}`,

  // AI
  AI_SUGGESTION: "/api/v1/ai/suggestion",

  // Sistem
  HEALTH: "/api/v1/health",
};
```

---

## 🎨 Tema ve Tasarım Sistemi

### Renk Paleti

```javascript
// src/core/theme/colors.js

export const colors = {
  // Birincil Renkler
  primary: {
    main: "#2ECC71", // Solar Green
    light: "#58D68D",
    dark: "#27AE60",
    contrast: "#FFFFFF",
  },

  // İkincil Renkler
  secondary: {
    main: "#F39C12", // Energy Orange
    light: "#F5B041",
    dark: "#D68910",
  },

  // Durum Renkleri
  status: {
    success: "#27AE60",
    warning: "#F39C12",
    error: "#E74C3C",
    info: "#3498DB",
  },

  // Nötr Renkler
  neutral: {
    white: "#FFFFFF",
    background: "#F8F9FA",
    card: "#FFFFFF",
    border: "#E9ECEF",
    textPrimary: "#1A1A2E",
    textSecondary: "#6C757D",
    textMuted: "#ADB5BD",
  },

  // Gradyanlar
  gradients: {
    solar: ["#2ECC71", "#27AE60"],
    sunset: ["#F39C12", "#E74C3C"],
    sky: ["#3498DB", "#2980B9"],
  },
};
```

### Tipografi

```javascript
// src/core/theme/typography.js

export const typography = {
  fontFamily: {
    regular: "System",
    medium: "System",
    bold: "System",
  },

  fontSize: {
    xs: 10,
    sm: 12,
    md: 14,
    lg: 16,
    xl: 18,
    xxl: 24,
    hero: 32,
  },

  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
};
```

### Boşluk ve Gölgeler

```javascript
// src/core/theme/spacing.js

export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const borderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
};

export const shadows = {
  sm: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  lg: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
};
```

---

## 🧭 Navigasyon Yapısı

### Navigasyon Mimarisi

```
┌─────────────────────────────────────────────────┐
│              Stack Navigator (Root)             │
│                                                 │
│  ┌───────────────────────────────────────────┐  │
│  │         Tab Navigator (Main)              │  │
│  │                                           │  │
│  │  ┌──────┐ ┌──────┐ ┌────────┐ ┌────────┐ │  │
│  │  │ Ana  │ │ İst. │ │ Tahmin │ │   AI   │ │  │
│  │  │ Sayfa│ │atist.│ │        │ │  Hub   │ │  │
│  │  └──────┘ └──────┘ └────────┘ └────────┘ │  │
│  │                                           │  │
│  │  ┌────────────────────────┐              │  │
│  │  │        Ayarlar         │              │  │
│  │  └────────────────────────┘              │  │
│  └───────────────────────────────────────────┘  │
│                                                 │
│  ┌───────────────────────────────────────────┐  │
│  │           Stack Screens                   │  │
│  │  ┌─────────────┐  ┌─────────────────────┐ │  │
│  │  │ Suggestions │  │       Finance       │ │  │
│  │  └─────────────┘  └─────────────────────┘ │  │
│  └───────────────────────────────────────────┘  │
└─────────────────────────────────────────────────┘
```

### Tab Konfigürasyonu

```javascript
const TAB_CONFIG = [
  { name: "Dashboard", label: "Ana Sayfa", Icon: House },
  { name: "Stats", label: "İstatistik", Icon: ChartBar },
  { name: "Forecast", label: "Tahmin", Icon: CalendarBlank },
  { name: "AiHub", label: "AI Hub", Icon: Brain },
  { name: "Settings", label: "Ayarlar", Icon: Gear },
];
```

### Özel Tab Bar Özellikleri

- ✨ Glassmorphism tasarım
- 🎯 Animasyonlu aktif gösterge
- 📱 iOS/Android uyumlu safe area
- ⚡ Scale ve opacity animasyonları
- 🫧 Floating tasarım

---

## 📈 Geliştirme Aşamaları

### Faz 1: Temel Altyapı ✅

- [x] Expo projesi kurulumu
- [x] Temel navigasyon yapısı
- [x] Tema ve tasarım sistemi
- [x] API istemcisi kurulumu
- [x] Temel bileşenler (atoms)

### Faz 2: Core Özellikler ✅

- [x] Dashboard ekranı
- [x] İstatistik ekranı
- [x] Gerçek zamanlı veri entegrasyonu
- [x] Pull-to-refresh
- [x] Hata yönetimi

### Faz 3: Gelişmiş Özellikler ✅

- [x] Tahmin ekranı
- [x] Hava durumu entegrasyonu
- [x] AI Hub entegrasyonu
- [x] Finansal analiz
- [x] Akıllı öneriler

### Faz 4: Polish & Optimizasyon 🔄

- [x] Animasyonlar ve mikro-etkileşimler
- [x] Performans optimizasyonu
- [ ] Offline destek
- [ ] Push bildirimleri
- [ ] Widget desteği

### Faz 5: Gelişmiş Özellikler 📋

- [ ] Sesli asistan entegrasyonu
- [ ] Apple Watch / WearOS desteği
- [ ] Smart Home entegrasyonu
- [ ] Sosyal özellikler (leaderboard)

---

## 🚀 Kurulum ve Çalıştırma

### Gereksinimler

- Node.js >= 18.x
- npm >= 9.x veya yarn >= 1.22.x
- Expo CLI
- Android Studio / Xcode (emülatör için)
- Expo Go (fiziksel cihaz için)

### Kurulum Adımları

```bash
# 1. Proje dizinine git
cd SolarMonitoringApp

# 2. Bağımlılıkları yükle
npm install

# 3. Expo development server başlat
npm start

# 4. Platform seçenekleri:
# - Android: 'a' tuşuna bas veya `npm run android`
# - iOS: 'i' tuşuna bas veya `npm run ios`
# - Web: 'w' tuşuna bas veya `npm run web`
```

### Ortam Değişkenleri

Backend URL'ini güncellemek için `src/core/api/client.js` dosyasında:

```javascript
const API_BASE_URL = "http://<BACKEND-IP>:8000";
```

### Hızlı Başlatma (Root Dizinden)

```bash
# Windows
start.bat

# Bu komut:
# 1. Backend'i başlatır (FastAPI)
# 2. Frontend'i başlatır (Expo)
```

---

## 🔮 Gelecek Planları

### Kısa Vadeli (1-3 Ay)

- [ ] Offline mod ve veri senkronizasyonu
- [ ] Push bildirim sistemi
- [ ] iOS ve Android widget'ları
- [ ] Koyu tema desteği

### Orta Vadeli (3-6 Ay)

- [ ] Apple Watch companion app
- [ ] Wear OS companion app
- [ ] Siri/Google Assistant entegrasyonu
- [ ] HomeKit/Google Home entegrasyonu

### Uzun Vadeli (6-12 Ay)

- [ ] Sosyal özellikler (mahalle liderlik tablosu)
- [ ] Gamification (eco puanlar, rozetler)
- [ ] Çoklu panel yönetimi
- [ ] Marketplace (enerji ticareti mock)

---

## 📞 İletişim ve Destek

**Proje Reposu:** [GitHub - Solar Panel Monitoring App](https://github.com/NuhDemir/solar-panel-monitoring-app)

**Lisans:** MIT License

---

> 📝 **Not:** Bu dokümantasyon, projenin mevcut durumunu yansıtmaktadır ve geliştirme sürecinde güncellenebilir.
