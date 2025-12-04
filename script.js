// Work Type MBTI - Interactive Logic
const form = document.getElementById('mbtiForm');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');

// Track progress
let answeredQuestions = new Set();
const totalQuestions = 16;

// Update progress
function updateProgress() {
    const progress = (answeredQuestions.size / totalQuestions) * 100;
    progressFill.style.width = `${progress}%`;
    progressText.textContent = `${answeredQuestions.size} / ${totalQuestions}`;
}

// Listen to radio button changes
document.querySelectorAll('input[type="radio"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
        const questionName = e.target.name;
        answeredQuestions.add(questionName);
        updateProgress();

        // Add visual feedback
        const question = e.target.closest('.question');
        question.style.opacity = '0.7';
        setTimeout(() => {
            question.style.opacity = '1';
        }, 200);
    });
});

// Form submission
form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Calculate scores for each dimension
    const scores = {
        EI: 0, // Negative = E, Positive = I
        SN: 0, // Negative = S, Positive = N
        TF: 0, // Negative = T, Positive = F
        JP: 0  // Negative = J, Positive = P
    };

    // Collect all answers
    const formData = new FormData(form);
    const questions = document.querySelectorAll('.question');

    questions.forEach((question, index) => {
        const dimension = question.dataset.dimension;
        const questionName = `q${index + 1}`;
        const value = parseInt(formData.get(questionName));

        if (!isNaN(value)) {
            scores[dimension] += value;
        }
    });

    // Determine MBTI type
    let mbtiType = '';
    mbtiType += scores.EI >= 0 ? 'I' : 'E';
    mbtiType += scores.SN >= 0 ? 'N' : 'S';
    mbtiType += scores.TF >= 0 ? 'F' : 'T';
    mbtiType += scores.JP >= 0 ? 'P' : 'J';

    // Store result and redirect
    localStorage.setItem('mbtiResult', mbtiType);
    localStorage.setItem('mbtiScores', JSON.stringify(scores));

    // Animate transition
    form.style.opacity = '0';
    form.style.transform = 'translateY(-20px)';

    setTimeout(() => {
        window.location.href = 'result.html';
    }, 300);
});

// Add smooth scroll behavior
document.querySelectorAll('.question').forEach((question, index) => {
    question.style.animationDelay = `${index * 0.05}s`;
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key >= '1' && e.key <= '7') {
        const focusedElement = document.activeElement;
        if (focusedElement.closest('.question')) {
            const question = focusedElement.closest('.question');
            const options = question.querySelectorAll('input[type="radio"]');
            const index = parseInt(e.key) - 1;
            if (options[index]) {
                options[index].checked = true;
                options[index].dispatchEvent(new Event('change'));
            }
        }
    }
});
