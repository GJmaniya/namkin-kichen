const get = id => document.getElementById(id);
const form = document.querySelector('.checkout > form');
const snack = get('snack');
const quantity = get('quantity');
const dialog = document.querySelector('dialog');
const money = new Intl.NumberFormat('en-IN', {style:'currency', currency:'INR', minimumFractionDigits:0});
const weightLabel = grams => grams < 1000 ? grams + ' g' : grams / 1000 + ' kg';

function render() {
  const selected = snack.selectedOptions[0];
  const weight = form.querySelector('[name="weight"]:checked');
  const rate = Number(selected?.dataset.price);
  const count = quantity.valueAsNumber;
  get('sizes').hidden = get('sizes').disabled = !snack.value;
  get('amount').hidden = quantity.disabled = !snack.value || !weight;
  const ready = !quantity.disabled && quantity.validity.valid;
  const unit = rate * Number(weight?.value) / 200;
  get('product-price').textContent = rate ? money.format(rate) + ' per 200 g' : 'Select an item to see pack options.';
  get('unit').textContent = weight ? money.format(unit) : '—';
  get('count').textContent = ready ? count : '—';
  get('mass').textContent = ready ? weightLabel(count * weight.value) : '—';
  get('total').value = ready ? money.format(count * unit) : '—';
  get('minus').disabled = count <= 1;
  get('plus').disabled = count >= 99;
  form.querySelector('.buy').disabled = !ready;
}
snack.addEventListener('change', () => {
  for (const size of form.querySelectorAll('[name="weight"]')) size.checked = false;
  quantity.value = 1;
  render();
});
for (const [id, delta] of [['minus', -1], ['plus', 1]]) {
  get(id).onclick = () => {
    quantity.value = Math.min(99, Math.max(1, Math.trunc(quantity.valueAsNumber || 0) + delta));
    render();
  };
}
get('phone').addEventListener('input', () => get('phone').setCustomValidity(''));
form.oninput = render;
form.onsubmit = event => {
  event.preventDefault();
  if (form.querySelector('.buy').disabled) return;
  const size = form.querySelector('[name="weight"]:checked');
  get('line').textContent = snack.selectedOptions[0].text + ' · ' + quantity.value + ' × ' + weightLabel(Number(size.value));
  get('final-price').textContent = 'Total ' + get('total').value;
  const fields = ['customer-name', 'phone', 'address', 'city', 'pin'].map(get);
  for (const field of fields) {
    field.value = field.value.trim();
  }
  const phone = get('phone');
  const digits = phone.value.replace(/[\s()-]/g, '');
  phone.setCustomValidity(/^\+?[0-9]{7,15}$/.test(digits) ? '' : 'Enter a valid phone number, including the area or country code if needed.');
  if (!form.reportValidity()) return;
  get('delivery-review').textContent = [
    get('customer-name').value, phone.value, get('address').value,
    get('city').value + ' · ' + get('pin').value
  ].join('\n');
  dialog.showModal();
};
const requested = new URLSearchParams(location.search).get('snack');
if ([...snack.options].some(option => option.value === requested)) snack.value = requested;
render();
