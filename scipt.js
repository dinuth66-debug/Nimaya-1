function createHearts() {
    const emojis = ['❤️', '💖', '✨'];
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = Math.random() * 2 + 3 + "s";
    document.body.appendChild(heart);
    setTimeout(() => { heart.remove(); }, 5000);
}
setInterval(createHearts, 300);

function moveButton() {
    const noBtn = document.getElementById('noButton');
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 100);
    noBtn.style.position = 'fixed';
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
}

function nextPage() {
    document.body.innerHTML = `
        <div class="container">
            <h1 style="font-family: 'Bistern', cursive;">I knew you'd say yes, Nimaya! 🥰</h1>
            <img id="val-photo" src="your-photo-name.png" alt="Nimaya">
            <p style="font-size: 1.5rem; color: #ff4d6d; font-family: 'Bistern', cursive;">You've made me so happy! ❤️</p>
        </div>`;
}
