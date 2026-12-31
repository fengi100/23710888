const GAS_URL = 'https://script.google.com/macros/s/AKfycbw9qct72wkW-Tou72v5MOtNTGUIsE0QIVGteeVdpC0-DTscPDIiHTm1WfNP6GL42nKIdg/exec';

const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    const btn = document.getElementById('submitBtn');
    const status = document.getElementById('formStatus');

    btn.disabled = true;
    btn.textContent = '資料送出中...';
    status.textContent = '';

    const payload = {
      name: document.getElementById('name').value.trim(),
      phone: document.getElementById('phone').value.trim(),
      contactTime: document.getElementById('contact-time').value,
      message: document.getElementById('message').value.trim()
    };

    try {
      await fetch(GAS_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });
      status.textContent = '✓ 已收到您的預約資料，將由專人盡快與您聯繫！';
      this.reset();
    } catch (err) {
      status.textContent = '送出失敗，請稍後再試或直接來電 (02) 2371-0888。';
    } finally {
      btn.disabled = false;
      btn.textContent = '送出預約資料';
    }
  });
}
