document.addEventListener("DOMContentLoaded", function () {
    const loading = document.querySelector(".loading");

    if (!loading) return;

    // すでに表示済みなら何もしない
    if (sessionStorage.getItem("loadingShown") === "true") {
        return;
    }

    // 初回だけ表示
    loading.classList.add("show");

    window.addEventListener("load", function () {
        sessionStorage.setItem("loadingShown", "true");

        setTimeout(function () {
            loading.classList.add("loaded");
        }, 2000);
    });
});
