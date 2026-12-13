
const form = document.querySelector('form');

form.addEventListener('submit', (event) => {
    const weight = Number(document.querySelector('#weight').value);

    if (weight <= 0) {
        event.preventDefault();
        alert('Please enter a valid weight!');
    }
});
