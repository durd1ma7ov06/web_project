/**
 * ============================================================================
 * 4-AMALIY ISH: C QISM — INTERAKTIV UI KOMPONENTLAR
 * Fan: Web dasturlashga kirish (5-semestr)
 * Mavzu: IELTIX — Sun'iy intellekt asosidagi imtihon platformasi
 * ============================================================================
 * 
 * Ushbu faylda:
 * 1. MAJBURIY 1: Modal oyna:
 *    - Kartadagi "Batafsil ko'rish" bosilganda tanlangan element ma'lumotlari bilan ochiladi.
 *    - Yopish yo'llari: "×" tugmasi, fon ustiga (overlay) bosish, Escape klavishi.
 * 2. MAJBURIY 2: Event delegation:
 *    - Karta tugmalari uchun bitta umumiy ota konteynerga tinglovchi qo'yilgan.
 *    - e.target.closest(".btn-batafsil") va e.target.closest(".btn-sevimli") orqali tutiladi.
 * 3. MAJBURIY 3: Forma tekshiruvi (aloqa.html):
 *    - preventDefault() bilan yuborish to'xtatiladi.
 *    - Har bir maydon ostida xato matni (bo'sh maydon, email regex, telefon +998XXXXXXXXX regex, matn uzunligi).
 *    - Hammasi to'g'ri bo'lsa, chiroyli muvaffaqiyat xabari chiqib, forma tozalanadi.
 * 4. TANLOV KOMPONENTLARI (4 tasi ham to'liq qilingan):
 *    - 1. Mobil menyu (Hamburger menu) ochish-yopish.
 *    - 2. Tungi rejim (Dark mode) — tanlov localStorage da saqlanadi.
 *    - 3. «Sevimlilar» tizimi — hisoblagich bilan, localStorage da saqlanadi.
 *    - 4. Akkordeon (FAQ — «Ko'p beriladigan savollar») komponenti.
 */

