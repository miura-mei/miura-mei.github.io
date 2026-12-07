window.addEventListener("load", function () {
    const loading = document.querySelector(".loading");

    if (!loading) return;

    // すでに表示済みなら何もしない
    if (sessionStorage.getItem("loadingShown")) return;

    // 表示済みとして記録
    sessionStorage.setItem("loadingShown", "true");

    // 2秒後にフェードアウト
    setTimeout(function () {
        loading.classList.add("loaded");
    }, 2000);
});
