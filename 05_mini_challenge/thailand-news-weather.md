# Thailand News & Weather Dashboard - Implementation Guide

## 🎯 Project Overview
สร้างเว็บไซต์ HTML แบบ single-page ที่แสดงข้อมูลสภาพอากาศและข่าวล่าสุดของประเทศไทยแบบ real-time โดยใช้ HTML, CSS, และ JavaScript พร้อม Public APIs

## 🚀 Quick Start Command for Copilot

### Option 1: One-Command Creation
สั่ง Copilot สร้างโปรเจกต์ในคำสั่งเดียว:

```
Create a Thailand News & Weather Dashboard web application with the following requirements:
- Real-time weather data for major Thai cities (Bangkok, Chiang Mai, Phuket, etc.) using Open-Meteo API (no API key required)
- Latest Thailand news headlines using RSS2JSON with Thai RSS feeds (Thai PBS, Sanook, Matichon)
- Auto-refresh every 10 minutes
- Responsive design that works on mobile and desktop
- Thai and English language support
- All functionality in a single HTML file (inline CSS and JavaScript)
Follow the user stories and acceptance criteria in thailand-news-weather.md
```

### Option 2: Step-by-Step Build
```bash
# สร้างโฟลเดอร์โปรเจกต์
mkdir thailand-dashboard && cd thailand-dashboard

# สร้างไฟล์หลัก
touch index.html

# เปิดในเบราว์เซอร์
open index.html
# หรือ start local server
python -m http.server 8000
```

---

## 📋 User Stories & Acceptance Criteria

### Epic 1: สภาพอากาศ (Weather)

#### User Story 1: ดูสภาพอากาศปัจจุบัน
**As a** user  
**I want to** see current weather for major Thai cities  
**So that** I can plan my activities accordingly

**Acceptance Criteria:**
- **Given** I open the dashboard
- **When** the page loads
- **Then** I should see weather cards for Bangkok, Chiang Mai, Phuket, and Chiang Rai
- **And** each card shows temperature (°C), weather condition, humidity, and wind speed
- **And** weather icons are displayed for each condition
- **And** last updated timestamp is shown

#### User Story 2: เลือกเมืองที่ต้องการดู
**As a** user  
**I want to** search and view weather for any Thai city  
**So that** I can check weather for my specific location

**Acceptance Criteria:**
- **Given** I am on the weather section
- **When** I type a city name in the search box and press Enter
- **Then** weather data for that city should appear on the dashboard
- **And** if the city is not found, a friendly error message should be shown

#### User Story 3: พยากรณ์อากาศ 5 วัน
**As a** user  
**I want to** see a 5-day weather forecast  
**So that** I can plan ahead

**Acceptance Criteria:**
- **Given** I click on a weather card for any city
- **When** the detail view opens
- **Then** I should see a 5-day forecast with daily high/low temperatures
- **And** each day shows weather icon and brief description

---

### Epic 2: ข่าวสาร (News)

#### User Story 4: ดูข่าวล่าสุดของไทย
**As a** user  
**I want to** see the latest news headlines from Thailand  
**So that** I stay informed about current events

**Acceptance Criteria:**
- **Given** I open the dashboard
- **When** the page loads
- **Then** I should see at least 10 latest Thai news headlines
- **And** each headline shows title, source, publication time, and a thumbnail image
- **And** clicking a headline opens the full article in a new tab

#### User Story 5: กรองข่าวตามหมวดหมู่
**As a** user  
**I want to** filter news by category (General, Technology, Business, Sports, Entertainment)  
**So that** I can find news relevant to my interests

**Acceptance Criteria:**
- **Given** I am on the news section
- **When** I click a category tab
- **Then** only news articles in that category should be displayed
- **And** the active category should be visually highlighted

#### User Story 6: ค้นหาข่าว
**As a** user  
**I want to** search for specific news topics  
**So that** I can find articles related to specific subjects

**Acceptance Criteria:**
- **Given** I am on the news section
- **When** I type keywords in the search box and press Enter
- **Then** news articles matching those keywords should be displayed
- **And** if no results are found, an empty state message should appear

---

### Epic 3: UX และ Auto-Refresh

#### User Story 7: อัปเดตข้อมูลอัตโนมัติ
**As a** user  
**I want to** have data refreshed automatically  
**So that** I always see the latest information without manually reloading

**Acceptance Criteria:**
- **Given** I am viewing the dashboard
- **When** 10 minutes have passed since the last update
- **Then** weather and news data should automatically refresh
- **And** a loading spinner should appear during refresh
- **And** last updated time should update after successful refresh

#### User Story 8: Dark/Light Mode
**As a** user  
**I want to** toggle between dark and light mode  
**So that** I can use the app comfortably in different lighting conditions

**Acceptance Criteria:**
- **Given** I click the theme toggle button
- **When** I switch to dark mode
- **Then** the entire interface should switch to a dark color scheme
- **And** my preference should be saved in localStorage

