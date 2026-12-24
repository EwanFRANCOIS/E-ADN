const input = document.getElementById("text-input");
const CADNShow = document.getElementById("COMPLEMENTARY-SHOW-ZONE");
const boutonEffacer = document.getElementById("reset-button");

const ComplementaireADN = {
    A: "T",
    T: "A",
    G: "C",
    C: "G"
};

input.addEventListener("input", () => {
    input.value = input.value.toUpperCase().replace(/[^ATGC]/g, "");

    let nouvelleSequence = "";

    for (const base of input.value) {
        nouvelleSequence += ComplementaireADN[base];
    }

    CADNShow.textContent = nouvelleSequence;
});

boutonEffacer.onclick = () => {
    CADNShow.textContent = boutonEffacer.value;
}