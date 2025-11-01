const TemparatureInput = document.getElementById('temperature');
const CheckButton = document.getElementById('checkButton');
const ResultDiv = document.getElementById('result');
CheckButton.addEventListener('click', function(event) {
    event.preventDefault(); 
    const temperature = parseFloat(TemparatureInput.value);
    let message = '';
    if (isNaN(temperature)) {
        message = 'Please enter a valid number for temperature.';
    } else if (temperature > 30) {
        message = 'It is hot outside.';
    } else if (temperature >= 15 && temperature <= 30) {
        message = 'The weather is moderate.';
    } else {
        message = 'It is cold outside.';
    }
    ResultDiv.textContent = message;
});