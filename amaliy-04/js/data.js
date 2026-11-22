/**
 * ============================================================================
 * 4-AMALIY ISH: A QISM — MA'LUMOTLAR: MASSIVLAR VA OBYEKTLAR
 * Fan: Web dasturlashga kirish (5-semestr)
 * Mavzu: IELTIX — Sun'iy intellekt asosidagi imtihon platformasi
 * Muallif: UrDU Dasturiy injiniring kafedrasi talabasi
 * ============================================================================
 * 
 * Ushbu faylda:
 * 1. Kamida 10 ta (bizda 12 ta) boy obyektdan iborat massiv yaratilgan.
 * 2. Har bir obyektda 6 tadan ortiq xususiyat:
 *    - id (son)
 *    - nom (satr)
 *    - kategoriya (satr)
 *    - narx (son)
 *    - mavjud (boolean: true/false)
 *    - rasm (rasm manzili)
 *    - teglar (massiv)
 *    - daraja (satr)
 *    - davomiylik (satr)
 *    - tavsif (satr)
 * 3. Amalda qo'llangan massiv metodlari:
 *    - map(): barcha kurslar nomlari yoki kategoriyalarni ajratib olish
 *    - filter(): faqat mavjud yoki ma'lum kategoriyadagi kurslarni saralash
 *    - reduce(): jami summa, o'rtacha narx va eng qimmat kursni topish
 *    - sort(): narx yoki nom bo'yicha saralash
 *    - find(): ID yoki bepul kursni qidirib topish
 */

