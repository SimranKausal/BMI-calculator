const form = document.querySelector('form');

form.addEventListener('submit', function (e) {
  e.preventDefault();
  const height = parseInt(document.querySelector('#height').value);
  const weight = parseInt(document.querySelector('#weight').value);
  const results = document.querySelector('#results');
  if (height === '' || height < 0) {
    results.innertext = ' Please give valid height';
  } else if (weight === ' ' || weight < 0) {
    results.innertext = 'Please give valid weight';
  } else {
    const bmi = (weight / (height / 100) ** 2).toFixed(2);

    let category = '';
    if (0 < bmi && bmi <= 18.6) {
      category = 'Underweight';
    } else if (bmi >= 18.6 && bmi <= 24.9) {
      category = 'Normal range';
    } else {
      category = 'Overweight';
    }
    results.innerHTML = `<span>${bmi}</span><br>${category}`;
  }
});
