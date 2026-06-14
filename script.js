// Modal d'attente PayPal
function showWaitingModal() {
    const modal = document.createElement('div');
    modal.id = 'paypal-waiting-modal';
    modal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <div class="spinner"></div>
                <h2>Paiement en cours...</h2>
                <p>Finalisez votre paiement sur PayPal</p>
                <p class="modal-subtitle">Une fois le paiement effectué, revenez sur cette page</p>
                <a href="merci.html" class="modal-btn">J'ai payé - Accéder au lien</a>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

// Redirection vers PayPal.me
document.getElementById('paypal-btn').addEventListener('click', function() {
    showWaitingModal();
    window.location.href = 'https://paypal.me/celineguinier/15EUR';
});

document.getElementById('paypal-btn-2').addEventListener('click', function() {
    showWaitingModal();
    window.location.href = 'https://paypal.me/celineguinier/15EUR';
});

// Smooth scrolling pour les liens de navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});