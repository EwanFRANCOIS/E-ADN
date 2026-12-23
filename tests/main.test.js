import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const script = readFileSync(
    fileURLToPath(new URL("../src/script/main.js", import.meta.url)),
    "utf8",
);

function getInputHandler() {
    let inputHandler;
    const input = {
        addEventListener(eventName, handler) {
            assert.equal(eventName, "input");
            inputHandler = handler;
        },
    };

    runInNewContext(script, {
        document: {
            getElementById(id) {
                assert.equal(id, "text-input");
                return input;
            },
        },
    });

    return {
        input,
        handleInput() {
            assert.ok(inputHandler, "the input handler should be registered");
            inputHandler();
        },
    };
}

test("keeps A, T, G and C and converts lowercase letters to uppercase", () => {
    const { input, handleInput } = getInputHandler();
    input.value = "atgcATGC";

    handleInput();

    assert.equal(input.value, "ATGCATGC");
});

test("removes invalid characters, including pasted characters", () => {
    const { input, handleInput } = getInputHandler();
    input.value = "A-T G!C123\nN";

    handleInput();

    assert.equal(input.value, "ATGC");
});
