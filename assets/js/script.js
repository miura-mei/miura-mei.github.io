window.addEventListener("load", function () {
    const loading = document.querySelector(".loading");

    if (!loading) return;

    // このタブですでに表示済みなら、すぐ非表示
    if (sessionStorage.getItem("loadingShown")) {
        loading.classList.add("loaded");
        return;
    }

    // 初回表示の記録
    sessionStorage.setItem("loadingShown", "true");

    // 2秒後にローディングを終了
    setTimeout(function () {
        loading.classList.add("loaded");
    }, 2000);
});
