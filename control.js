// Snow effect
function createSnowflake() {
    const snowContainer = document.getElementById('snow-container');
    const snowflake = document.createElement('div');
    snowflake.className = 'snowflake';
    snowflake.innerHTML = '❄';
    
    // Random position and size
    snowflake.style.left = Math.random() * 100 + 'vw';
    snowflake.style.fontSize = (Math.random() * 10 + 10) + 'px';
    snowflake.style.animationDuration = (Math.random() * 3 + 5) + 's';
    snowflake.style.animationDelay = Math.random() * 2 + 's';
    
    snowContainer.appendChild(snowflake);
    
    // Remove snowflake after animation
    setTimeout(() => {
        snowflake.remove();
    }, 10000);
}

// Reduce effects on small screens for better performance
const isSmallScreen = window.matchMedia('(max-width: 600px)').matches;
const snowInterval = isSmallScreen ? 300 : 100;
const snowCount = isSmallScreen ? 30 : 100;
const heartInterval = isSmallScreen ? 1200 : 500;
const heartCount = isSmallScreen ? 10 : 30;
const emoteInterval = isSmallScreen ? 2000 : 800;
const emoteCount = isSmallScreen ? 8 : 20;

// Create snowflakes continuously
setInterval(createSnowflake, snowInterval);

// Initial snowflakes
for (let i = 0; i < snowCount; i++) {
    setTimeout(createSnowflake, i * 50);
}

// Floating hearts effect
function createHeart() {
    const heartContainer = document.getElementById('heart-container');
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = '❤️';
    
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
    heart.style.animationDuration = (Math.random() * 4 + 6) + 's';
    heart.style.animationDelay = Math.random() * 2 + 's';
    
    heartContainer.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 12000);
}

// Create hearts continuously
setInterval(createHeart, heartInterval);

// Initial hearts
for (let i = 0; i < heartCount; i++) {
    setTimeout(createHeart, i * 200);
}

// Floating emotes effect
const emoteImages = ['dpt/emote1.jpg', 'dpt/emote2.jpg', 'dpt/emote3.jpg', 'dpt/emote4.jpg', 'dpt/emote5.jpg', 'dpt/emote6.jpg', 'dpt/emote7.jpg', 'dpt/emote8.jpg', 'dpt/emote9.jpg', 'dpt/emote10.jpg', 'dpt/emote11.jpg', 'dpt/emote12.jpg', 'dpt/emote13.jpg'];

function createFloatingEmote() {
    const emoteContainer = document.getElementById('emote-container');
    const emote = document.createElement('img');
    emote.className = 'floating-emote';
    emote.src = emoteImages[Math.floor(Math.random() * emoteImages.length)];
    
    emote.style.left = Math.random() * 100 + 'vw';
    emote.style.width = (Math.random() * 30 + 40) + 'px';
    emote.style.animationDuration = (Math.random() * 8 + 10) + 's';
    emote.style.animationDelay = Math.random() * 3 + 's';
    
    emoteContainer.appendChild(emote);
    
    setTimeout(() => {
        emote.remove();
    }, 15000);
}

// Create floating emotes continuously
setInterval(createFloatingEmote, emoteInterval);

// Initial floating emotes
for (let i = 0; i < emoteCount; i++) {
    setTimeout(createFloatingEmote, i * 300);
}

// Stage management
let currentStage = 1;
const totalStages = 4;

function updateProgress() {
    const progressFill = document.getElementById('progress-fill');
    const percentage = (currentStage / totalStages) * 100;
    progressFill.style.width = percentage + '%';
    
    // Update labels
    document.querySelectorAll('.progress-labels .label').forEach(label => {
        const stage = parseInt(label.dataset.stage);
        if (stage <= currentStage) {
            label.classList.add('active');
        } else {
            label.classList.remove('active');
        }
    });
}

function showStage(stageNumber) {
    // Hide all stages
    document.querySelectorAll('.stage').forEach(stage => {
        stage.classList.remove('active');
    });
    
    // Show target stage
    document.getElementById(`stage-${stageNumber}`).classList.add('active');
    
    currentStage = stageNumber;
    updateProgress();
}

// Global function for navigation buttons
window.goToStage = function(stageNumber) {
    showStage(stageNumber);
};

// Letter opening function
window.openLetter = function() {
    const envelope = document.getElementById('letter-envelope');
    envelope.classList.add('open');
};

// 3D Letter opening function
const envelope3d = document.getElementById('envelope-3d');
let isEnvelopeOpen = false;

if (envelope3d) {
    envelope3d.addEventListener('click', () => {
        if (!isEnvelopeOpen) {
            envelope3d.classList.add('opened');
            isEnvelopeOpen = true;
        } else {
            envelope3d.classList.remove('opened');
            isEnvelopeOpen = false;
        }
    });
}

// Interview logic
let noClickCount = 0;
const btnYes = document.getElementById('btn-yes');
const btnNo = document.getElementById('btn-no');
const messageBox = document.getElementById('message-box');

// Initial button sizes
let yesScale = 1;
let noScale = 1;

btnNo.addEventListener('click', () => {
    noClickCount++;
    
    // Increase Yes button size
    yesScale += 0.5;
    btnYes.style.transform = `scale(${yesScale})`;
    
    // Decrease No button size
    noScale -= 0.3;
    if (noScale < 0.3) noScale = 0.3;
    btnNo.style.transform = `scale(${noScale})`;
    
    // After 3 clicks, hide No button
    if (noClickCount >= 3) {
        btnNo.style.display = 'none';
        // Make Yes button even bigger
        yesScale = 2;
        btnYes.style.transform = `scale(${yesScale})`;
    }
});

btnYes.addEventListener('click', () => {
    // Show message box
    messageBox.innerHTML = '<p>Biết ngay là bé yêu anh màaaa 💕</p>';
    messageBox.classList.add('show');
    
    // Hide buttons
    btnYes.style.display = 'none';
    btnNo.style.display = 'none';
    
    // Auto advance to next stage after 3 seconds
    setTimeout(() => {
        showStage(2);
    }, 3000);
});

// Initialize
updateProgress();
