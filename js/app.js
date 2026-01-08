/**
 * PhiloQuest - Main Application
 * Screen navigation, UI interactions, and event handling
 */

class PhiloQuestApp {
    constructor() {
        // Screen elements
        this.screens = {
            home: document.getElementById('home-screen'),
            mode: document.getElementById('mode-screen'),
            game: document.getElementById('game-screen'),
            result: document.getElementById('result-screen')
        };

        // Game instance
        this.game = new GameManager();

        // Bind methods
        this.init = this.init.bind(this);
        this.showScreen = this.showScreen.bind(this);
        this.handleAnswer = this.handleAnswer.bind(this);
        this.renderQuestion = this.renderQuestion.bind(this);

        // Initialize
        this.init();
    }

    /**
     * Initialize the application
     */
    init() {
        this.setupThemeToggle();
        this.setupEventListeners();
        this.updateHighScoreDisplay();
        this.applyStoredTheme();
    }

    /**
     * Apply stored theme from localStorage
     */
    applyStoredTheme() {
        const storedTheme = localStorage.getItem('philoquest_theme');
        if (storedTheme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
        }
    }

    /**
     * Setup theme toggle
     */
    setupThemeToggle() {
        const toggle = document.getElementById('theme-toggle');
        toggle.addEventListener('click', () => {
            const html = document.documentElement;
            const currentTheme = html.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            html.setAttribute('data-theme', newTheme);
            localStorage.setItem('philoquest_theme', newTheme);
        });
    }

