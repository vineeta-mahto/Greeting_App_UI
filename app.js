document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('greeting-form');
    const input = document.getElementById('name-input');
    const greetingMessage = document.getElementById('greeting-message');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const name = input.value.trim();
        if (!name) return;

        // Optionally disable button to prevent double submission
        const submitBtn = document.getElementById('submit-btn');
        submitBtn.disabled = true;

        try {
            // Send to backend
            const response = await fetch('/api/greet', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ name })
            });

            if (!response.ok) {
                throw new Error('Failed to fetch greeting');
            }

            const data = await response.json();

            // Setup message for animation
            greetingMessage.textContent = data.message;
            greetingMessage.classList.remove('hidden');
            
            // To reliably trigger CSS transitions on consecutive submissions:
            // 1. Remove the visible class
            greetingMessage.classList.remove('visible');
            
            // 2. Trigger a reflow
            void greetingMessage.offsetWidth;
            
            // 3. Add the visible class back
            greetingMessage.classList.add('visible');

            // Trigger celebration effect
            triggerConfetti();

            // Reset UI
            input.value = '';
            greetingMessage.style.color = 'var(--primary-color)';
            
        } catch (error) {
            console.error('Error:', error);
            greetingMessage.textContent = 'Oops! Something went wrong.';
            greetingMessage.classList.remove('hidden');
            greetingMessage.classList.add('visible');
            greetingMessage.style.color = '#ff4d4d'; // error red
        } finally {
            submitBtn.disabled = false;
        }
    });

    function triggerConfetti() {
        // Use realistic confetti effect via canvas-confetti
        // Assumes confetti is loaded globally via CDN
        var count = 200;
        var defaults = {
            origin: { y: 0.7 },
            zIndex: 1000
        };

        function fire(particleRatio, opts) {
            confetti(Object.assign({}, defaults, opts, {
                particleCount: Math.floor(count * particleRatio)
            }));
        }

        fire(0.25, {
            spread: 26,
            startVelocity: 55,
        });
        fire(0.2, {
            spread: 60,
        });
        fire(0.35, {
            spread: 100,
            decay: 0.91,
            scalar: 0.8
        });
        fire(0.1, {
            spread: 120,
            startVelocity: 25,
            decay: 0.92,
            scalar: 1.2
        });
        fire(0.1, {
            spread: 120,
            startVelocity: 45,
        });
    }
});
