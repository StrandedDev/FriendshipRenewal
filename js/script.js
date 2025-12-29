
// Global Components
const titleCard = document.getElementById("title-card");
const profileWrapper = document.getElementById("profile-wrapper");
const indicatorPanel = document.getElementById("indicator-panel");


// Funtion that hides the candidate
function hideIntro() {
    // Hide elements
    titleCard.style.display = 'none';
    profileWrapper.style.display = 'none';
    
    // Show elements
    indicatorPanel.style.display = 'flex';
    
}



// Tab change
const bubbles = document.querySelectorAll('.bubble');
const bars = document.querySelectorAll('.bar');

// Function that handles switching to tabs
bubbles.forEach(bubble => {
    bubble.addEventListener('click', () => {
        const step = parseInt(bubble.dataset.step);

        bubbles.forEach((b, index) => {
            if (index + 1 <= step) {
                b.classList.add('active');
            } else {
                b.classList.remove('active');
            }
        });

        bars.forEach((bar, index) => {
            if (index + 1 < step) {
                bar.classList.add('active');
            } else {
                bar.classList.remove('active');
            }
        });
    });
});

// Set the first tab as active on page load
document.querySelector('.bubble[data-step="1"]').classList.add('active');
