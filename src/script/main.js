const input = document.getElementById("text-input");
const ARNShow = document.getElementById("ARN-SHOW-ZONE");
const boutonEffacer = document.getElementById("reset-button");

const ARN = {
    A: "U",
    T: "A",
    G: "C",
    C: "G"
};

input.addEventListener("input", () => {
    input.value = input.value.toUpperCase().replace(/[^ATGC]/g, "");

    let nouvelleSequence = "";

    for (const base of input.value) {
        nouvelleSequence += ARN[base];
    }

    ARNShow.textContent = nouvelleSequence;
});

boutonEffacer.onclick = () => {
    ARNShow.textContent = boutonEffacer.value;
}