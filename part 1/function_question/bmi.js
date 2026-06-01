function bmi(weight, height) {
    return weight / (height * height);
}

function calculateBMI() {
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);
    
    if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
        document.getElementById('result').innerHTML = 'Please enter valid weight and height.';
        return;
    }
    
    const bmiValue = bmi(weight, height);
    let category = '';
    
    if (bmiValue < 18.5) {
        category = 'Underweight';
    } else if (bmiValue < 25) {
        category = 'Normal weight';
    } else if (bmiValue < 30) {
        category = 'Overweight';
    } else {
        category = 'Obese';
    }
    
    document.getElementById('result').innerHTML = `Your BMI is ${bmiValue.toFixed(2)}. Category: ${category}`;
}

console.log(bmi(87.5, 1.4).toFixed(2));