// 1 & 2. Kamida 10 ta obyektdan iborat asosiy ma'lumotlar massivi
const mahsulotlar = [
    {
        id: 1,
        nom: "Foxy AI Speaking Arena (Jonli Suhbat)",
        kategoriya: "speaking",
        narx: 250000,
        mavjud: true,
        rasm: "rasmlar/course-speaking.svg",
        teglar: ["ai", "speaking", "pronunciation", "ielts"],
        daraja: "B1 - C1",
        davomiylik: "4 hafta",
        tavsif: "Sun'iy intellekt repetitori bilan 24/7 jonli muloqot, talaffuz tahlili, IELTS mezonlari asosida tezkor ball va batafsil xatolar tahlili."
    },
    {
        id: 2,
        nom: "IELTS Writing Task 1 & 2 Masterclass",
        kategoriya: "writing",
        narx: 280000,
        mavjud: true,
        rasm: "rasmlar/course-writing.svg",
        teglar: ["writing", "essay", "cambridge", "ai-check"],
        daraja: "B2 - C2",
        davomiylik: "6 hafta",
        tavsif: "Grafik va insholarni Cambridge rubrikasi (Lexical Resource, Coherence, Grammar) bo'yicha 10 soniyada tahlil qilib, 7.5+ variantlarni taklif etish."
    },
    {
        id: 3,
        nom: "Reading Speed & Skimming Pro",
        kategoriya: "reading",
        narx: 180000,
        mavjud: true,
        rasm: "rasmlar/course-reading.svg",
        teglar: ["reading", "skimming", "speed-reading", "vocab"],
        daraja: "B1 - C1",
        davomiylik: "4 hafta",
        tavsif: "Ilmiy matnlarni tez o'qish texnikasi, kalit so'zlarni xatosiz ajratish va intervalli takrorlash (SRS) lug'at moduli."
    },
    {
        id: 4,
        nom: "Listening Accent Mastery (UK, US, AUS)",
        kategoriya: "listening",
        narx: 190000,
        mavjud: true,
        rasm: "rasmlar/course-listening.svg",
        teglar: ["listening", "audio", "accent", "native"],
        daraja: "B1 - C1",
        davomiylik: "3 hafta",
        tavsif: "Britaniya, Avstraliya va AQSh aksentlaridagi audio yozuvlar, shovqinli muhitda eshitish va javoblarni daftarga to'g'ri ko'chirish ko'nikmasi."
    },
    {
        id: 5,
        nom: "Intensiv CEFR & IELTS Grammar Lab",
        kategoriya: "grammar",
        narx: 150000,
        mavjud: true,
        rasm: "rasmlar/course-grammar.svg",
        teglar: ["grammar", "cefr", "inversion", "conditionals"],
        daraja: "A2 - B2",
        davomiylik: "4 hafta",
        tavsif: "Murakkab grammatik tuzilmalar: inversiya, 3-turdagi shart mayli, passiv shakllar va akademik jumlalarni interaktiv mashqlar bilan o'rganish."
    },
    {
        id: 6,
        nom: "Cambridge 15-19 Full Mock Exam Series",
        kategoriya: "mock-test",
        narx: 320000,
        mavjud: true,
        rasm: "rasmlar/course-mock.svg",
        teglar: ["mock-exam", "full-test", "timer", "cambridge"],
        daraja: "B2 - C2",
        davomiylik: "5 hafta",
        tavsif: "Haqiqiy imtihon muhiti, qat'iy vaqt nazorati, 4 ta modul bo'yicha to'liq sinov va shaxsiy kuchli hamda zaif tomonlar diagnostikasi."
    },
    {
        id: 7,
        nom: "Academic Vocabulary Booster (5000 so'z)",
        kategoriya: "reading",
        narx: 140000,
        mavjud: false, // O'rinlar tugagan (mavjud: false namoyishi)
        rasm: "rasmlar/course-vocab.svg",
        teglar: ["vocabulary", "academic", "collocations", "srs"],
        daraja: "B1 - C2",
        davomiylik: "8 hafta",
        tavsif: "Eng muhim akademik 5000 so'z, rasmiy kollokatsiyalar, sinonimik qatorlar va doimiy xotirada saqlash uchun aqlli algoritmlar."
    },
    {
        id: 8,
        nom: "UrDU Talabalari uchun IELTS 7.5+ Grant Rejasi",
        kategoriya: "speaking",
        narx: 450000,
        mavjud: true,
        rasm: "rasmlar/course-grant.svg",
        teglar: ["urdu", "grant", "intensive", "7.5plus"],
        daraja: "B2 - C2",
        davomiylik: "8 hafta",
        tavsif: "Urganch davlat universiteti talabalari uchun maxsus: xalqaro 8.5+ ballik mentor shaxsiy nazorati, haftalik Zoom tahlillari va grant maslahatlari."
    },
    {
        id: 9,
        nom: "Milliy Sertifikat (BBM / DTM) B2/C1 Kursi",
        kategoriya: "grammar",
        narx: 170000,
        mavjud: true,
        rasm: "rasmlar/course-bbm.svg",
        teglar: ["bbm", "dtm", "milliy-sertifikat", "attestatsiya"],
        daraja: "B2 - C1",
        davomiylik: "4 hafta",
        tavsif: "O'zbekiston Bilimni baholash agentligi (DTM) milliy test standarti bo'yicha leksik-grammatik savollarni 100% yechish texnikasi."
    },
    {
        id: 10,
        nom: "IELTS Band 8.0 Insho Generator & Corrector",
        kategoriya: "writing",
        narx: 220000,
        mavjud: false, // O'rinlar to'lgan
        rasm: "rasmlar/course-ai-writing.svg",
        teglar: ["writing", "ai", "corrector", "band8"],
        daraja: "B2 - C2",
        davomiylik: "4 hafta",
        tavsif: "Insholaringizdagi har qanday xatolikni bir zumda tuzatib, Band 8.0 darajasidagi sinonim va sintaktik konstruksiyalar bilan boyituvchi AI tizim."
    },
    {
        id: 11,
        nom: "Fonika va Talaffuz (Pronunciation Master)",
        kategoriya: "speaking",
        narx: 160000,
        mavjud: true,
        rasm: "rasmlar/course-phonetics.svg",
        teglar: ["speaking", "phonetics", "intonation", "native-voice"],
        daraja: "A2 - B2",
        davomiylik: "3 hafta",
        tavsif: "Ingliz tili intonatsiyasi, urg'u (stress), ulangan nutq (connected speech) va fonetik belgilarni to'g'ri o'qish laboratoriyasi."
    },
    {
        id: 12,
        nom: "IELTIX Boshlang'ich Bepul Sinov Darsi",
        kategoriya: "mock-test",
        narx: 0, // Bepul kurs (0 so'm)
        mavjud: true,
        rasm: "rasmlar/course-free.svg",
        teglar: ["free", "bepul", "diagnostic", "test"],
        daraja: "Barcha darajalar",
        davomiylik: "1 kun",
        tavsif: "Platforma imkoniyatlari bilan to'liq tanishish, diagnostik test topshirish va Foxy AI ning shaxsiy tavsiyalarini bepul olish kursi."
    }
];

// ============================================================================
// 3. AMALDA QO'LLANGAN MASSIV METODLARI NAMUNALARI
// ============================================================================

/**
 * 1. map() metodi:
 * Kurslar massividan faqat ularning nomlarini yoki o'zgartirilgan ma'lumotlarni ajratib oladi.
 */
const barchaKursNomlari = mahsulotlar.map(kurs => kurs.nom);

/**
 * Barcha mavjud kategoriyalarni takrorlanishsiz (Set orqali) olishda map() qo'llanilishi:
 */
const unikalKategoriyalar = ["barchasi", ...new Set(mahsulotlar.map(k => k.kategoriya))];

