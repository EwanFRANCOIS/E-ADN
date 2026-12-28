// Brin complémentaire
const input = document.getElementById("text-input");
const CADNShow = document.getElementById("COMPLEMENTARY-SHOW-ZONE");
const boutonEffacer = document.getElementById("reset-button");

// Transcription ADN -> ARN
const boutonResult = document.getElementById("submit-button");
const resultZone = document.getElementById("result-ARN");

const ComplementaireADN = {
    A: "T",
    T: "A",
    G: "C",
    C: "G"
};

const ARN = {
    A: "U",
    T: "A",
    G: "C",
    C: "G"
}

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
    resultZone.textContent = boutonEffacer.value;
}

// Resultat
boutonResult.addEventListener("click", (e) => {
    let resultaARN = "";

    for (const base of input.value) {
        resultaARN += ARN[base];
    }

    resultZone.textContent = resultaARN;
})