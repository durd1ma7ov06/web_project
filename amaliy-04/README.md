# 🎓 4-Amaliy Ish: Semestr loyihasini JavaScript bilan jonlantirish

> **Fan:** Web dasturlashga kirish (5-semestr)  
> **Ta'lim muassasasi:** Abu Rayhon Beruniy nomidagi Urganch davlat universiteti  
> **Kafedra:** Dasturiy injiniring  
> **Loyiha nomi:** **IELTIX** — *Sun'iy intellekt (AI) asosidagi imtihon platformasi*  
> **Mavzu:** Ma'lumotlar, DOM va interaktiv komponentlar  

---

## 📌 1. Loyiha haqida va Ishning Maqsadi

Ushbu amaliy ish 2-amaliy ishdagi **IELTIX** semestr loyihasining mantiqiy davomi hisoblanadi. Loyihaning asosiy maqsadi:
* JavaScript-da massivlar va obyektlar bilan ishlash, massiv metodlarini (`map`, `filter`, `reduce`, `sort`, `find`) chuqur o'rganish va amalda qo'llash;
* Veb-sahifa kontentini HTML-da qo'lda yozmasdan, to'liq JavaScript orqali dinamik (`document.createElement`) yaratish;
* DOM daraxti bilan ishlash, matnlarni faqat `textContent` orqali chiqarib, **XSS (Cross-Site Scripting)** xurujlarining oldini olish;
* Foydalanuvchi bilan ishlaydigan zamonaviy, interaktiv komponentlarni (jonli qidiruv, dinamik filtr, ko'p qirrali saralash, modal oynalar, forma tekshiruvi, tungi rejim, mobil menyu, sevimlilar tizimi, FAQ akkordeon) pure Vanilla JavaScript-da yaratish.

---

## 📂 2. Fayl Tuzilmasi

Loyiha talab qilingan standart fayl tuzilmasiga qat'iy muvofiq shakllantirilgan:

```
web-dasturlash/
└── amaliy-04/
    ├── index.html         ← Bosh sahifa (Akkordeon, tungi rejim, mobil menyu)
    ├── katalog.html       ← Ma'lumotlar JS orqali chiqadigan sahifa (Statistika, qidiruv, filtr, modal)
    ├── aloqa.html         ← JS orqali tekshiriladigan forma sahifasi
    ├── css/
    │   └── style.css      ← To'liq CSS uslublar (Dark mode, modal, kartalar, akkordeon)
    ├── js/
    │   ├── data.js        ← 12 ta obyektdan iborat massiv va statistika hisob-kitoblari
    │   ├── katalog.js     ← createElement orqali chiqarish, birgalikda ishlovchi qidiruv, filtr, saralash
    │   └── ui.js          ← Modal oyna, event delegation, forma tekshiruvi, dark mode, sevimlilar, FAQ
    ├── rasmlar/           ← Kurslar va platforma uchun sifatli rasmlar hamda SVG illyustratsiyalar
    └── README.md          ← Loyiha hisoboti, mezonlar va metodlar joylashuvi
```

---

## ⚙️ 3. Ishlatilgan Massiv Metodlari va Ularning Joylashuvi

`js/data.js` va `js/katalog.js` fayllarida amaliy topshiriq talabidagi barcha metodlar to'liq qo'llanilgan:

| Metod nomi | Qaysi faylda | Aniq qator / Funksiya | Nima maqsadda qo'llanilgan |
|---|---|---|---|
| **`map()`** | `js/data.js` | `barchaKursNomlari` va `unikalKategoriyalar` | Massivdagi obyektlardan faqat kurs nomlarini ajratib olish va unikal kategoriyalar ro'yxatini shakllantirishda. |
| **`filter()`** | `js/data.js`<br>`js/katalog.js` | `mavjudKurslar`<br>`yangila()` funksiyasi | Faqat qabul ochiq (`mavjud === true`) kurslarni ajratish; nom va teg bo'yicha jonli qidiruvda moslarini saralash; kategoriya bo'yicha filtrlash. |
| **`reduce()`** | `js/data.js` | `hisoblaStatistika()` funksiyasi | Barcha kurslarning narxlari yig'indisini hisoblab, o'rtacha narxni chiqarish; eng qimmat kursni aniqlash; faol kurslar sonini sanash. |
| **`sort()`** | `js/data.js`<br>`js/katalog.js` | `yangila()` funksiyasi | Kurslarni narx bo'yicha o'sish (`(a, b) => a.narx - b.narx`), kamayish (`b.narx - a.narx`), va nom bo'yicha alifbo tartibida (`localeCompare`) saralash. |
| **`find()`** | `js/data.js` | `kursniIdBoyichaTop(id)`<br>`bepulSinovKursi` | Kartadagi "Batafsil" tugmasi bosilganda ID bo'yicha kurs obyektini bir zumda topish hamda 0 so'mlik bepul sinov kursini aniqlash. |

---

## 🚀 4. Bajarilgan Asosiy Imkoniyatlar Ro'yxati

### A Qism — Ma'lumotlar: Massivlar va Obyektlar
* **12 ta boy obyekt:** Har bir obyektda `id`, `nom`, `kategoriya`, `narx`, `mavjud`, `rasm`, `teglar` (massiv), `daraja`, `davomiylik`, `tavsif` xususiyatlari mavjud.
* **Statistika bloki (`katalog.html`):** Sahifa yuqorisida 4 ta ko'rsatkich (Jami kurslar, O'rtacha narx, Eng qimmat VIP kurs, Qabul ochiq kurslar) `reduce()` va `find()` yordamida dinamik hisoblanib turadi.

