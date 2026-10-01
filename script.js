/* =========================================
   صوت المستفيد
   Main JavaScript
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       1. القائمة في الجوال
    ===================================== */

    const menuBtn = document.getElementById("menuBtn");
    const mainNav = document.getElementById("mainNav");

    if (menuBtn && mainNav) {

        menuBtn.addEventListener("click", () => {

            mainNav.classList.toggle("mobile-open");

            const icon = menuBtn.querySelector("i");

            if (mainNav.classList.contains("mobile-open")) {
                icon.classList.remove("fa-bars");
                icon.classList.add("fa-xmark");
            } else {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }

        });

    }


    /* =====================================
       2. إغلاق القائمة بعد اختيار قسم
    ===================================== */

    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            if (mainNav) {
                mainNav.classList.remove("mobile-open");
            }

            if (menuBtn) {

                const icon = menuBtn.querySelector("i");

                if (icon) {
                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");
                }

            }

        });

    });


    /* =====================================
       3. تغيير شكل الهيدر عند النزول
    ===================================== */

    const header = document.querySelector(".main-header");

    function updateHeader() {

        if (!header) return;

        if (window.scrollY > 40) {
            header.classList.add("header-scrolled");
        } else {
            header.classList.remove("header-scrolled");
        }

    }

    updateHeader();

    window.addEventListener("scroll", updateHeader);


    /* =====================================
       4. تحديد القسم الحالي في القائمة
    ===================================== */

    const sections = document.querySelectorAll("section[id]");

    function updateActiveNavigation() {

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 160;
            const sectionHeight = section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionTop + sectionHeight
            ) {
                currentSection = section.getAttribute("id");
            }

        });


        navLinks.forEach(link => {

            link.classList.remove("active");

            const href = link.getAttribute("href");

            if (href === `#${currentSection}`) {
                link.classList.add("active");
            }

        });

    }

    updateActiveNavigation();

    window.addEventListener("scroll", updateActiveNavigation);


    /* =====================================
       5. ظهور العناصر عند النزول
    ===================================== */

    const animatedElements = document.querySelectorAll(
        ".feature-card, " +
        ".user-card, " +
        ".process-item, " +
        ".impact-stat, " +
        ".section-heading"
    );


    animatedElements.forEach(element => {
        element.classList.add("reveal");
    });


    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );


    animatedElements.forEach(element => {
        observer.observe(element);
    });


    /* =====================================
       6. عدادات الإحصائيات
    ===================================== */

    const impactSection = document.querySelector(".impact-section");

    let countersStarted = false;


    function animateNumber(element, endValue, suffix = "") {

        const duration = 1400;

        const startTime = performance.now();


        function updateNumber(currentTime) {

            const elapsed = currentTime - startTime;

            const progress = Math.min(elapsed / duration, 1);

            /*
                حركة ناعمة للعداد
            */
            const easeOut =
                1 - Math.pow(1 - progress, 3);

            const currentValue =
                Math.floor(endValue * easeOut);


            element.textContent =
                currentValue + suffix;


            if (progress < 1) {
                requestAnimationFrame(updateNumber);
            }

        }


        requestAnimationFrame(updateNumber);

    }


    function startImpactCounters() {

        if (countersStarted) return;

        const stats =
            document.querySelectorAll(".impact-stat strong");


        stats.forEach(stat => {

            const originalText =
                stat.textContent.trim();


            /*
                استخراج الرقم من النص
                مثال:
                84%
                92%
                +18%
                32
            */

            const number =
                parseInt(
                    originalText.replace(/[^\d]/g, "")
                );


            if (isNaN(number)) return;


            let suffix = "";

            if (originalText.includes("%")) {
                suffix = "%";
            }


            animateNumber(
                stat,
                number,
                suffix
            );

        });


        countersStarted = true;

    }


    if (impactSection) {

        const statsObserver =
            new IntersectionObserver(

                entries => {

                    entries.forEach(entry => {

                        if (entry.isIntersecting) {

                            startImpactCounters();

                            statsObserver.disconnect();

                        }

                    });

                },

                {
                    threshold: 0.3
                }

            );


        statsObserver.observe(impactSection);

    }


    /* =====================================
       7. عداد نسبة الرضا 84%
    ===================================== */

    const previewPercentage =
        document.querySelector(
            ".preview-header strong"
        );

    const progressValue =
        document.querySelector(
            ".progress-value"
        );


    if (previewPercentage && progressValue) {

        const finalPercentage = 84;

        previewPercentage.textContent = "0%";

        progressValue.style.width = "0%";


        setTimeout(() => {

            progressValue.style.width =
                finalPercentage + "%";


            animateNumber(
                previewPercentage,
                finalPercentage,
                "%"
            );

        }, 500);

    }


    /* =====================================
       8. تأثير بسيط على Dashboard
    ===================================== */

    const dashboard =
        document.querySelector(
            ".dashboard-preview"
        );


    if (dashboard && window.innerWidth > 900) {

        dashboard.addEventListener(
            "mousemove",
            event => {

                const rect =
                    dashboard.getBoundingClientRect();


                const mouseX =
                    event.clientX - rect.left;

                const mouseY =
                    event.clientY - rect.top;


                const centerX =
                    rect.width / 2;

                const centerY =
                    rect.height / 2;


                const rotateX =
                    (mouseY - centerY) / 40;

                const rotateY =
                    (centerX - mouseX) / 40;


                dashboard.style.transform =
                    `
                    perspective(1000px)
                    rotateX(${rotateX}deg)
                    rotateY(${rotateY}deg)
                    translateY(-5px)
                    `;

            }
        );


        dashboard.addEventListener(
            "mouseleave",
            () => {

                dashboard.style.transform =
                    `
                    perspective(1000px)
                    rotateX(0deg)
                    rotateY(0deg)
                    translateY(0px)
                    `;

            }
        );

    }


    /* =====================================
       9. السنة تلقائيًا
    ===================================== */

    const footerText =
        document.querySelector(
            ".footer-bottom p"
        );


    if (footerText) {

        const year =
            new Date().getFullYear();

        footerText.textContent =
            `صوت المستفيد © ${year}`;

    }


    /* =====================================
       10. حركة الأسهم داخل الأزرار
    ===================================== */

    const actionButtons =
        document.querySelectorAll(
            ".primary-btn, .card-link"
        );


    actionButtons.forEach(button => {

        const arrow =
            button.querySelector(
                ".fa-arrow-left"
            );


        if (!arrow) return;


        button.addEventListener(
            "mouseenter",
            () => {

                arrow.style.transform =
                    "translateX(-5px)";

            }
        );


        button.addEventListener(
            "mouseleave",
            () => {

                arrow.style.transform =
                    "translateX(0)";

            }
        );

    });


    /* =====================================
       11. رسالة ترحيب في Console
    ===================================== */

    console.log(
        "%cصوت المستفيد",
        "font-size:22px; font-weight:bold; color:#7a4f3a;"
    );

    console.log(
        "من الرأي إلى القرار، ومن القرار إلى أثر."
    );

});