/**
 * 2. filter() metodi:
 * Faqat qabul ochiq (mavjud === true) bo'lgan kurslarni saralab oladi.
 */
const mavjudKurslar = mahsulotlar.filter(kurs => kurs.mavjud === true);

/**
 * 3. reduce() metodi:
 * Massivdagi barcha kurslarning narxlarini yig'adi va o'rtacha qiymatni hisoblaydi.
 */
const jamiNarxSummasi = mahsulotlar.reduce((yigindi, kurs) => yigindi + kurs.narx, 0);
const umumiyOrtachaNarx = Math.round(jamiNarxSummasi / mahsulotlar.length);

/**
 * Eng qimmat kursni reduce() orqali aniqlash:
 */
const engQimmatKursObyekti = mahsulotlar.reduce((engQimmat, kurs) => {
    return kurs.narx > engQimmat.narx ? kurs : engQimmat;
}, mahsulotlar[0]);

/**
 * 4. sort() metodi:
 * Raqamlarni to'g'ri saralash uchun taqqoslash funksiyasi: (a, b) => a - b
 * [Eslatma: Asl massivni o'zgartirmaslik uchun [...mahsulotlar] bilan nusxa olinadi]
 */
const narxBoyichaArzondanQimmatga = [...mahsulotlar].sort((a, b) => a.narx - b.narx);
const nomBoyichaAlifboTartibi = [...mahsulotlar].sort((a, b) => a.nom.localeCompare(b.nom, 'uz'));

/**
 * 5. find() metodi:
 * Shartga mos keluvchi birinchi elementni topadi.
 * Masalan: Bepul kursni topish (narx === 0) yoki ID bo'yicha qidirish.
 */
const bepulSinovKursi = mahsulotlar.find(kurs => kurs.narx === 0);

function kursniIdBoyichaTop(id) {
    return mahsulotlar.find(kurs => kurs.id === Number(id));
}

// ============================================================================
// 4. STATISTIKA HISOBLASH FUNKSIYASI (reduce va find bilan)
// ============================================================================
/**
 * Berilgan kurslar massivi bo'yicha real vaqt statistikasini hisoblaydi.
 * @param {Array} royxat - tahlil qilinadigan kurslar massivi
 * @returns {Object} { jami, ortachaNarx, engQimmat, mavjudSoni, bepulKurs }
 */
function hisoblaStatistika(royxat = mahsulotlar) {
    if (!royxat || royxat.length === 0) {
        return {
            jami: 0,
            ortachaNarx: 0,
            engQimmatNom: "Mavjud emas",
            engQimmatNarx: 0,
            mavjudSoni: 0,
            bepulKursNom: "Mavjud emas"
        };
    }

    // 1. Jami elementlar soni
    const jami = royxat.length;

    // 2. O'rtacha narx (reduce bilan)
    const jamiSumma = royxat.reduce((sum, item) => sum + item.narx, 0);
    const ortachaNarx = Math.round(jamiSumma / jami);

    // 3. Eng qimmat element (reduce bilan)
    const engQimmat = royxat.reduce((max, item) => {
        return item.narx > max.narx ? item : max;
    }, royxat[0]);

    // 4. Mavjud bo'lgan kurslar soni (reduce bilan)
    const mavjudSoni = royxat.reduce((hisob, item) => {
        return item.mavjud ? hisob + 1 : hisob;
    }, 0);

    // 5. Bepul kursni aniqlash (find bilan)
    const bepulKurs = royxat.find(item => item.narx === 0);

    return {
        jami,
        ortachaNarx,
        engQimmatNom: engQimmat.nom,
        engQimmatNarx: engQimmat.narx,
        mavjudSoni,
        bepulKursNom: bepulKurs ? bepulKurs.nom : "Mavjud emas"
    };
}

// Global window obyektiga biriktirish (brauzerda modul xatosiz ishlashi uchun)
if (typeof window !== "undefined") {
    window.mahsulotlar = mahsulotlar;
    window.hisoblaStatistika = hisoblaStatistika;
    window.kursniIdBoyichaTop = kursniIdBoyichaTop;
    window.barchaKursNomlari = barchaKursNomlari;
    window.unikalKategoriyalar = unikalKategoriyalar;
}

// Node.js muhitida test qilish uchun eksport
if (typeof module !== "undefined" && module.exports) {
    module.exports = {
        mahsulotlar,
        hisoblaStatistika,
        kursniIdBoyichaTop,
        barchaKursNomlari,
        unikalKategoriyalar,
        mavjudKurslar,
        jamiNarxSummasi,
        umumiyOrtachaNarx,
        engQimmatKursObyekti,
        bepulSinovKursi
    };
}