    /**
     * Setup all event listeners
     */
    setupEventListeners() {
        // Home screen buttons
        document.getElementById('btn-start').addEventListener('click', () => {
            this.showScreen('mode');
        });

        document.getElementById('btn-how-to-play').addEventListener('click', () => {
            document.getElementById('how-to-play-modal').classList.add('active');
        });

        // Modal close buttons
        document.getElementById('btn-close-modal').addEventListener('click', () => {
            document.getElementById('how-to-play-modal').classList.remove('active');
        });

        document.getElementById('btn-got-it').addEventListener('click', () => {
            document.getElementById('how-to-play-modal').classList.remove('active');
        });

        // Close modal on overlay click
        document.querySelector('.modal-overlay').addEventListener('click', () => {
            document.getElementById('how-to-play-modal').classList.remove('active');
        });

        // Mode screen
        document.getElementById('btn-back-home').addEventListener('click', () => {
            this.showScreen('home');
        });

        // Mode selection
        document.querySelectorAll('.mode-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const mode = card.dataset.mode;
                this.startGame(mode);
            });
        });

        // Next question button
        document.getElementById('btn-next-question').addEventListener('click', () => {
            this.nextQuestion();
        });

        // Result screen buttons
        document.getElementById('btn-play-again').addEventListener('click', () => {
            this.showScreen('mode');
        });

        document.getElementById('btn-back-to-home').addEventListener('click', () => {
            this.showScreen('home');
            this.updateHighScoreDisplay();
        });
    }

    /**
     * Show a specific screen
     */
    showScreen(screenName) {
        Object.values(this.screens).forEach(screen => {
            screen.classList.remove('active');
        });
        this.screens[screenName].classList.add('active');
    }

    /**
     * Update high score display
     */
    updateHighScoreDisplay() {
        const highScore = GameManager.getHighScore();
        document.getElementById('high-score-value').textContent = highScore;
    }

    /**
     * Start a new game
     */
    startGame(mode) {
        this.game.init(mode);
        this.showScreen('game');

        // Show/hide timer based on mode
        const timerContainer = document.getElementById('timer-container');
        if (mode === 'challenge') {
            timerContainer.classList.remove('hidden');
        } else {
            timerContainer.classList.add('hidden');
        }

        // Reset combo display
        document.getElementById('combo-display').classList.remove('active');

        // Render first question
        this.renderQuestion();
    }

    /**
     * Render current question
     */
    renderQuestion() {
        const question = this.game.getCurrentQuestion();
        if (!question) return;

        // Update progress
        const progress = this.game.getProgress();
        document.getElementById('progress-bar').style.width = `${progress}%`;

        // Update counter
        document.getElementById('question-counter').textContent =
            `${this.game.currentQuestionIndex + 1}/${this.game.questions.length}`;

        // Update score
        document.getElementById('current-score').textContent = this.game.score;

        // Update category
        document.getElementById('category-tag').textContent = question.category;

        // Update question text
        document.getElementById('question-text').textContent = question.question;

        // Hide explanation
        document.getElementById('explanation-container').classList.add('hidden');

        // Render answers
        this.renderAnswers(question);

        // Start timer if challenge mode
        if (this.game.mode === 'challenge') {
            this.startGameTimer();
        }
    }

    /**
     * Render answer options
     */
    renderAnswers(question) {
        const container = document.getElementById('answers-container');
        container.innerHTML = '';

        const letters = ['A', 'B', 'C', 'D'];

        question.options.forEach((option, index) => {
            const button = document.createElement('button');
            button.className = 'answer-btn';
            button.dataset.index = index;
            button.innerHTML = `
                <span class="answer-letter">${letters[index]}</span>
                <span class="answer-text">${option}</span>
            `;
            button.addEventListener('click', () => this.handleAnswer(index));
            container.appendChild(button);
        });
    }

    /**
     * Handle answer selection
     */
    handleAnswer(answerIndex) {
        const result = this.game.checkAnswer(answerIndex);
        if (!result) return;

        // Stop timer
        this.game.stopTimer();

        // Get all answer buttons
        const buttons = document.querySelectorAll('.answer-btn');
        const question = this.game.getCurrentQuestion();

        // Disable all buttons
        buttons.forEach(btn => btn.disabled = true);

        // Mark correct answer
        buttons[question.correctAnswer].classList.add('correct');

        // Mark wrong answer if selected wrong
        if (!result.correct) {
            buttons[answerIndex].classList.add('incorrect');
        }

        // Update score display with animation
        const scoreEl = document.getElementById('current-score');
        scoreEl.textContent = result.totalScore;
        scoreEl.style.transform = 'scale(1.3)';
        setTimeout(() => {
            scoreEl.style.transform = 'scale(1)';
        }, 200);

        // Update combo display
        const comboDisplay = document.getElementById('combo-display');
        const comboCount = document.getElementById('combo-count');
        if (result.combo >= 2) {
            comboDisplay.classList.add('active');
            comboCount.textContent = result.combo;
        } else {
            comboDisplay.classList.remove('active');
        }

        // Show explanation (always in learn mode, optionally in challenge)
        this.showExplanation(result.correct, question);
    }

    /**
     * Show explanation after answer
     */
    showExplanation(isCorrect, question) {
        const container = document.getElementById('explanation-container');
        const icon = document.getElementById('explanation-icon');
        const title = document.getElementById('explanation-title');
        const text = document.getElementById('explanation-text');

        icon.className = 'explanation-icon ' + (isCorrect ? 'correct' : 'incorrect');
        icon.textContent = isCorrect ? '✓' : '✗';
        title.textContent = isCorrect ? 'Chính xác!' : 'Chưa đúng!';
        text.textContent = question.explanation;

        container.classList.remove('hidden');

        // Update button text based on remaining questions
        const nextBtn = document.getElementById('btn-next-question');
        if (this.game.hasMoreQuestions()) {
            nextBtn.textContent = 'Câu tiếp theo →';
        } else {
            nextBtn.textContent = 'Xem kết quả →';
        }
    }

    /**
     * Move to next question or show results
     */
    nextQuestion() {
        if (this.game.hasMoreQuestions()) {
            this.game.nextQuestion();
            this.renderQuestion();
        } else {
            this.showResults();
        }
    }

    /**
     * Show final results
     */
    showResults() {
        const results = this.game.getResults();

        // Save high score
        const isNewHighScore = GameManager.saveHighScore(results.score);

        // Update UI
        document.getElementById('result-trophy').textContent = results.trophy;
        document.getElementById('result-title').textContent =
            isNewHighScore ? '🎉 Điểm cao mới!' : 'Hoàn thành!';
        document.getElementById('result-rank').textContent = results.rank;
        document.getElementById('final-score').textContent = results.score;
        document.getElementById('correct-count').textContent = results.correctCount;
        document.getElementById('wrong-count').textContent = results.wrongCount;
        document.getElementById('max-combo').textContent = results.maxCombo;
        document.getElementById('result-message').textContent = results.message;

        this.showScreen('result');
    }

    /**
     * Start game timer (Challenge mode)
     */
    startGameTimer() {
        const timerText = document.getElementById('timer-text');
        const timerProgress = document.getElementById('timer-progress');
        const circumference = 2 * Math.PI * 45; // r = 45

        timerProgress.style.strokeDasharray = circumference;
        timerProgress.style.strokeDashoffset = 0;
        timerProgress.classList.remove('warning', 'danger');
        timerText.textContent = '15';

        this.game.startTimer(
            // On tick
            (timeLeft) => {
                timerText.textContent = timeLeft;
                const offset = circumference - (timeLeft / 15) * circumference;
                timerProgress.style.strokeDashoffset = offset;

                // Change color based on time
                if (timeLeft <= 5) {
                    timerProgress.classList.remove('warning');
                    timerProgress.classList.add('danger');
                } else if (timeLeft <= 10) {
                    timerProgress.classList.add('warning');
                }
            },
            // On timeout
            () => {
                const question = this.game.getCurrentQuestion();

                // Disable all answer buttons
                const buttons = document.querySelectorAll('.answer-btn');
                buttons.forEach(btn => btn.disabled = true);

                // Show correct answer
                buttons[question.correctAnswer].classList.add('correct');

                // Show explanation
                this.showExplanation(false, question);
            }
        );
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.app = new PhiloQuestApp();
});