/* =========================================================
   صوت المستفيد
   JavaScript الخاص بصفحة "شاركنا رأيك"
========================================================= */


/* =========================================================
   1. الحصول على عناصر الصفحة
========================================================= */

const opinionForm = document.getElementById("opinionForm");

const fastIntervention =
    document.getElementById("fastIntervention");

const quickNotice =
    document.getElementById("quickNotice");

const opinionDetails =
    document.getElementById("opinionDetails");

const characterCount =
    document.getElementById("characterCount");

const successOverlay =
    document.getElementById("successOverlay");

const ticketNumber =
    document.getElementById("ticketNumber");

const closeSuccess =
    document.getElementById("closeSuccess");



/* =========================================================
   2. خيار "هل يحتاج الموضوع إلى تدخل سريع؟"
========================================================= */

if (fastIntervention && quickNotice) {

    fastIntervention.addEventListener("change", function () {

        if (fastIntervention.checked) {

            quickNotice.classList.add("visible");

        } else {

            quickNotice.classList.remove("visible");

        }

    });

}



/* =========================================================
   3. عداد الأحرف
   مثال: 35 / 500
========================================================= */

if (opinionDetails && characterCount) {

    opinionDetails.addEventListener("input", function () {

        const currentLength =
            opinionDetails.value.length;

        characterCount.textContent =
            `${currentLength} / 500`;


        /* تنبيه عند الاقتراب من الحد */

        if (currentLength >= 450) {

            characterCount.style.color =
                "#a84f48";

            characterCount.style.fontWeight =
                "700";

        } else {

            characterCount.style.color =
                "";

            characterCount.style.fontWeight =
                "";

        }

    });

}



/* =========================================================
   4. إرسال النموذج
========================================================= */

