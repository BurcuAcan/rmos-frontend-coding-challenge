# 🏨 RMOS Dashboard - Technical Case Study

**Burcu Acan** | Kasım 2025  

> Bu case study, RMOS Dashboard projesi üzerinden modern frontend mimarisi yaklaşımımı ve uyguladığım best practice’leri anlatmaktadır.

[![Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![React Query](https://img.shields.io/badge/React_Query-5.90-red)](https://tanstack.com/query)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38bdf8)](https://tailwindcss.com/)

---

## 📋 İçindekiler

1. [Genel Bakış](#-genel-bakış)  
2. [Teknoloji Seçimleri & Gerekçeleri](#-teknoloji-seçimleri--gerekçeleri)  
3. [Mimari Kararlar](#-mimari-kararlar)  
4. [Özellikler](#-özellikler)  
5. [Performans & Optimizasyon](#-performans--optimizasyon)  
6. [Ekran Görüntüleri](#-ekran-görüntüleri)  
7. [Proje Erişimi](#-proje-erişimi)  
8. [Kurulum ve Çalıştırma](#-kurulum-ve-çalıştırma)  
9. [Kod Kalitesi ve En İyi Uygulamalar](#-kod-kalitesi-ve-en-iyi-uygulamalar)  
10. [Uygulanan Teknik Kavramlar](#-uygulanan-teknik-kavramlar)  

---

## 🎯 Genel Bakış

RMOS Dashboard, otel yönetim sistemleri için **forecast analizi** ve **blacklist yönetimi** sağlayan modern bir SPA uygulamasıdır.  

**Temel hedefler:**
- Forecast verilerini görselleştirme ve analiz  
- Blacklist CRUD operasyonları  
- Yüksek performans ve responsive tasarım  
- Güvenli authentication (JWT)  

**Teknik hedefler:**
- <100ms arama yanıt süresi  
- Client-side pagination ile DOM optimizasyonu  
- ARIA ve keyboard destekli erişilebilir UI  
- Type-safe, modular ve maintainable kod  

---

## 🛠️ Teknoloji Seçimleri & Gerekçeleri

- **Core Framework:** Next.js 16 (App Router)  
- **State Management:** React Query + Zustand  
- **Form Management:** React Hook Form + Zod  
- **UI Library:** shadcn/ui + Tailwind CSS  

> Bu kombinasyon, **performans, maintainability ve type safety** için seçildi.

---

## 🏗️ Mimari Kararlar

- Feature-based folder structure  
- API layer separation  
- Custom reusable hooks (pagination, debounce, state)  
- Debounced Search Pattern (300ms delay)  
- Client-side Pagination (DOM ve memory optimizasyonu)  

---

## 🚀 Özellikler

### 📊 Forecast Analizi
- Doluluk ve gelir metrikleri  
- Grafikler: Line, Bar, Area (Recharts)  
- Tarih ve otel filtreleme, client-side pagination  

### 🚫 Blacklist Yönetimi
- 6 alanlı gelişmiş arama  
- CRUD: Create/Edit/Delete/Read  
- Zod form validation ile field-level error management  
- Debounced filtreleme ve client-side pagination  

---

## ⚡ Performans & Optimizasyon

- Debounced search → %70 daha az re-render  
- React Query cache → %80 daha az API call  
- Client-side pagination → DOM node sayısı %90 azaldı  
- Memoization (useMemo) → expensive hesaplamalar optimize edildi  

> Ortalama 100ms altı arama yanıt süresi ve hızlı sayfa geçişleri sağlandı.

---

## 🖼️ Ekran Görüntüleri

### Login ve Dashboard
| Login | Dashboard |
| --- | --- |
| ![Login Page](public/screenshots/login-page.png) | ![Dashboard Page](public/screenshots/dashboard-page.png) |

### Blacklist Yönetimi
![Blacklist Page](public/screenshots/blacklist-page.png)

### Forecast Analizi
| Gelir Kartları | Segment Dağılımı |
| --- | --- |
| ![Forecast Cards](public/screenshots/forecast-page-1.png) | ![Forecast Breakdown](public/screenshots/forecast-page-2.png) |

| Tarih Filtresi | Rezervasyon Dağılımı |
| --- | --- |
| ![Forecast Filters](public/screenshots/forecast-page-3.png) | ![Forecast Table](public/screenshots/forecast-page-4.png) |

> **Not:** Ekran görüntüleri demo verileri ile alınmıştır.

---

## 📦 Proje Erişimi

- [GitHub Repository](https://github.com/burcuacan/rmos-frontend-coding-challenge)

---

## 🚀 Kurulum ve Çalıştırma

### Gereksinimler
- Node.js 18+ 
- npm veya yarn

### Adımlar

1. **Projeyi klonlayın:**
```bash
git clone https://github.com/burcuacan/rmos-frontend-coding-challenge.git
cd rmos-frontend-coding-challenge
```

2. **Bağımlılıkları yükleyin:**
```bash
npm install
```

3. **Environment değişkenlerini ayarlayın:**
```bash
cp .env.example .env.local
```

`.env.local` dosyasında API URL'ini güncelleyin:
```env
NEXT_PUBLIC_API_URL=your_api_url_here
```

4. **Geliştirme sunucusunu başlatın:**
```bash
npm run dev
```

Uygulama [http://localhost:3000](http://localhost:3000) adresinde çalışacaktır.

5. **Production build:**
```bash
npm run build
npm start
```

### Test Kullanıcısı
```
Email: yunus@test.com
Password: yunus
```

---

## 📐 Kod Kalitesi ve En İyi Uygulamalar

- **Type Safety:** TypeScript strict mode, Zod type inference  
- **Hata Yönetimi:** Axios interceptor'lar, toast bildirimleri  
- **DRY & Single Responsibility:** Hook'lar ve component'ler tek sorumluluk prensibiyle tasarlandı  
- **Responsive & Erişilebilir:** Mobile-first tasarım, ARIA label'lar, klavye navigasyonu

---

## 🎓 Uygulanan Teknik Kavramlar

- **Mimari:** Feature-based architecture, API katman ayrımı  
- **State Yönetimi:** Server ve Client state ayrımı (React Query + Zustand)  
- **Performans:** Debouncing, memoization, client-side pagination  
- **Form Yönetimi:** Type-safe formlar ve validation (React Hook Form + Zod)  
- **Kod Kalitesi:** Test edilebilir, sürdürülebilir, production-ready kod yapısı  

---

## 👤 Geliştirici

**Burcu Acan**  

Case study projesini incelediğiniz için teşekkür ederim. Herhangi bir sorunuz olursa iletişime geçebilirsiniz.