document.addEventListener("DOMContentLoaded", () => {

    // ========================================================================
    // TANLOV 1: TUNGI REJIM (DARK MODE) + LOCALSTORAGE
    // ========================================================================
    const temaTugma = document.getElementById("tema-almashtirgich");
    const TEMA_KALITI = "ieltix_tema";

    function temaQolla(tema) {
        if (tema === "tungi") {
            document.body.classList.add("tungi-rejim");
            if (temaTugma) {
                temaTugma.textContent = "☀️ Kunduzgi";
                temaTugma.setAttribute("aria-label", "Kunduzgi rejimga o'tish");
            }
        } else {
            document.body.classList.remove("tungi-rejim");
            if (temaTugma) {
                temaTugma.textContent = "🌙 Tungi rejim";
                temaTugma.setAttribute("aria-label", "Tungi rejimga o'tish");
            }
        }
    }

    // Saqlangan temani tiklash
    const saqlanganTema = localStorage.getItem(TEMA_KALITI) || "kunduzgi";
    temaQolla(saqlanganTema);

    if (temaTugma) {
        temaTugma.addEventListener("click", () => {
            const yangiTema = document.body.classList.contains("tungi-rejim") ? "kunduzgi" : "tungi";
            localStorage.setItem(TEMA_KALITI, yangiTema);
            temaQolla(yangiTema);
        });
    }

    // ========================================================================
    // TANLOV 2: MOBIL MENYU (HAMBURGER BUTTON)
    // ========================================================================
    const hamburgerTugma = document.getElementById("hamburger-tugma");
    const mobilMenyu = document.getElementById("asosiy-menyu");

    if (hamburgerTugma && mobilMenyu) {
        hamburgerTugma.addEventListener("click", () => {
            const ochiqmi = mobilMenyu.classList.toggle("menyu-ochiq");
            hamburgerTugma.classList.toggle("faol", ochiqmi);
            hamburgerTugma.setAttribute("aria-expanded", String(ochiqmi));
        });

        // Menyu havolasi bosilganda menyuni avtomatik yopish
        mobilMenyu.addEventListener("click", (e) => {
            if (e.target.tagName === "A") {
                mobilMenyu.classList.remove("menyu-ochiq");
                hamburgerTugma.classList.remove("faol");
                hamburgerTugma.setAttribute("aria-expanded", "false");
            }
        });
    }

    // ========================================================================
    // TANLOV 3: «SEVIMLILAR» TIZIMI (LOCALSTORAGE + HISOBLAGICH)
    // ========================================================================
    const SEVIMLILAR_KALITI = "ieltix_sevimlilar";

    function olinganSevimlilar() {
        try {
            return JSON.parse(localStorage.getItem(SEVIMLILAR_KALITI) || "[]");
        } catch {
            return [];
        }
    }

    function yangilaSevimlilarHisoblagich() {
        const sevimlilar = olinganSevimlilar();
        const hisoblagichlar = document.querySelectorAll(".sevimlilar-soni-belgi");
        hisoblagichlar.forEach(belgi => {
            belgi.textContent = sevimlilar.length;
            belgi.style.display = sevimlilar.length > 0 ? "inline-flex" : "none";
        });
    }

    yangilaSevimlilarHisoblagich();

    function almashtirSevimli(kursId, tugmaElement) {
        let sevimlilar = olinganSevimlilar();
        const id = Number(kursId);
        const index = sevimlilar.indexOf(id);

        if (index > -1) {
            sevimlilar.splice(index, 1);
            if (tugmaElement) {
                tugmaElement.textContent = "🤍";
                tugmaElement.classList.remove("faol-sevimli");
            }
        } else {
            sevimlilar.push(id);
            if (tugmaElement) {
                tugmaElement.textContent = "❤️";
                tugmaElement.classList.add("faol-sevimli");
            }
        }

        localStorage.setItem(SEVIMLILAR_KALITI, JSON.stringify(sevimlilar));
        yangilaSevimlilarHisoblagich();
    }

    // Sevimlilar modali tugmasi (Header da)
    const sevimlilarOchishTugma = document.getElementById("sevimlilar-ochish-btn");
    const sevimlilarModal = document.getElementById("sevimlilar-modal");
    const sevimlilarKonteyner = document.getElementById("sevimlilar-royxat-joyi");

    if (sevimlilarOchishTugma && sevimlilarModal) {
        sevimlilarOchishTugma.addEventListener("click", () => {
            sevimlilarModaliniOch();
        });
    }

    function sevimlilarModaliniOch() {
        if (!sevimlilarModal || !sevimlilarKonteyner) return;
        const sevimlilarIds = olinganSevimlilar();
        sevimlilarKonteyner.innerHTML = "";

        if (sevimlilarIds.length === 0) {
            const boshMatn = document.createElement("p");
            boshMatn.className = "matn-ikkinchi matn-markazda";
            boshMatn.textContent = "Hozircha sevimlilar ro'yxatida hech qanday kurs yo'q.";
            sevimlilarKonteyner.append(boshMatn);
        } else {
            const kurslar = Array.isArray(window.mahsulotlar) ? window.mahsulotlar : [];
            const tanlanganKurslar = kurslar.filter(k => sevimlilarIds.includes(k.id));

            tanlanganKurslar.forEach(kurs => {
                const qator = document.createElement("div");
                qator.className = "sevimli-qator-element";

                const chapQism = document.createElement("div");
                chapQism.className = "sevimli-qator-chap";

                const rasm = document.createElement("img");
                rasm.src = kurs.rasm;
                rasm.alt = kurs.nom;
                rasm.className = "sevimli-mini-rasm";

                const matnQuti = document.createElement("div");
                const nomEl = document.createElement("strong");
                nomEl.textContent = kurs.nom;
                const narxEl = document.createElement("span");
                narxEl.className = "sevimli-mini-narx";
                narxEl.textContent = kurs.narx === 0 ? "Bepul" : kurs.narx.toLocaleString("uz-UZ") + " so'm";

                matnQuti.append(nomEl, narxEl);
                chapQism.append(rasm, matnQuti);

                const ochirishBtn = document.createElement("button");
                ochirishBtn.type = "button";
                ochirishBtn.className = "btn-kichik btn-ochirish";
                ochirishBtn.textContent = "O'chirish";
                ochirishBtn.addEventListener("click", () => {
                    almashtirSevimli(kurs.id, null);
                    sevimlilarModaliniOch(); // Qayta chizish
                    // Agar sahifada karta bo'lsa uning yurakchasini ham yangilash
                    const kartaTugma = document.querySelector(`.btn-sevimli[data-kurs-id="${kurs.id}"]`);
                    if (kartaTugma) {
                        kartaTugma.textContent = "🤍";
                        kartaTugma.classList.remove("faol-sevimli");
                    }
                });

                qator.append(chapQism, ochirishBtn);
                sevimlilarKonteyner.append(qator);
            });
        }

        sevimlilarModal.classList.remove("yashirin");
        document.body.style.overflow = "hidden";
    }

    // ========================================================================
    // MAJBURIY 1: MODAL OYNA (BATAFSIL)
    // ========================================================================
    const kursModal = document.getElementById("kurs-modal");
    const modalYopishTugma = document.getElementById("modal-yopish-btn");
    const modalKontentKonteyner = document.getElementById("modal-dinamik-kontent");

    /**
     * Modal oynani yopish funksiyasi
     */
    function modalniYop() {
        if (kursModal) kursModal.classList.add("yashirin");
        if (sevimlilarModal) sevimlilarModal.classList.add("yashirin");
        document.body.style.overflow = ""; // Skrollni qaytarish
    }

    /**
     * Modal oynani ochish va tanlangan kurs ma'lumotlarini chiqarish
     * @param {Object} kurs 
     */
    function modalniOch(kurs) {
        if (!kursModal || !modalKontentKonteyner) return;

        // Kontentni tozalash
        modalKontentKonteyner.innerHTML = "";

        // Modal ichidagi sarlavha qismi
        const sarlavhaQuti = document.createElement("div");
        sarlavhaQuti.className = "modal-kurs-bosh";

        const rasm = document.createElement("img");
        rasm.src = kurs.rasm;
        rasm.alt = kurs.nom;
        rasm.className = "modal-kurs-rasm";

        const infoQuti = document.createElement("div");
        infoQuti.className = "modal-kurs-asos";

        const katNishon = document.createElement("span");
        katNishon.className = "kategoriya-nishon kategoriya-" + kurs.kategoriya;
        katNishon.textContent = kurs.kategoriya.toUpperCase();

        const sarlavha = document.createElement("h2");
        sarlavha.className = "modal-kurs-nomi";
        sarlavha.textContent = kurs.nom;

        const narx = document.createElement("div");
        narx.className = "modal-kurs-narx";
        narx.textContent = kurs.narx === 0 ? "BEPUL SINOV" : kurs.narx.toLocaleString("uz-UZ") + " so'm / to'liq kurs";

        infoQuti.append(katNishon, sarlavha, narx);
        sarlavhaQuti.append(rasm, infoQuti);
        modalKontentKonteyner.append(sarlavhaQuti);

        // Batafsil ma'lumotlar bloki
        const tafsilotlarQuti = document.createElement("div");
        tafsilotlarQuti.className = "modal-kurs-tafsilotlar";

        const tavsifSarlavha = document.createElement("h4");
        tavsifSarlavha.textContent = "Kurs haqida batafsil ma'lumot:";
        const tavsifMatn = document.createElement("p");
        tavsifMatn.textContent = kurs.tavsif;

        tafsilotlarQuti.append(tavsifSarlavha, tavsifMatn);

        // Qo'shimcha parametrlar jadvali/ro'yxati
        const parametrlar = document.createElement("ul");
        parametrlar.className = "modal-parametrlar-royxati";

        const liDaraja = document.createElement("li");
        const strongDaraja = document.createElement("strong");
        strongDaraja.textContent = "O'quv darajasi: ";
        liDaraja.append(strongDaraja, kurs.daraja || "B1 - C1");

        const liDavr = document.createElement("li");
        const strongDavr = document.createElement("strong");
        strongDavr.textContent = "Davomiyligi: ";
        liDavr.append(strongDavr, kurs.davomiylik || "4 hafta");

        const liHolat = document.createElement("li");
        const strongHolat = document.createElement("strong");
        strongHolat.textContent = "Qabul holati: ";
        const holatSpan = document.createElement("span");
        holatSpan.className = kurs.mavjud ? "yashil-matn" : "qizil-matn";
        holatSpan.textContent = kurs.mavjud ? "Ochiq (Joylar mavjud)" : "Yopiq (Guruh to'lgan)";
        liHolat.append(strongHolat, holatSpan);

        parametrlar.append(liDaraja, liDavr, liHolat);
        tafsilotlarQuti.append(parametrlar);

        // Teglar
        if (Array.isArray(kurs.teglar)) {
            const teglarQuti = document.createElement("div");
            teglarQuti.className = "kurs-teglar modalda-teglar";
            kurs.teglar.forEach(teg => {
                const t = document.createElement("span");
                t.className = "teg-belgisi";
                t.textContent = "#" + teg;
                teglarQuti.append(t);
            });
            tafsilotlarQuti.append(teglarQuti);
        }

        // Ariza topshirish havolasi
        const arizaHavola = document.createElement("a");
        arizaHavola.href = "aloqa.html";
        arizaHavola.className = "tugma-havola modal-ariza-tugma";
        arizaHavola.textContent = "Ushbu kursga yozilish →";
        tafsilotlarQuti.append(arizaHavola);

        modalKontentKonteyner.append(tafsilotlarQuti);

        // Modalni ko'rsatish
        kursModal.classList.remove("yashirin");
        document.body.style.overflow = "hidden"; // Orqa fon skrollini to'xtatish
    }

    // Modalni yopish: 1. "×" tugmasi bosilganda
    if (modalYopishTugma) {
        modalYopishTugma.addEventListener("click", modalniYop);
    }

    const sevimlilarYopishBtn = document.getElementById("sevimlilar-yopish-btn");
    if (sevimlilarYopishBtn) {
        sevimlilarYopishBtn.addEventListener("click", modalniYop);
    }

    // Modalni yopish: 2. Modal foni (overlay / backdrop) bosilganda
    [kursModal, sevimlilarModal].forEach(modal => {
        if (modal) {
            modal.addEventListener("click", (e) => {
                // Agar aynan parda (modal-parda) ustiga bosilgan bo'lsa yopish
                if (e.target === modal) {
                    modalniYop();
                }
            });
        }
    });

    // Modalni yopish: 3. Escape (Esc) klavishi bosilganda
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" || e.key === "Esc") {
            modalniYop();
        }
    });

    // ========================================================================
    // MAJBURIY 2: EVENT DELEGATION (OTA KONTEYNERGA TINGLOVCHI)
    // ========================================================================
    const kurslarKonteyneri = document.getElementById("kurslar-konteyneri");

    if (kurslarKonteyneri) {
        kurslarKonteyneri.addEventListener("click", (e) => {
            // 1. "Batafsil" tugmasi bosilganini tekshirish
            const batafsilTugma = e.target.closest(".btn-batafsil");
            if (batafsilTugma) {
                const kursId = batafsilTugma.dataset.kursId;
                if (typeof window.kursniIdBoyichaTop === "function") {
                    const kurs = window.kursniIdBoyichaTop(kursId);
                    if (kurs) modalniOch(kurs);
                }
                return;
            }

            // 2. "Sevimlilar" yurakcha tugmasi bosilganini tekshirish
            const sevimliTugma = e.target.closest(".btn-sevimli");
            if (sevimliTugma) {
                const kursId = sevimliTugma.dataset.kursId;
                almashtirSevimli(kursId, sevimliTugma);
                return;
            }
        });
    }

    // ========================================================================
    // MAJBURIY 3: FORMA TEKSHIRUVI (ALOQA.HTML)
    // ========================================================================
    const arizaFormasi = document.querySelector(".ariza-formasi");

    if (arizaFormasi) {
        const ismInput = document.getElementById("talaba-ism");
        const emailInput = document.getElementById("talaba-email");
        const telInput = document.getElementById("talaba-tel");
        const xabarInput = document.getElementById("talaba-izoh") || document.getElementById("talaba-maqsad");
        const muvaffaqiyatQuti = document.getElementById("forma-muvaffaqiyat");

        // Xatolik xabarini chiqarish yordamchi funksiyasi
        function xatoniKorsat(input, xatoXabar) {
            input.classList.add("input-xato");
            input.classList.remove("input-togri");
            let xatoEl = input.parentElement.querySelector(".xato-matn");
            if (!xatoEl) {
                xatoEl = document.createElement("small");
                xatoEl.className = "xato-matn";
                input.parentElement.append(xatoEl);
            }
            xatoEl.textContent = xatoXabar;
        }

        // Xatolikni tozalash yordamchi funksiyasi
        function xatoniTozala(input) {
            input.classList.remove("input-xato");
            input.classList.add("input-togri");
            const xatoEl = input.parentElement.querySelector(".xato-matn");
            if (xatoEl) {
                xatoEl.textContent = "";
            }
        }

        // Real-time (jonli) tekshiruv input hodisasida
        if (ismInput) {
            ismInput.addEventListener("input", () => {
                if (ismInput.value.trim().length >= 3) {
                    xatoniTozala(ismInput);
                }
            });
        }

        if (emailInput) {
            emailInput.addEventListener("input", () => {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (emailRegex.test(emailInput.value.trim())) {
                    xatoniTozala(emailInput);
                }
            });
        }

        if (telInput) {
            telInput.addEventListener("input", () => {
                const telRegex = /^\+998[0-9]{9}$/;
                if (telRegex.test(telInput.value.trim())) {
                    xatoniTozala(telInput);
                }
            });
        }

        if (xabarInput) {
            xabarInput.addEventListener("input", () => {
                if (xabarInput.value.trim().length >= 10) {
                    xatoniTozala(xabarInput);
                }
            });
        }

        // Formani yuborish (Submit) hodisasi
        arizaFormasi.addEventListener("submit", (e) => {
            // Sahifa qayta yuklanishini to'xtatish
            e.preventDefault();

            let formaYaroqlidir = true;
            let birinchiXatoliMaydon = null;

            // 1. Ismni tekshirish
            if (ismInput) {
                const ism = ismInput.value.trim();
                if (!ism) {
                    xatoniKorsat(ismInput, "Ism va familiyangizni kiritishingiz shart.");
                    formaYaroqlidir = false;
                    if (!birinchiXatoliMaydon) birinchiXatoliMaydon = ismInput;
                } else if (ism.length < 3) {
                    xatoniKorsat(ismInput, "Ism kamida 3 ta harfdan iborat bo'lishi kerak.");
                    formaYaroqlidir = false;
                    if (!birinchiXatoliMaydon) birinchiXatoliMaydon = ismInput;
                } else {
                    xatoniTozala(ismInput);
                }
            }

            // 2. Emailni tekshirish (Regex bilan)
            if (emailInput) {
                const email = emailInput.value.trim();
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!email) {
                    xatoniKorsat(emailInput, "Elektron pochta manzilini kiritishingiz shart.");
                    formaYaroqlidir = false;
                    if (!birinchiXatoliMaydon) birinchiXatoliMaydon = emailInput;
                } else if (!emailRegex.test(email)) {
                    xatoniKorsat(emailInput, "Noto'g'ri email formati! (Masalan: talaba@mail.uz)");
                    formaYaroqlidir = false;
                    if (!birinchiXatoliMaydon) birinchiXatoliMaydon = emailInput;
                } else {
                    xatoniTozala(emailInput);
                }
            }

            // 3. Telefon raqamini tekshirish (+998XXXXXXXXX formati)
            if (telInput) {
                const tel = telInput.value.trim();
                const telRegex = /^\+998[0-9]{9}$/;
                if (!tel) {
                    xatoniKorsat(telInput, "Telefon raqamingizni kiritishingiz shart.");
                    formaYaroqlidir = false;
                    if (!birinchiXatoliMaydon) birinchiXatoliMaydon = telInput;
                } else if (!telRegex.test(tel)) {
                    xatoniKorsat(telInput, "Telefon formati noto'g'ri! Format: +998901234567");
                    formaYaroqlidir = false;
                    if (!birinchiXatoliMaydon) birinchiXatoliMaydon = telInput;
                } else {
                    xatoniTozala(telInput);
                }
            }

            // 4. Xabar / izoh maydoni uzunligi
            if (xabarInput) {
                const xabar = xabarInput.value.trim();
                if (xabar && xabar.length < 10) {
                    xatoniKorsat(xabarInput, "Matn uzunligi kamida 10 ta belgidan iborat bo'lsin.");
                    formaYaroqlidir = false;
                    if (!birinchiXatoliMaydon) birinchiXatoliMaydon = xabarInput;
                } else {
                    xatoniTozala(xabarInput);
                }
            }

            // Agar xato bo'lsa birinchi xatoli maydonga fokus berish
            if (!formaYaroqlidir) {
                if (birinchiXatoliMaydon) {
                    birinchiXatoliMaydon.focus();
                }
                return;
            }

            // Hammasi to'g'ri bo'lsa:
            // 1. Muvaffaqiyat xabarini chiqarish
            if (muvaffaqiyatQuti) {
                muvaffaqiyatQuti.classList.remove("yashirin");
                muvaffaqiyatQuti.scrollIntoView({ behavior: "smooth", block: "center" });
            } else {
                alert("Rahmat! Arizangiz muvaffaqiyatli qabul qilindi. Tez orada operatorlarimiz siz bilan bog'lanishadi.");
            }

            // 2. Formani tozalash
            arizaFormasi.reset();

            // 3. Inputlardagi yashil chegaralarni ham tozalash
            const barchaInputlar = arizaFormasi.querySelectorAll("input, textarea");
            barchaInputlar.forEach(inp => {
                inp.classList.remove("input-togri", "input-xato");
            });

            // 5 soniyadan so'ng muvaffaqiyat xabarini yashirish
            setTimeout(() => {
                if (muvaffaqiyatQuti) {
                    muvaffaqiyatQuti.classList.add("yashirin");
                }
            }, 6000);
        });
    }

    // ========================================================================
    // TANLOV 4: AKKORDEON (FAQ — KO'P BERILADIGAN SAVOLLAR)
    // ========================================================================
    const akkordeonTugmalar = document.querySelectorAll(".akkordeon-sarlavha");

    akkordeonTugmalar.forEach(tugma => {
        tugma.addEventListener("click", () => {
            const element = tugma.parentElement;
            const faolmi = element.classList.contains("akkordeon-ochiq");

            // Boshqa barcha ochiq elementlarni yopish (yagona ochiq akkordeon)
            document.querySelectorAll(".akkordeon-element").forEach(el => {
                el.classList.remove("akkordeon-ochiq");
                const t = el.querySelector(".akkordeon-sarlavha");
                if (t) t.setAttribute("aria-expanded", "false");
            });

            // Agar avval yopiq bo'lsa, uni ochish
            if (!faolmi) {
                element.classList.add("akkordeon-ochiq");
                tugma.setAttribute("aria-expanded", "true");
            }
        });
    });

});
