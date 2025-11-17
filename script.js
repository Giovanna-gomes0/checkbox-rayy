function updateProgress() {
    const boxes = document.querySelectorAll("input[type='checkbox']");
    const checked = document.querySelectorAll("input[type='checkbox']:checked");

    const percent = Math.round((checked.length / boxes.length) * 100);

    document.getElementById("progressBar").style.width = percent + "%";
    document.getElementById("progressText").textContent =
        percent + "% concluído";
}
