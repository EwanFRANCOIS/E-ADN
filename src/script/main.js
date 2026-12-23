const input = document.getElementById("text-input");

input.addEventListener("input", () => {
    input.value = input.value.toUpperCase().replace(/[^ATGC]/g, "");
});