---

## 🛠 Technical Requirements

### APIs ที่ใช้

| API | ข้อมูล | Free Tier |
|-----|--------|-----------|
| [OpenWeatherMap](https://openweathermap.org/api) | Weather data | 60 calls/min |
| [GNews API](https://gnews.io/) | News headlines | 100 requests/day |
| [Open-Meteo](https://open-meteo.com/) | Weather (no key needed) | Unlimited |
| [RSS2JSON](https://rss2json.com/) | Thai RSS feeds | Free |

> 💡 **Tip:** ใช้ Open-Meteo สำหรับ weather (ไม่ต้องใช้ API key) และใช้ RSS2JSON กับ RSS feeds ของข่าวไทย เช่น Thai PBS, BBC Thai เพื่อหลีกเลี่ยงการใช้ API key

### Frontend Specifications
- **HTML5** single-page application (ไฟล์เดียว)
- **CSS3** with CSS Grid, Flexbox, CSS Variables, Animations
- **Vanilla JavaScript** (ES6+) — fetch API, async/await
- **No external frameworks** (ไม่ใช้ React, Vue, etc.)
- **Responsive design** (Mobile-first)

### Thai Cities (Default)
```javascript
const THAI_CITIES = [
  { name: "Bangkok", nameTH: "กรุงเทพฯ", lat: 13.7563, lon: 100.5018 },
  { name: "Chiang Mai", nameTH: "เชียงใหม่", lat: 18.7883, lon: 98.9853 },
  { name: "Phuket", nameTH: "ภูเก็ต", lat: 7.8804, lon: 98.3923 },
  { name: "Chiang Rai", nameTH: "เชียงราย", lat: 19.9105, lon: 99.8406 },
  { name: "Khon Kaen", nameTH: "ขอนแก่น", lat: 16.4419, lon: 102.8360 },
  { name: "Hat Yai", nameTH: "หาดใหญ่", lat: 7.0078, lon: 100.4757 },
];
```

---

## 📝 Complete Implementation Command for Copilot

```
Create a complete Thailand News & Weather Dashboard as a single HTML file with the following specifications:

FILE: index.html (single file with inline <style> and <script>)

LAYOUT (CSS Grid):
┌──────────────────────────────────────────────┐
│  🇹🇭 Thailand Live Dashboard   [🌙 Dark Mode] │
│  Last updated: 10:30 AM  [🔄 Refresh]        │
├──────────────────────────────────────────────┤
│  🌤 WEATHER                                   │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐        │
│  │Bangkok  │ │Ch.Mai   │ │Phuket   │  ...   │
│  │32°C ☀️  │ │28°C 🌧  │ │30°C ⛅  │        │
│  │Humidity │ │Wind     │ │         │        │
│  └─────────┘ └─────────┘ └─────────┘        │
│  🔍 Search city...                           │
├──────────────────────────────────────────────┤
│  📰 THAILAND NEWS                            │
│  [General] [Tech] [Business] [Sports] [Ent] │
│  🔍 Search news...                           │
│  ┌────────────────────────────────────────┐  │
│  │ [img] Headline title...      BBC Thai  │  │
│  │       2 hours ago                      │  │
│  └────────────────────────────────────────┘  │
│  (repeat for 10 articles)                    │
└──────────────────────────────────────────────┘

HTML STRUCTURE:
- Single <html> file with <style> in <head> and <script> before </body>
- Semantic HTML5: <header>, <main>, <section>, <article>, <footer>
- Accessibility: ARIA labels, role attributes, alt text for images
- Meta tags: viewport, description, charset

CSS STYLING:
- CSS Custom Properties (variables) for theming
- Dark/Light mode using [data-theme] attribute on <html>
- Responsive grid: 2 columns on mobile, 3 on tablet, 6 on desktop for weather
- Weather cards with gradient backgrounds based on condition (sunny=orange, rainy=blue, etc.)
- News cards with thumbnail, hover effect, and skeleton loading animation
- Smooth transitions for all interactive elements
- Thai font support (use Google Fonts: Sarabun)

JAVASCRIPT FUNCTIONALITY:
1. Weather Module (using Open-Meteo API - no key required):
   - fetchWeather(lat, lon) → returns current temperature, condition, humidity, windspeed
   - renderWeatherCards() → renders all 6 city cards
   - searchCity(name) → adds city to dashboard
   - getWeatherIcon(code) → returns emoji icon for WMO weather code
   - 5-day forecast on card click (modal or expand)

2. News Module (using RSS2JSON with Thai RSS feeds):
   - RSS FEEDS to use:
     * Thai PBS: https://rss.thaipbs.or.th/news/latest
     * Sanook: https://www.sanook.com/news/rss/
     * Matichon: https://www.matichon.co.th/feed
   - fetchNews(category) → fetches from RSS2JSON API
   - renderNewsCards(articles) → renders news list
   - filterNewsByCategory(category) → client-side filter
   - searchNews(keyword) → client-side search through loaded articles

3. App Controller:
   - init() → load weather + news on page load
   - autoRefresh() → setInterval every 10 minutes
   - toggleTheme() → switch dark/light, save to localStorage
   - showLoading(section) / hideLoading(section)
   - showError(message)

FEATURES TO IMPLEMENT:
✅ Weather cards for 6 Thai cities
✅ City search for weather
✅ 5-day forecast
✅ Latest news from Thai RSS feeds
✅ News category filter tabs
✅ News keyword search
✅ Auto-refresh every 10 minutes
✅ Dark/Light mode toggle (saved in localStorage)
✅ Skeleton loading animation
✅ Last updated timestamp
✅ Error handling with retry button
✅ Responsive mobile-first design
✅ Thai language labels
✅ Weather condition icons (emoji-based, no external icon lib)

Please create the complete index.html file with all features implemented and working.
```

---

## 🎨 Design Reference

### Color Palette
```css
:root {
  /* Light Mode */
  --bg-primary: #f0f4f8;
  --bg-card: #ffffff;
  --text-primary: #1a202c;
  --text-secondary: #718096;
  --accent: #3182ce;
  --weather-sunny: linear-gradient(135deg, #f6d365 0%, #fda085 100%);
  --weather-rainy: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  --weather-cloudy: linear-gradient(135deg, #bdc3c7 0%, #2c3e50 100%);
}

[data-theme="dark"] {
  --bg-primary: #1a202c;
  --bg-card: #2d3748;
  --text-primary: #f7fafc;
  --text-secondary: #a0aec0;
}
```

### WMO Weather Code to Icon Mapping
```javascript
const WEATHER_ICONS = {
  0: "☀️",   // Clear sky
  1: "🌤️",  // Mainly clear
  2: "⛅",   // Partly cloudy
  3: "☁️",   // Overcast
  45: "🌫️", // Fog
  51: "🌦️", // Drizzle: Light
  61: "🌧️", // Rain: Slight
  71: "❄️",  // Snow
  80: "🌦️", // Rain showers
  95: "⛈️", // Thunderstorm
};
```

---

## ✅ Testing Checklist

### Weather Tests
- [ ] All 6 city cards load on page start
- [ ] Temperature displays in Celsius
- [ ] Humidity and wind speed are shown
- [ ] City search finds a new city and displays weather
- [ ] Invalid city shows error message
- [ ] Weather icon matches the condition
- [ ] 5-day forecast shows on card click

### News Tests
- [ ] At least 10 news articles load on page start
- [ ] News thumbnails display (or placeholder on error)
- [ ] Clicking article opens in new tab
- [ ] Category filter shows relevant news
- [ ] Search returns matching results
- [ ] Empty search state shown when no results

### General Tests
- [ ] Auto-refresh triggers after 10 minutes
- [ ] Loading spinner shows during data fetch
- [ ] Dark mode toggles correctly
- [ ] Dark mode preference persists after reload
- [ ] Responsive layout works on 320px screen
- [ ] Last updated timestamp is accurate
- [ ] No console errors in browser DevTools

---

## 🚀 Quick Start for Developers

```bash
# 1. สร้างโฟลเดอร์
mkdir thailand-dashboard && cd thailand-dashboard

# 2. ให้ Copilot สร้างไฟล์ index.html ตาม prompt ด้านบน

# 3. รัน local server เพื่อหลีกเลี่ยง CORS issues
python -m http.server 8000
# หรือ
npx serve .
# หรือ
npx live-server

# 4. เปิดเบราว์เซอร์ไปที่ http://localhost:8000
```

> ⚠️ **หมายเหตุ:** ต้องรันผ่าน local server (ไม่ใช่เปิด file:// โดยตรง) เพราะ Fetch API จะมีปัญหา CORS เมื่อเรียกใช้งานจาก file protocol

---

## 🎯 Success Criteria

โปรเจกต์ถือว่าสำเร็จเมื่อ:
1. ✅ หน้าเว็บโหลดและแสดงสภาพอากาศของ 6 เมืองในไทยได้ทันที
2. ✅ แสดงข่าวล่าสุดจากแหล่งข่าวไทยอย่างน้อย 10 รายการ
3. ✅ ข้อมูลอัปเดตอัตโนมัติทุก 10 นาที
4. ✅ ใช้งานได้บนมือถือและ Desktop
5. ✅ Dark/Light mode ทำงานได้และจำค่าที่เลือกไว้
6. ✅ ไม่มี error ใน browser console
7. ✅ โหลดหน้าเว็บภายใน 3 วินาที
8. ✅ ทั้งหมดอยู่ในไฟล์ HTML ไฟล์เดียว

---

**🎯 Goal:** สร้าง Thailand News & Weather Dashboard ที่สมบูรณ์และใช้งานได้จริงภายใน 20 นาทีด้วยความช่วยเหลือของ GitHub Copilot
