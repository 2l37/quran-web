document.addEventListener("DOMContentLoaded", () => {
    const loadingScreen = document.getElementById("loading-screen");
    const mainContent = document.getElementById("main-content");
    const mobileBtn = document.getElementById("mobileBtn");
    const computerBtn = document.getElementById("computerBtn");
    const surahSelect = document.getElementById("surahSelect");
    const quranText = document.getElementById("quranText");
    const prevPageBtn = document.getElementById("prevPage");
    const nextPageBtn = document.getElementById("nextPage");

    let currentSurah = 1;
    let currentPage = 0;
    let ayahs = [];

    // كشف نوع الجهاز
    mobileBtn.addEventListener("click", () => {
        document.body.style.fontSize = "16px"; // حجم خط الجوال
        loadingScreen.style.display = "none";
        mainContent.style.display = "block";
    });

    computerBtn.addEventListener("click", () => {
        document.body.style.fontSize = "22px"; // حجم خط الكمبيوتر
        loadingScreen.style.display = "none";
        mainContent.style.display = "block";
    });

    // تحميل قائمة السور
    async function fetchSurahList() {
        const response = await fetch("https://api.alquran.cloud/v1/surah");
        const data = await response.json();
        data.data.forEach(surah => {
            const option = document.createElement("option");
            option.value = surah.number;
            option.textContent = `سورة ${surah.name}`;
            surahSelect.appendChild(option);
        });
    }

    // تحميل السورة المختارة
    async function loadSurah(surahNumber) {
        const res = await fetch(`https://api.alquran.cloud/v1/surah/${surahNumber}`);
        const surahData = await res.json();
        ayahs = surahData.data.ayahs;
        currentPage = 0;
        updatePage();
    }

    // تحديث الصفحة الحالية بالآيات
    function updatePage() {
        let text = "";
        for (let i = currentPage * 10; i < (currentPage + 1) * 10 && i < ayahs.length; i++) {
            text += `<p class="ayah">﴿${ayahs[i].text}﴾ <span class="ayah-num">${ayahs[i].numberInSurah}</span></p>`;
        }
        quranText.innerHTML = text;
    }

    // تغيير السورة
    surahSelect.addEventListener("change", () => {
        currentSurah = surahSelect.value;
        loadSurah(currentSurah);
    });

    // التبديل بين الصفحات
    nextPageBtn.addEventListener("click", () => {
        if ((currentPage + 1) * 10 < ayahs.length) {
            currentPage++;
            updatePage();
        }
    });

    prevPageBtn.addEventListener("click", () => {
        if (currentPage > 0) {
            currentPage--;
            updatePage();
        }
    });

    // تحميل قائمة السور
    fetchSurahList();
});
