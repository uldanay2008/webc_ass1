
const params = new URLSearchParams(window.location.search);

const bmi = Number(params.get("bmi"));
const category = params.get("category");

const bmiValue = document.getElementById("bmi-value");
const bmiCategory = document.getElementById("bmi-category");
const description = document.getElementById("result-description");

const descriptions = {
    underweight: "Your BMI is below the normal weight range.",
    normal: "Your BMI is within the normal weight range.",
    overweight: "Your BMI is above the normal weight range.",
    obese: "Your BMI is in the obese range."
};

if (Number.isFinite(bmi) && bmi > 0 && descriptions[category]) {
    bmiValue.textContent = bmi.toFixed(1);
    bmiCategory.textContent = category.charAt(0).toUpperCase() + category.slice(1);
    bmiCategory.classList.add(category);
    description.textContent = descriptions[category];
} else {
    bmiValue.textContent = "--";
    bmiCategory.textContent = "Invalid result";
    description.textContent = "Please calculate your BMI again.";
}
сду