// script.js

// Mostrar alerta de envio nos formulários
document.addEventListener('DOMContentLoaded', () => {
  // Load pets into adote.html if container exists
  const petCards = document.getElementById('pet-cards');
  if (petCards) {
    fetch('/api/pets')
      .then((r) => r.json())
      .then((pets) => {
        petCards.innerHTML = '';
        pets.forEach((p) => {
          const card = document.createElement('div');
          card.className = 'card';
          card.innerHTML = `
            <img src="${p.imageUrl}" alt="${p.name}" />
            <h3>${p.name}</h3>
            <p>${p.sex}, ${Math.round(p.ageMonths / 12)} anos</p>
            <button data-pet-id="${p.id}">Quero Adotar</button>
          `;
          petCards.appendChild(card);
        });

        petCards.addEventListener('click', (e) => {
          const target = e.target;
          if (target && target.tagName === 'BUTTON') {
            const petId = target.getAttribute('data-pet-id');
            const name = prompt('Seu nome:');
            const email = prompt('Seu email:');
            const message = prompt('Por que deseja adotar?');
            if (!petId || !name || !email || !message) return;
            fetch('/api/adoptions', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ petId: Number(petId), name, email, message }),
            })
              .then((r) => r.json())
              .then(() => alert('Pedido de adoção enviado! 🐾'))
              .catch(() => alert('Erro ao enviar pedido.'));
          }
        });
      })
      .catch(() => {
        petCards.innerHTML = '<p>Erro ao carregar pets.</p>';
      });
  }

  // Contact form submission (no backend storage for now)
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Mensagem enviada! Obrigado por entrar em contato. 🐾');
      contactForm.reset();
    });
  }

  // Donation form submission
  const donationForm = document.getElementById('donation-form');
  if (donationForm) {
    donationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('nome').value;
      const email = document.getElementById('email').value;
      const type = document.getElementById('tipo').value;
      if (!name || !email || !type) return;
      fetch('/api/donations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, type }),
      })
        .then((r) => r.json())
        .then(() => alert('Doação registrada! Obrigado! 🐾'))
        .catch(() => alert('Erro ao registrar doação.'))
        .finally(() => donationForm.reset());
    });
  }
});
