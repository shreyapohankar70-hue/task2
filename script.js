const display = document.getElementById("display");

// Add numbers/operators
function append(value) {
    display.value += value;
}

// Clear display
function clearDisplay() {
    display.value = "";
}

// Delete last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculate result
function calculate() {
    try {
        if (display.value === "") return;
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
        setTimeout(() => {
            display.value = "";
        }, 1500);
    }
}

// Keyboard Support
document.addEventListener("keydown", function(event) {

    const key = event.key;

    // Numbers
    if (!isNaN(key)) {
        append(key);
    }

    // Operators
    else if (["+", "-", "*", "/", "%", "."].includes(key)) {
        append(key);
    }

    // Enter = Calculate
    else if (key === "Enter") {
        event.preventDefault();
        calculate();
    }

    // Backspace
    else if (key === "Backspace") {
        deleteLast();
    }

    // Escape = Clear
    else if (key === "Escape") {
        clearDisplay();
    }

});