### B Qism — DOM: Dinamik Chiqarish, Qidiruv, Filtr, Saralash
* **Qo'lda HTML yo'q:** Barcha kartalar `document.createElement()` orqali yaratiladi.
* **Kombinatsiyalangan qidiruv, filtr va saralash:** Foydalanuvchi bir vaqtning o'zida matn yozsa, kategoriya tanlasa, checkbox belgilasa va saralashni o'zgartirsa — barchasi birgalikda uzluksiz ishlaydi.
* **XSS xavfsizligi:** Foydalanuvchi kiritgan har qanday ma'lumot va massiv matnlari faqat `textContent` orqali xavfsiz chiqariladi (`innerHTML` ga foydalanuvchi matni qo'yilmaydi).
* **Natija yo'q holati (Empty State):** Mos kurs topilmasa, «Hech narsa topilmadi» qutisi chiqadi va hisoblagich `0` ni ko'rsatadi.

### C Qism — Interaktiv UI Komponentlar
* **Majburiy 1 — Modal Oyna:** "Batafsil ko'rish" tugmasi bosilganda kurs tafsilotlari bilan modal ochiladi. Yopish: `×` tugmasi, parda (overlay) ustiga bosish va `Escape` tugmasi.
* **Majburiy 2 — Event Delegation:** Har bir kartaga alohida tinglovchi qo'yilmagan, bitta ota `#kurslar-konteyneri` orqali `e.target.closest(".btn-batafsil")` va `e.target.closest(".btn-sevimli")` tutiladi.
* **Majburiy 3 — Forma Tekshiruvi (`aloqa.html`):** 
  * `e.preventDefault()` bilan sahifa qayta yuklanishi to'xtatilgan;
  * Ism bo'shligi va uzunligi tekshiriladi;
  * Email formati maxsus Regex orqali tekshiriladi;
  * Telefon formati `+998XXXXXXXXX` (9 ta raqam) Regex orqali tekshiriladi;
  * Maydon ostida qizil xato matnlari chiqadi, xato tuzatilganda avtomatik o'chadi;
  * Muvaffaqiyatli topshirilganda yashil banner chiqadi va forma tozalanadi (`form.reset()`).
* **Tanlov Komponentlari (Barcha 4 tasi bajarilgan):**
  1. *Mobil menyu (Hamburger menu):* Kichik ekranlarda menyuni silliq ochish-yopish.
  2. *Tungi rejim (Dark Mode):* 🌙 / ☀️ tugmasi, sozlama `localStorage` da saqlanadi.
  3. *«Sevimlilar» tizimi:* Kartalarda yurakcha tugmasi, hisoblagich bilan `localStorage` da saqlanadi, alohida modalda ko'rish va o'chirish imkoni mavjud.
  4. *FAQ Akkordeon:* Bosh sahifada ko'p beriladigan savollar paneli (ochilib-yopilish animatsiyasi).

---

## 🛡️ 5. Himoya Savollari va Kod Sirlari

1. **`map` va `forEach` farqi:** `map()` yangi massiv qaytaradi, `forEach()` esa hech narsa qaytarmaydi (`undefined`), faqat tsikl aylantirish uchun xizmat qiladi.
2. **`filter` va `find` farqi:** `filter()` shartga mos **barcha** elementlardan iborat massiv qaytaradi. `find()` esa shartga mos kelgan **eng birinchi** element obyektining o'zini (yoki topilmasa `undefined`) qaytaradi.
3. **`reduce` dagi boshlang'ich qiymat:** Akkumulyatorning dastlabki holatini belgilash uchun kerak (masalan, sonlarni yig'ishda `0`, obyektlar yig'ishda `{}`). Berilmasa, massivning 0-elementini boshlang'ich deb oladi.
4. **Nega `sort()` raqamlarni noto'g'ri saralaydi?** Chunki standart `sort()` raqamlarni satrga (string) aylantirib, ularning UTF-16 kod birligi bo'yicha taqqoslaydi (masalan, `"100"` so'zi `"2"` dan kichik deb topiladi). To'g'ri saralash uchun `(a, b) => a - b` taqqoslash funksiyasi beriladi.
5. **`textContent` va `innerHTML` farqi:** `innerHTML` HTML teglarini parse qilib ekranga chiqaradi, bu esa xaker kiritgan zararli `<script>` kodlarni bajarib yuborishi mumkin (XSS xavfi). `textContent` esa har qanday yozuvni sof xom matn deb qabul qiladi va xavfsiz hisoblanadi.
6. **`Event Delegation` va `e.target.closest()`:** Har bir tugmaga alohida `addEventListener` qo'yilsa, xotira ko'p sarflanadi va yangi yaratilgan kartalarda hodisa ishlamay qoladi. Shu sababli tinglovchi bitta umumiy ota konteynerga qo'yiladi. `e.target.closest()` esa foydalanuvchi tugma ichidagi piktogramma yoki matnga bosganda ham asosiy tugma elementini aniqlab beradi.

---
© 2026 Urganch davlat universiteti · Dasturiy injiniring kafedrasi · 4-Amaliy ish
