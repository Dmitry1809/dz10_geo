export default function validateCoordinates(input) {
  if (!input || typeof input !== 'string') {
    throw new Error('Строка ввода пуста');
  }

  const cleaned = input.trim().replace(/^\[|\]$/g, '');
  const coordRegExp = /^([-+]?[0-9]*\.?[0-9]+),\s*([-+]?[0-9]*\.?[0-9]+)$/;
  const match = cleaned.match(coordRegExp);

  if (!match) {
    throw new Error('Неверный формат координат.');
  }

  const latitude = parseFloat(match[1]);
  const longitude = parseFloat(match[2]);

  return { latitude, longitude };
}

if (typeof window !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    const messageForm = document.getElementById('message-form');
    const messageInput = document.getElementById('message-input');
    const timeline = document.getElementById('timeline');
    const geoModal = document.getElementById('geo-modal');
    const modalGeoInput = document.getElementById('modal-geo-input');
    const modalErrorMsg = document.getElementById('modal-error-msg');
    const modalCancelBtn = document.getElementById('modal-cancel-btn');
    const modalSubmitBtn = document.getElementById('modal-submit-btn');

    let currentPendingText = '';

    function createPost(text, coords) {
      const postCard = document.createElement('div');
      postCard.style.cssText = 'border: 1px solid #ced4da; padding: 15px; border-radius: .25rem; background: #fff; margin-bottom: 10px;';
      const dateStr = new Date().toLocaleString('ru-RU');

      postCard.innerHTML = `
        <p style="margin: 0 0 5px 0; font-size: 0.85rem; color: #6c757d;">${dateStr}</p>
        <p style="margin: 0 0 10px 0; word-break: break-all;">${text}</p>
        <p style="margin: 0; font-size: 0.9rem; color: #495057;"><i class="fa fa-map-marker"></i> [${coords.latitude}, ${coords.longitude}]</p>
      `;

      timeline.prepend(postCard);
    }

    function clearModalErrors() {
      modalErrorMsg.classList.add('hidden');
      modalErrorMsg.textContent = '';
      modalGeoInput.classList.remove('invalid');
    }

    function openModal() {
      geoModal.classList.remove('hidden');
      modalGeoInput.value = '';
      clearModalErrors();
    }

    function closeModal() {
      geoModal.classList.add('hidden');
      currentPendingText = '';
    }

    messageForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = messageInput.value.trim();
      if (!text) return;

      currentPendingText = text;

      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const { latitude, longitude } = position.coords;
            createPost(currentPendingText, { latitude, longitude });
            messageInput.value = '';
          },
          () => {
            openModal();
          },
        );
      } else {
        openModal();
      }
    });

    modalCancelBtn.addEventListener('click', (e) => {
      e.preventDefault();
      closeModal();
    });

    modalSubmitBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const inputValue = modalGeoInput.value.trim();

      try {
        const coords = validateCoordinates(inputValue);
        createPost(currentPendingText, coords);
        messageInput.value = '';
        modalGeoInput.value = '';
        closeModal();
      } catch (error) {
        modalErrorMsg.textContent = error.message;
        modalErrorMsg.classList.remove('hidden');
        modalGeoInput.classList.add('invalid');
      }
    });

    modalGeoInput.addEventListener('input', clearModalErrors);
  });
}
