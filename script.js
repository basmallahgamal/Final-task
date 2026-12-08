// انتظار تحميل الصفحة بالكامل
document.addEventListener("DOMContentLoaded", function () {
    
    // 1. زر رسالة الترحيب (المتطلب الأساسي)
    const welcomeBtn = document.getElementById("welcomeBtn");
    const welcomeMessage = document.getElementById("welcomeMessage");

    welcomeBtn.addEventListener("click", function () {
        // عرض رسالة تفاعلية داخل الصفحة
        welcomeMessage.textContent = "أهلاً بك يا زائرنا العزيز في صفحتنا البحثية حول مستقبل الذكاء الاصطناعي! نتمنى لك قراءة ممتعة ومفيدة 🌟";
        welcomeMessage.classList.remove("hidden");
        
        // نافذة منبثقة إضافية للتأكيد
        alert("مرحباً بك في البحث العلمي عن الذكاء الاصطناعي!");
    });

    // 2. زر تغيير الوضع الليلي/النهاري (ميزة تفاعلية إضافية - بونص)
    const themeBtn = document.getElementById("themeBtn");
    themeBtn.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");
        
        if (document.body.classList.contains("dark-mode")) {
            themeBtn.textContent = "تبديل للوضع النهاري ☀️";
        } else {
            themeBtn.textContent = "تبديل للوضع الليلي 🌙";
        }
    });

    // 3. زر إظهار/إخفاء قسم المراجع (ميزة تفاعلية إضافية - بونص)
    const toggleRefsBtn = document.getElementById("toggleRefsBtn");
    const referencesContent = document.getElementById("referencesContent");

    toggleRefsBtn.addEventListener("click", function () {
        referencesContent.classList.toggle("hidden");
        
        if (referencesContent.classList.contains("hidden")) {
            toggleRefsBtn.textContent = "إظهار المراجع";
        } else {
            toggleRefsBtn.textContent = "إخفاء المراجع";
        }
    });

});
