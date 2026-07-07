const currencies = ['USD', 'NGN', 'EUR', 'GBP','JPY'];
const fromSelect = document.getElementById('fromCurrency');
const toSelect = document.getElementById('toCurrency');
currencies.forEach(curr => {
    fromSelect.add(new Option(curr, curr));
    toSelect.add(new Option(curr, curr));
});
async function convert() {
    const amount =
document.getElementById('amount').value;
    const from = fromSelect.value;
    const to = toSelect.value;
    const resDiv = document.getElementById('result');
    try {
        const response = await fetch(`https://v6.exchangerate-api.com/v6/a6a4652e20f32babcb7492e0/latest/USD`);
        const data = await response.json();
        resDiv.innerText = `Result: ${data.rates[to]} ${to}`;
    } catch (e) {
        resDiv.innerText = "Error fetching data.";
    }
}