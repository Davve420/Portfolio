// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Solar Punk Page - Interactivity & Animations
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const LOCAL_COUNTER_KEY = 'solarpunk-joins-local';
const LOCAL_JOINED_KEY = 'solarpunk-joined-v2';
const LEGACY_JOINED_HASH_KEY = 'solarpunk-joined-hash-v1';

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SCROLL REVEAL - Cards fade in as you scroll
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

function initScrollReveal() {
    const revealCards = document.querySelectorAll('.reveal-card');

    if (!revealCards.length) return;

    // IntersectionObserver for efficient scroll detection
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Set CSS variable for staggered animation
                entry.target.style.setProperty('--reveal-index', index % 4);
                
                // Add visible class to trigger animation
                entry.target.classList.add('is-visible');
                
                // Stop observing this element (animation already done)
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px' // Trigger slightly before fully visible
    });

    revealCards.forEach((card) => observer.observe(card));
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// GLOBAL COUNTER - Track commitments
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

/**
 * Get local counter from browser storage
 */
function getLocalCounter() {
    try {
        const stored = localStorage.getItem(LOCAL_COUNTER_KEY);
        return stored ? parseInt(stored, 10) : 0;
    } catch {
        return 0;
    }
}

/**
 * Save local counter to browser storage
 */
function setLocalCounter(value) {
    try {
        localStorage.setItem(LOCAL_COUNTER_KEY, String(value));
    } catch {
        console.warn('Could not save counter to localStorage');
    }
}

function hasJoined() {
    try {
        const joined = localStorage.getItem(LOCAL_JOINED_KEY) === '1' ||
            Boolean(localStorage.getItem(LEGACY_JOINED_HASH_KEY));
        if (joined) {
            localStorage.setItem(LOCAL_JOINED_KEY, '1');
            localStorage.removeItem(LEGACY_JOINED_HASH_KEY);
        }
        return joined;
    } catch {
        return false;
    }
}

function markJoined() {
    try {
        localStorage.setItem(LOCAL_JOINED_KEY, '1');
        localStorage.removeItem(LEGACY_JOINED_HASH_KEY);
    } catch {
        console.warn('Could not save joined state to localStorage');
    }
}

/**
 * Increment counter and update display
 */
function incrementCounter() {
    if (hasJoined()) {
        return getLocalCounter();
    }

    const current = getLocalCounter();
    const updated = current + 1;
    setLocalCounter(updated);
    updateCounterDisplay(updated);
    return updated;
}

/**
 * Update counter display with animation
 */
function updateCounterDisplay(count) {
    const counterElement = document.getElementById('global-counter');
    if (!counterElement) return;

    // Animate the number change
    counterElement.textContent = count;
    counterElement.style.animation = 'none';
    
    // Trigger reflow to restart animation
    void counterElement.offsetWidth;
    
    counterElement.style.animation = 'pulse 0.4s ease-out';
}

/**
 * Setup join button
 */
function normalizeEmail(value) {
    return String(value || '').trim().toLowerCase();
}

async function getGlobalCommitCount() {
    try {
        const response = await fetch('/.netlify/functions/solarpunk');
        if (!response.ok) throw new Error(`Counter returned ${response.status}.`);
        const result = await response.json();
        if (!Number.isSafeInteger(result.count) || result.count < 0) {
            throw new Error('Counter returned an invalid value.');
        }
        return result.count;
    } catch (error) {
        console.warn('Could not load the shared Solar Punk counter, using the local value.', error);
        return getLocalCounter();
    }
}

function setupJoinButton() {
    const joinForm = document.getElementById('join-form');
    const joinEmail = document.getElementById('join-email');
    const joinButton = document.getElementById('join-button');
    const joinFeedback = document.getElementById('join-feedback');
    if (!joinButton || !joinForm || !joinEmail) return;

    const applyJoinedState = (message = 'Your sign-up is already saved in this browser.') => {
        joinButton.disabled = true;
        joinEmail.disabled = true;
        joinButton.textContent = '✓ Already registered';
        if (joinFeedback) {
            joinFeedback.className = 'join-feedback is-info';
            joinFeedback.textContent = message;
        }
    };

    if (hasJoined()) {
        applyJoinedState();
    }

    joinForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        if (hasJoined()) {
            applyJoinedState();
            return;
        }

        const email = normalizeEmail(joinEmail.value);
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            joinFeedback.className = 'join-feedback is-error';
            joinFeedback.textContent = 'Please enter a valid email address.';
            return;
        }

        joinButton.disabled = true;
        joinButton.textContent = 'Saving...';

        try {
            const response = await fetch('/.netlify/functions/solarpunk', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email })
            });
            if (response.status === 429) {
                const error = new Error('Too many sign-up attempts.');
                error.code = 'rate-limit';
                throw error;
            }
            if (response.status === 400) {
                const error = new Error('Enter a valid email address.');
                error.code = 'invalid-email';
                throw error;
            }
            if (!response.ok) throw new Error(`Sign-up returned ${response.status}.`);

            markJoined();
            const total = await getGlobalCommitCount();
            updateCounterDisplay(total);
            applyJoinedState('Thank you. Your sign-up is on the list.');
            if (joinFeedback) {
                joinFeedback.className = 'join-feedback is-success';
            }
        } catch (error) {
            if (error.code === 'rate-limit' || error.code === 'invalid-email') {
                joinButton.disabled = false;
                joinButton.textContent = 'Sign up ✨';
                if (joinFeedback) {
                    joinFeedback.className = 'join-feedback is-error';
                    joinFeedback.textContent = error.message;
                }
                return;
            }

            console.error('Solar Punk sign-up failed:', error);
            const count = incrementCounter();
            markJoined();
            updateCounterDisplay(count);
            joinButton.disabled = true;
            joinEmail.disabled = true;
            joinButton.textContent = '✓ Saved locally';
            if (joinFeedback) {
                joinFeedback.className = 'join-feedback is-info';
                joinFeedback.textContent = 'The shared sign-up service is unavailable. This is saved only in this browser.';
            }
        }
    });
}

/**
 * Initialize counter display on page load
 */
async function initializeCounter() {
    const count = await getGlobalCommitCount();
    updateCounterDisplay(count);
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// PAGE INIT
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

document.addEventListener('DOMContentLoaded', () => {
    initScrollReveal();
    setupJoinButton();
    initializeCounter();
});

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// DEBUG MODE - Show counters in console
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

if (window.location.search.includes('debug')) {
    setTimeout(() => {
        console.log('📊 Solar Punk Debug Info:');
        console.log('  Local joins:', getLocalCounter());
        console.log('  All localStorage keys:', Object.keys(localStorage));
    }, 500);
}
