document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector("form");
    const btn = document.getElementById("reportBtn");
    const btnText = document.getElementById("btnText");
    const btnLoading = document.getElementById("btnLoading");

    form.addEventListener("submit", function (e) {
        // Show loading state
        btnText.style.display = "none";
        btnLoading.style.display = "inline";
        btn.disabled = true;

        // Optional: Add a small timeout to simulate success before redirect
        // Not required if using real backend
    });
});
