import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { runInNewContext } from "node:vm";
import { fileURLToPath } from "node:url";

const script = readFileSync(
    fileURLToPath(new URL("../src/script/main.js", import.meta.url)),
    "utf8",
);

function loadInterface() {
    let inputHandler;
    let resetHandler;

    const input = {
        value: "",
        addEventListener(eventName, handler) {
            assert.equal(eventName, "input");
            inputHandler = handler;
        },
    };

    const complementaryShow = {
        textContent: "",
    };

    const resetButton = {
        value: "",
        onclick: null,
    };

    runInNewContext(script, {
        document: {
            getElementById(id) {
                if (id === "text-input") return input;
                if (id === "COMPLEMENTARY-SHOW-ZONE") return complementaryShow;
                if (id === "reset-button") return resetButton;
                throw new Error(`Élément DOM inattendu : ${id}`);
            },
        },
    });

    resetHandler = resetButton.onclick;

    return {
        input,
        complementaryShow,
        resetButton,
        handleInput() {
            assert.ok(inputHandler);
            inputHandler();
        },
        handleReset() {
            assert.ok(resetHandler);
            resetHandler();
        },
    };
}

test("affiche automatiquement le brin complémentaire ADN", () => {
    const interfaceApp = loadInterface();
    interfaceApp.input.value = "atgc";

    interfaceApp.handleInput();

    assert.equal(interfaceApp.input.value, "ATGC");
    assert.equal(interfaceApp.complementaryShow.textContent, "TACG");
});

test("les quatre bases respectent les règles d'appariement", () => {
    const interfaceApp = loadInterface();
    interfaceApp.input.value = "A T G C";

    interfaceApp.handleInput();

    assert.equal(interfaceApp.input.value, "ATGC");
    assert.equal(interfaceApp.complementaryShow.textContent, "TACG");
});

test("supprime les caractères interdits", () => {
    const interfaceApp = loadInterface();
    interfaceApp.input.value = "A-TG123C N";

    interfaceApp.handleInput();

    assert.equal(interfaceApp.input.value, "ATGC");
});

test("la longueur du résultat reste identique à celle de la saisie", () => {
    const interfaceApp = loadInterface();
    interfaceApp.input.value = "ACGT".repeat(25);

    interfaceApp.handleInput();

    assert.equal(
        interfaceApp.complementaryShow.textContent.length,
        interfaceApp.input.value.length,
    );
});

test("efface la prévisualisation avec le bouton Effacer", () => {
    const interfaceApp = loadInterface();
    interfaceApp.input.value = "ATGC";
    interfaceApp.handleInput();

    interfaceApp.handleReset();

    assert.equal(interfaceApp.complementaryShow.textContent, "");
});
