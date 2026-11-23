/**
 * ============================================================================
 * 4-AMALIY ISH: B QISM — DOM: KONTENTNI CHIQARISH, QIDIRUV, FILTR, SARALASH
 * Fan: Web dasturlashga kirish (5-semestr)
 * Mavzu: IELTIX — Sun'iy intellekt asosidagi imtihon platformasi
 * ============================================================================
 * 
 * Ushbu faylda:
 * 1. Kartalar HTML da qo'lda yozilmaydi — document.createElement orqali yaratiladi.
 * 2. Qidiruv: nom va teglar bo'yicha input hodisasida katta-kichik harf farqlanmasdan filtrlash.
 * 3. Kategoriya filtri: select yoki filtr tugmalari orqali.
 * 4. Saralash: narx o'sishi, kamayishi, nom bo'yicha A-Z va Z-A tartibida (sort).
 * 5. Qidiruv, filtr va saralash BIRGALIKDA ishlaydi (kombinatsiyalangan).
 * 6. Natija topilmasa «Hech narsa topilmadi» xabari chiqadi, ko'rsatilayotgan son yangilanadi.
 * 7. Matnlar faqat textContent orqali chiqariladi — foydalanuvchi ma'lumotlari innerHTML ga
 *    qo'yilmaydi (XSS xavfsizligi kafolatlangan).
 */

