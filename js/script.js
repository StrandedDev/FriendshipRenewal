let selectedPackage = null;

const packages = {
    standard: {
        name: 'Standard',
        gradient: 'card-standard',
        benefits: ['5 reels/week shared', '2 homework help/month', 'Birthday wishes']
    },
    gold: {
        name: 'Gold',
        gradient: 'card-gold',
        benefits: ['35 reels/week shared', '5 calls/month', '5 homework help/month', 'Birthday surprises', 'Priority replies']
    },
    diamond: {
        name: 'Diamond',
        gradient: 'card-diamond',
        benefits: ['Unlimited EVERYTHING', 'Unlimited calls', 'Unlimited homework help', 'Monthly hangouts', '3 AM crisis support ']
    }
};


// Global Declaration
let date = new Date();
let YEAR = date.getFullYear();


// Navigation tabs switching
function switchTab(tab) {
    // Hide all content
    document.querySelectorAll('.tab-content').forEach(el => {
        el.classList.add('hidden');
    });

    // Remove active class from all tabs
    document.querySelectorAll('.tab-btn').forEach(el => {
        el.classList.remove('tab-active');
        el.classList.add('text-white/70');
    });

    // Show selected content
    document.getElementById(`content-${tab}`).classList.remove('hidden');

    // Add active class to selected tab
    const activeTab = document.getElementById(`tab-${tab}`);
    activeTab.classList.add('tab-active');
    activeTab.classList.remove('text-white/70');

    // If checkout tab and package selected, update card
    if (tab === 'checkout' && selectedPackage) {
        updateCard();
    }
}


// Select a package
function selectPackage(pkg) {
    selectedPackage = pkg;

    // Remove selection from all packages
    document.querySelectorAll('.package-card').forEach(el => {
        el.classList.remove('selected-package', 'ring-4', 'ring-yellow-400');
        el.style.boxShadow = '';
    });

    // Add selection to clicked package
    const selectedEl = document.getElementById(`pkg-${pkg}`);
    selectedEl.classList.add('selected-package', 'ring-4', 'ring-yellow-400');

    // Enable proceed button
    document.getElementById('proceed-btn').disabled = false;
    // document.getElementById('selection-prompt').textContent = `${packages[pkg].name} package selected! ✨`;
    document.getElementById('selection-prompt').textContent = `${packages[pkg].name} package selected! ✨`;
    try {
        showToast("success", `${packages[pkg].name} Package Selected Successfully.`);
    } catch (error) {
        showToast("error", "Unable to select package, Try again.");
    }
}



document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('valid-year').innerText = `${YEAR}`;     // on title bar
    document.getElementById('current-year').innerText = `${YEAR}`;     // on checkout page

    document.getElementById('valid-from-footer').innerText = `${YEAR}`;  // on footer
    document.getElementById('valid-to-footer').innerText = `${YEAR + 1}`;    // on footer
    
    // Select button text change
    setupContainerSelection();
});



function updateCard() {    
    const validFrom = document.getElementById('valid-from');
    const validTo = document.getElementById('valid-to');
    const card = document.getElementById('virtual-card');
    const pkg = packages[selectedPackage];

    // Remove all gradient classes
    card.classList.remove('card-standard', 'card-gold', 'card-diamond');
    card.classList.add(pkg.gradient);

    // Update badge text
    document.getElementById('package-badge').textContent = pkg.name.toUpperCase();

    // Update card validity    
    validFrom.innerText = `${YEAR}`;     // on card
    validTo.innerText = `${YEAR + 1}`;   // on card


    // Update info
    const cardInfo = document.getElementById('card-info');
    cardInfo.innerHTML = `
                <h3 class="text-2xl font-bold text-gray-800 mb-2 text-center">${pkg.name} Package</h3>
                <p class="text-gray-600 mb-4 text-center font-['Patrick_Hand_SC'] text-xl">Your friendship is renewed for ${YEAR}!</p>
                <div class="bg-gradient-to-r from-purple-100 to-pink-50 rounded-xl p-4 text-left w-[90%] inline-block">
                    <p class="font-semibold text-gray-700 mb-2">Your Benefits:</p>
                    <ul class="text-gray-600 space-y-1 font-['Patrick_Hand_SC'] text-lg">
                        ${pkg.benefits.map(b => `<li>• ${b}</li>`).join('')}
                    </ul>
                </div>
            `;
}



function celebrate() {
    const colors = ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#54a0ff', '#5f27cd', '#00d2d3', '#ff9f43'];

    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            confetti.style.width = Math.random() * 10 + 5 + 'px';
            confetti.style.height = Math.random() * 10 + 5 + 'px';
            document.body.appendChild(confetti);

            setTimeout(() => confetti.remove(), 3000);
        }, i * 30);
    }
}


// Make Toast
function showToast(type, text) {
    // Define type-based styles
    const typeStyles = {
        success: 'bg-white border-white text-black',
        error: 'bg-red-600 border-red-700 text-white',
        warning: 'bg-yellow-500 border-yellow-600 text-white',
        info: 'bg-blue-600 border-blue-700 text-white',
        default: 'bg-gray-800 border-gray-700 text-white'
    };

    const bgClass = typeStyles[type] || typeStyles.default;

    // Create toast element
    const toast = document.createElement('div');
    toast.className = `toast fixed bottom-20 left-1/2 -translate-x-1/2 px-6 py-4 rounded-lg border ${bgClass} font-medium text-sm md:text-base z-50 transition-all duration-300 transform translate-y-20 opacity-0`;

    toast.textContent = text;

    // Append to body
    document.body.appendChild(toast);

    // Trigger entrance animation
    setTimeout(() => {
        toast.classList.remove('translate-y-20', 'opacity-0');
        toast.classList.add('translate-y-0', 'opacity-100');
    }, 100);

    // Auto remove after 4 seconds
    setTimeout(() => {
        toast.classList.remove('translate-y-20', 'opacity-100');
        toast.classList.add('translate-y-20', 'opacity-0');

        // Remove from DOM after animation
        toast.addEventListener('transitionend', () => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        });
    }, 4000);
}


// Download the virtual card
document.getElementById('download-btn').addEventListener('click', async function () {
    const element = document.getElementById('virtual-card-wrapper');

    try {
        const canvas = await html2canvas(element, {
            scale: 4,
            useCORS: true,
            allowTaint: false,
            backgroundColor: null
        });

        // Convert canvas to image data URL
        const imageData = canvas.toDataURL('image/png');

        // Create download link
        const link = document.createElement('a');
        link.href = imageData;
        link.download = `friendship-card-${YEAR}.png`;
        link.click();

        // Make confetti
        celebrate();
    } catch (err) {
        console.error('Error generating image:', err);
        alert('Something went wrong – check console for details.');
    }
});



function setupContainerSelection() {
    const containers = document.querySelectorAll('.package-card');

    containers.forEach(container => {
        // Store default text if not already set
        const button = container.querySelector('.selectable');
        if (!container.dataset.default) {
            container.dataset.default = button.textContent.trim();
        }

        // Make the whole container clickable
        container.addEventListener('click', function() {
            // Reset all buttons to their default text
            containers.forEach(cont => {
                const btn = cont.querySelector('.selectable');
                btn.textContent = cont.dataset.default;
            });

            // Change only the clicked container's button to "selected"
            button.textContent = 'Selected';
        });
    });
}
