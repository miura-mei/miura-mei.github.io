window.addEventListener("load", function () {
    const loading = document.querySelector(".loading");

    setTimeout(function () {
        loading.classList.add("loaded");
    }, 2000);
});