document.addEventListener("DOMContentLoaded", () => {
    // Agar sahifada katalog konteyneri bo'lmasa (masalan, index.html yoki aloqa.html bo'lsa), to'xtatish
    const konteyner = document.getElementById("kurslar-konteyneri");
    if (!konteyner) return;

    // DOM elementlarini tanlab olish
    const qidiruvInput = document.getElementById("qidiruv-input");
    const kategoriyaFiltr = document.getElementById("kategoriya-filtr");
    const mavjudFiltr = document.getElementById("mavjud-filtr");
    const saralashTanlov = document.getElementById("saralash-tanlov");
    const filtrTozalashTugma = document.getElementById("filtr-tozalash-btn");
    const natijaSoniEl = document.getElementById("natija-soni");
    const boshHolatEl = document.getElementById("bosh-holat");

    // Statistika DOM elementlari (reduce va find natijalari uchun)
    const statJamiEl = document.getElementById("stat-jami");
    const statOrtachaEl = document.getElementById("stat-ortacha");
    const statEngQimmatEl = document.getElementById("stat-eng-qimmat");
    const statMavjudEl = document.getElementById("stat-mavjud");

    /**
     * Boshlang'ich umumiy statistikani sahifadagi bloklarga chiqarish
     */
    function statistikaKorsat(royxat) {
        if (typeof hisoblaStatistika !== "function") return;
        const stat = hisoblaStatistika(royxat);

        if (statJamiEl) statJamiEl.textContent = stat.jami;
        if (statOrtachaEl) statOrtachaEl.textContent = stat.ortachaNarx.toLocaleString("uz-UZ") + " so'm";
        if (statEngQimmatEl) {
            statEngQimmatEl.textContent = stat.engQimmatNom + " (" + stat.engQimmatNarx.toLocaleString("uz-UZ") + " so'm)";
            statEngQimmatEl.title = stat.engQimmatNom;
        }
        if (statMavjudEl) statMavjudEl.textContent = stat.mavjudSoni + " ta kurs";
    }

    /**
     * 1 & 6. Bitta kurs kartasini createElement va textContent orqali yaratish (XSS xavfsiz)
     * @param {Object} kurs 
     * @returns {HTMLElement} article.karta
     */
    function kartaYarat(kurs) {
        // Asosiy karta konteyneri
        const karta = document.createElement("article");
        karta.className = "karta karta-kurs";
        karta.dataset.id = String(kurs.id);
        karta.dataset.kategoriya = kurs.kategoriya;

        // Agar mavjud bo'lmasa yoki maxsus holatda bo'lsa belgi qo'yish
        if (!kurs.mavjud) {
            const belgi = document.createElement("span");
            belgi.className = "karta-belgi belgi-qizil";
            belgi.textContent = "Qabul yopiq";
            karta.append(belgi);
        } else if (kurs.narx === 0) {
            const belgi = document.createElement("span");
            belgi.className = "karta-belgi belgi-yashil";
            belgi.textContent = "BEPUL SINOV";
            karta.append(belgi);
        } else if (kurs.narx >= 400000) {
            const belgi = document.createElement("span");
            belgi.className = "karta-belgi belgi-oltin";
            belgi.textContent = "VIP GRANT";
            karta.append(belgi);
        }

        // Karta rasmi konteyneri
        const rasmQuti = document.createElement("div");
        rasmQuti.className = "karta-rasm-quti";

        const rasm = document.createElement("img");
        rasm.src = kurs.rasm;
        rasm.alt = kurs.nom;
        rasm.loading = "lazy";
        rasm.className = "kurs-rasmi";
        rasmQuti.append(rasm);
        karta.append(rasmQuti);

        // Karta tanasi
        const tana = document.createElement("div");
        tana.className = "karta-tana";

        // Kategoriya nishoni va daraja
        const metaUstki = document.createElement("div");
        metaUstki.className = "kurs-meta-ustki";

        const katNishon = document.createElement("span");
        katNishon.className = "kategoriya-nishon kategoriya-" + kurs.kategoriya;
        katNishon.textContent = kurs.kategoriya.toUpperCase();

        const darajaMatn = document.createElement("span");
        darajaMatn.className = "kurs-daraja";
        darajaMatn.textContent = kurs.daraja || "B1-C1";

        metaUstki.append(katNishon, darajaMatn);
        tana.append(metaUstki);

        // Kurs nomi (h3) — textContent orqali (XSS xavfsiz!)
        const sarlavha = document.createElement("h3");
        sarlavha.className = "kurs-nomi";
        sarlavha.textContent = kurs.nom;
        tana.append(sarlavha);

        // Qisqa tavsif
        const tavsif = document.createElement("p");
        tavsif.className = "kurs-qisqa-tavsif";
        tavsif.textContent = kurs.tavsif;
        tana.append(tavsif);

        // Teglar ro'yxati (har bir teg textContent bilan)
        if (Array.isArray(kurs.teglar) && kurs.teglar.length > 0) {
            const teglarQuti = document.createElement("div");
            teglarQuti.className = "kurs-teglar";
            kurs.teglar.forEach(teg => {
                const tegSpan = document.createElement("span");
                tegSpan.className = "teg-belgisi";
                tegSpan.textContent = "#" + teg;
                teglarQuti.append(tegSpan);
            });
            tana.append(teglarQuti);
        }

        // Narx va muddat
        const narxQuti = document.createElement("div");
        narxQuti.className = "karta-narx-quti";

        const narxQiymat = document.createElement("div");
        narxQiymat.className = "karta-narx";
        if (kurs.narx === 0) {
            narxQiymat.textContent = "Bepul";
            narxQiymat.classList.add("matn-bepul");
        } else {
            narxQiymat.textContent = kurs.narx.toLocaleString("uz-UZ") + " so'm";
            const davr = document.createElement("small");
            davr.textContent = " / kurs";
            narxQiymat.append(davr);
        }

        const davomiylik = document.createElement("span");
        davomiylik.className = "kurs-davomiylik";
        davomiylik.textContent = "⏱ " + (kurs.davomiylik || "4 hafta");

        narxQuti.append(narxQiymat, davomiylik);
        tana.append(narxQuti);

        // Pastki tugmalar (Batafsil modal va Sevimlilar tugmasi)
        const amallarQuti = document.createElement("div");
        amallarQuti.className = "karta-amallar-qatori";

        // Batafsil tugmasi (Modalni ochish uchun)
        const batafsilTugma = document.createElement("button");
        batafsilTugma.type = "button";
        batafsilTugma.className = "tugma-havola btn-batafsil";
        batafsilTugma.dataset.kursId = String(kurs.id);
        batafsilTugma.textContent = "Batafsil ko'rish";

        // Sevimlilarga qo'shish tugmasi (C qism tanlov)
        const sevimliTugma = document.createElement("button");
        sevimliTugma.type = "button";
        sevimliTugma.className = "btn-sevimli";
        sevimliTugma.dataset.kursId = String(kurs.id);
        sevimliTugma.setAttribute("aria-label", "Sevimlilarga qo'shish yoki o'chirish");

        // LocalStorage tekshirish (Sevimli yoki yo'qligi)
        let sevimlilar = [];
        try {
            sevimlilar = JSON.parse(localStorage.getItem("ieltix_sevimlilar") || "[]");
        } catch {
            sevimlilar = [];
        }
        const sevimlimi = sevimlilar.includes(kurs.id);
        sevimliTugma.textContent = sevimlimi ? "❤️" : "🤍";
        if (sevimlimi) sevimliTugma.classList.add("faol-sevimli");

        amallarQuti.append(batafsilTugma, sevimliTugma);
        tana.append(amallarQuti);

        karta.append(tana);
        return karta;
    }

    /**
     * Berilgan ro'yxatni konteynerga createElement orqali chiqarish
     * @param {Array} royxat 
     */
    function chiqar(royxat) {
        // Eski elementlarni tozalash
        konteyner.innerHTML = "";

        // Natijalar sonini yangilash
        if (natijaSoniEl) {
            natijaSoniEl.textContent = royxat.length;
        }

        // Agar natija bo'lmasa "Hech narsa topilmadi" xabari
        if (royxat.length === 0) {
            if (boshHolatEl) boshHolatEl.classList.remove("yashirin");
            return;
        } else {
            if (boshHolatEl) boshHolatEl.classList.add("yashirin");
        }

        // Har bir element uchun karta yasab konteynerga qo'shish
        royxat.forEach(kurs => {
            const karta = kartaYarat(kurs);
            konteyner.append(karta);
        });
    }

    /**
     * 2, 3, 4, 5. QIDIRUV, FILTR VA SARALASHNING BIRGALIKDA ISHLASHI
     */
    function yangila() {
        if (!Array.isArray(window.mahsulotlar)) return;

        let natija = [...window.mahsulotlar];

        // 1. Qidiruv filtri (input bo'yicha katta-kichik harf farqlanmaydi)
        const qidiruvMatni = qidiruvInput ? qidiruvInput.value.toLowerCase().trim() : "";
        if (qidiruvMatni) {
            natija = natija.filter(kurs => {
                const nomMos = kurs.nom.toLowerCase().includes(qidiruvMatni);
                const tavsifMos = kurs.tavsif.toLowerCase().includes(qidiruvMatni);
                const tegMos = Array.isArray(kurs.teglar) && 
                    kurs.teglar.some(t => t.toLowerCase().includes(qidiruvMatni));
                return nomMos || tavsifMos || tegMos;
            });
        }

        // 2. Kategoriya filtri
        const tanlanganKategoriya = kategoriyaFiltr ? kategoriyaFiltr.value : "barchasi";
        if (tanlanganKategoriya && tanlanganKategoriya !== "barchasi") {
            natija = natija.filter(kurs => kurs.kategoriya === tanlanganKategoriya);
        }

        // 3. Faqat qabul ochiq (mavjud) kurslar filtri
        if (mavjudFiltr && mavjudFiltr.checked) {
            natija = natija.filter(kurs => kurs.mavjud === true);
        }

        // 4. Saralash (sort)
        const saralashTuri = saralashTanlov ? saralashTanlov.value : "standart";
        switch (saralashTuri) {
            case "narx-osish":
                natija.sort((a, b) => a.narx - b.narx);
                break;
            case "narx-kamayish":
                natija.sort((a, b) => b.narx - a.narx);
                break;
            case "nom-az":
                natija.sort((a, b) => a.nom.localeCompare(b.nom, "uz"));
                break;
            case "nom-za":
                natija.sort((a, b) => b.nom.localeCompare(a.nom, "uz"));
                break;
            case "standart":
            default:
                natija.sort((a, b) => a.id - b.id);
                break;
        }

        // Natijalarni DOM ga chiqarish va statistikani yangilash
        chiqar(natija);
        statistikaKorsat(natija);
    }

    // Filtrni tozalash tugmasi
    if (filtrTozalashTugma) {
        filtrTozalashTugma.addEventListener("click", () => {
            if (qidiruvInput) qidiruvInput.value = "";
            if (kategoriyaFiltr) kategoriyaFiltr.value = "barchasi";
            if (mavjudFiltr) mavjudFiltr.checked = false;
            if (saralashTanlov) saralashTanlov.value = "standart";
            yangila();
        });
    }

    // Hodisalarni tinglash (addEventListener orqali, HTML onclick ishlatilmaydi!)
    if (qidiruvInput) qidiruvInput.addEventListener("input", yangila);
    if (kategoriyaFiltr) kategoriyaFiltr.addEventListener("change", yangila);
    if (mavjudFiltr) mavjudFiltr.addEventListener("change", yangila);
    if (saralashTanlov) saralashTanlov.addEventListener("change", yangila);

    // Dastlabki yuklanishda barcha kurslar va statistikani ko'rsatish
    yangila();
});
