// Select elements from the DOM
const num1Input = document.getElementById('num1');
const num2Input = document.getElementById('num2');
const resultDisplay = document.getElementById('result');
const error1 = document.getElementById('error1');
const error2 = document.getElementById('error2');

// Main calculation function
function calculateSum() {
    const val1 = num1Input.value;
    const val2 = num2Input.value;

    let hasError = false;

    // Validation logic
    // If an input is empty but the user has interacted with it, or if it fails basic number checks
    if (val1 === "" && num1Input === document.activeElement) {
        error1.style.display = "none";
    } else if (val1 !== "" && isNaN(Number(val1))) {
        error1.style.display = "block";
        hasError = true;
    } else {
        error1.style.display = "none";
    }

    if (val2 === "" && num2Input === document.activeElement) {
        error2.style.display = "none";
    } else if (val2 !== "" && isNaN(Number(val2))) {
        error2.style.display = "block";
        hasError = true;
    } else {
        error2.style.display = "none";
    }

    // If inputs are empty, display 0 defaults gracefully without errors
    if (val1 === "" || val2 === "") {
        resultDisplay.textContent = "0";
        return;
    }

    // If there's a legitimate validation error, stop execution
    if (hasError) {
        resultDisplay.textContent = "—";
        return;
    }

    // Perform addition (parseFloat ensures decimals are handled properly)
    const sum = parseFloat(val1) + parseFloat(val2);

    // Handle JavaScript floating-point precision quirks (e.g., 0.1 + 0.2 = 0.30000000000000004)
    // Fixes to max 10 decimal places only if needed, and strips trailing zeros
    const formattedSum = Number(sum.toFixed(10));

    // Display the result instantly
    resultDisplay.textContent = formattedSum;
}

// Add event listeners to trigger calculation immediately on typing or pasting
num1Input.addEventListener('input', calculateSum);
num2Input.addEventListener('input', calculateSum);


// this part for alert box

const currentHour = new Date().getHours();
let greeting = "";

if (currentHour >= 5 && currentHour < 12) {
    greeting = "Good Morning!";
} else if (currentHour >= 12 && currentHour < 18) {
    greeting = "Good Afternoon!";
} else {
    greeting = "Good Night!";
}

alert(greeting);

// this part for interactive button

function changeColor() {
    const colors = [
        "#FF5733",
        "#33FF57",
        "#3357FF",
        "#F1C40F",
        "#9B59B6",
        "#1ABC9C",
        "#E74C3C"
    ];

    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.backgroundColor = randomColor;
}

//this part is for bouncing button

const button = document.getElementById("bounceBtn");

button.addEventListener("click", function () {
    button.classList.remove("bounce");

    // Restart the animation
    void button.offsetWidth;

    button.classList.add("bounce");
});