if (opinionForm) {

    opinionForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!opinionForm.checkValidity()) {
            opinionForm.reportValidity();
            return;
        }

        const formData = new FormData(opinionForm);

        // إنشاء رقم متابعة
        const randomNumber = Math.floor(
            1000 + Math.random() * 9000
        );

        const currentYear = new Date().getFullYear();

        const generatedTicket =
            `#SV-${currentYear}-${randomNumber}`;

        // إنشاء الرأي
        const opinion = {

            id: generatedTicket,

            userType:
                formData.get("userType"),

            name:
                formData.get("userName") || "",

            region:
                formData.get("region"),

            opinionType:
                formData.get("opinionType"),

            field:
                formData.get("field"),

            importance:
                formData.get("importance"),

            fastIntervention:
                formData.get("fastIntervention") === "on",

            title:
                formData.get("opinionTitle"),

            details:
                formData.get("opinionDetails"),

            privacy:
                formData.get("privacy"),

            status:
                "تم الاستلام",

            date:
                new Date().toLocaleString("ar-SA")
        };


        // جلب الآراء القديمة
        let opinions =
            JSON.parse(
                localStorage.getItem(
                    "sawtAlMustafeedOpinions"
                )
            ) || [];


        // إضافة الرأي الجديد
        opinions.unshift(opinion);


        // حفظ الآراء
        localStorage.setItem(
            "sawtAlMustafeedOpinions",
            JSON.stringify(opinions)
        );


        // إظهار رقم المتابعة
        if (ticketNumber) {
            ticketNumber.textContent =
                generatedTicket;
        }


        // إظهار رسالة النجاح
        if (successOverlay) {
            successOverlay.classList.add("show");
        }


        console.log("تم حفظ الرأي:", opinion);

    });

}




           /* =========================================================
   5. زر "تم" في نافذة النجاح
========================================================= */

if (closeSuccess && successOverlay && opinionForm) {

    closeSuccess.addEventListener("click", function () {

        // إخفاء نافذة النجاح
        successOverlay.classList.remove("show");

        // تصفير النموذج
        opinionForm.reset();

        // تصفير عداد الأحرف
        if (characterCount) {
            characterCount.textContent = "0 / 500";
            characterCount.style.color = "";
            characterCount.style.fontWeight = "";
        }

        // إخفاء رسالة التدخل السريع
        if (quickNotice) {
            quickNotice.classList.remove("visible");
        }

        // الرجوع لأعلى الصفحة
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


/* =========================================================
   6. إغلاق رسالة النجاح عند الضغط خارج الصندوق
========================================================= */

if (successOverlay) {

    successOverlay.addEventListener("click", function (event) {

        if (event.target === successOverlay) {

            successOverlay.classList.remove("show");

        }

    });

}


/* =========================================================
   7. إغلاق رسالة النجاح بزر ESC
========================================================= */

document.addEventListener("keydown", function (event) {

    if (
        event.key === "Escape" &&
        successOverlay &&
        successOverlay.classList.contains("show")
    ) {

        successOverlay.classList.remove("show");

    }

});

/* =========================================================
   6. إغلاق رسالة النجاح عند الضغط خارج الصندوق
========================================================= */

if (successOverlay) {

    successOverlay.addEventListener(
        "click",
        function (event) {

            if (
                event.target ===
                successOverlay
            ) {

                successOverlay.classList.remove(
                    "show"
                );

            }

        }
    );

}



/* =========================================================
   7. إغلاق رسالة النجاح بزر ESC
========================================================= */

document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key === "Escape" &&
            successOverlay &&
            successOverlay.classList.contains(
                "show"
            )
        ) {

            successOverlay.classList.remove(
                "show"
            );

        }

    }
);
/* =========================================
   ADMIN LOGIN
========================================= */

const adminLoginForm = document.getElementById("adminLoginForm");
const adminPassword = document.getElementById("adminPassword");
const toggleAdminPassword = document.getElementById("toggleAdminPassword");
const adminLoginError = document.getElementById("adminLoginError");


// إظهار وإخفاء الرقم السري
if (toggleAdminPassword && adminPassword) {

    toggleAdminPassword.addEventListener("click", function () {

        if (adminPassword.type === "password") {

            adminPassword.type = "text";

            toggleAdminPassword.innerHTML =
                '<i class="fa-solid fa-eye-slash"></i>';

        } else {

            adminPassword.type = "password";

            toggleAdminPassword.innerHTML =
                '<i class="fa-solid fa-eye"></i>';
        }

    });

}


// تسجيل دخول الإدارة
if (adminLoginForm) {

    adminLoginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const region =
            document.getElementById("adminRegion").value;

        const password =
            adminPassword.value.trim();


        /*
         * كلمة المرور هذه مؤقتة للتجربة فقط.
         * لاحقاً سنربط النظام بقاعدة بيانات
         * ونضع تسجيل دخول حقيقي وآمن.
         */

        const demoPassword = "123456";


        if (!region || !password) {

            adminLoginError.classList.add("show");

            adminLoginError.querySelector("span").textContent =
                "اختر المنطقة وأدخل الرقم السري.";

            return;
        }


        if (password !== demoPassword) {

            adminLoginError.classList.add("show");

            adminLoginError.querySelector("span").textContent =
                "الرقم السري غير صحيح.";

            return;
        }


        // حفظ المنطقة المختارة
        localStorage.setItem(
            "adminRegion",
            region
        );


        // حفظ حالة الدخول
        localStorage.setItem(
            "adminLoggedIn",
            "true"
        );


        // الانتقال للوحة الإدارة
        window.location.href =
            "admin-dashboard.html";

    });

}