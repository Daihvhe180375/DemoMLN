/**
 * PhiloQuest - Game Logic
 * Core game mechanics, scoring, and timer
 */

class GameManager {
    constructor() {
        this.questions = [];
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.combo = 0;
        this.maxCombo = 0;
        this.correctCount = 0;
        this.wrongCount = 0;
        this.mode = 'learn'; // 'learn' or 'challenge'
        this.timer = null;
        this.timeLeft = 15;
        this.isAnswered = false;
        this.questionsPerGame = 10;
    }

    /**
     * Initialize a new game
     * @param {string} mode - 'learn' or 'challenge'
     */
    init(mode) {
        this.mode = mode;
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.combo = 0;
        this.maxCombo = 0;
        this.correctCount = 0;
        this.wrongCount = 0;
        this.isAnswered = false;

        // Shuffle and select questions
        this.questions = this.shuffleArray([...QUESTIONS]).slice(0, this.questionsPerGame);
    }

    /**
     * Shuffle array using Fisher-Yates algorithm
     */
    shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    /**
     * Get current question
     */
    getCurrentQuestion() {
        return this.questions[this.currentQuestionIndex];
    }

    /**
     * Check if there are more questions
     */
    hasMoreQuestions() {
        return this.currentQuestionIndex < this.questions.length - 1;
    }

    /**
     * Move to next question
     */
    nextQuestion() {
        this.currentQuestionIndex++;
        this.isAnswered = false;
        return this.getCurrentQuestion();
    }

    /**
     * Calculate score for an answer
     * @param {boolean} isCorrect - Whether the answer is correct
     */
    calculateScore(isCorrect) {
        if (isCorrect) {
            let points = 10; // Base points

            // Combo bonus
            this.combo++;
            if (this.combo >= 5) {
                points += 8;
            } else if (this.combo >= 3) {
                points += 4;
            } else if (this.combo >= 2) {
                points += 2;
            }

            // Track max combo
            if (this.combo > this.maxCombo) {
                this.maxCombo = this.combo;
            }

            this.score += points;
            this.correctCount++;

            return {
                correct: true,
                points: points,
                combo: this.combo,
                totalScore: this.score
            };
        } else {
            this.combo = 0;
            this.wrongCount++;

            return {
                correct: false,
                points: 0,
                combo: 0,
                totalScore: this.score
            };
        }
    }

    /**
     * Check answer
     * @param {number} answerIndex - Index of selected answer
     */
    checkAnswer(answerIndex) {
        if (this.isAnswered) return null;

        this.isAnswered = true;
        const question = this.getCurrentQuestion();
        const isCorrect = answerIndex === question.correctAnswer;

        return this.calculateScore(isCorrect);
    }

    /**
     * Get progress percentage
     */
    getProgress() {
        return ((this.currentQuestionIndex + 1) / this.questions.length) * 100;
    }

    /**
     * Get final results
     */
    getResults() {
        const percentage = (this.correctCount / this.questions.length) * 100;
        let rank, trophy, message;

        if (percentage >= 90) {
            rank = "Triết Gia Bậc Thầy 🏆";
            trophy = "🏆";
            message = "Xuất sắc! Bạn đã nắm vững triết học Mác-Lênin!";
        } else if (percentage >= 70) {
            rank = "Triết Gia Tập Sự ⭐";
            trophy = "⭐";
            message = "Rất tốt! Bạn có nền tảng triết học vững chắc.";
        } else if (percentage >= 50) {
            rank = "Tư Duy Biện Chứng Sơ Cấp 📚";
            trophy = "📚";
            message = "Khá! Hãy tiếp tục học hỏi thêm nhé.";
        } else {
            rank = "Triết Học Nhập Môn 🧠";
            trophy = "🧠";
            message = "Hãy ôn lại các khái niệm cơ bản và thử lại!";
        }

        return {
            score: this.score,
            correctCount: this.correctCount,
            wrongCount: this.wrongCount,
            maxCombo: this.maxCombo,
            percentage: percentage,
            rank: rank,
            trophy: trophy,
            message: message
        };
    }

    /**
     * Start timer (Challenge mode)
     * @param {Function} onTick - Callback for each second
     * @param {Function} onTimeout - Callback when time runs out
     */
    startTimer(onTick, onTimeout) {
        if (this.mode !== 'challenge') return;

        this.stopTimer();
        this.timeLeft = 15;

        this.timer = setInterval(() => {
            this.timeLeft--;
            onTick(this.timeLeft);

            if (this.timeLeft <= 0) {
                this.stopTimer();
                if (!this.isAnswered) {
                    this.isAnswered = true;
                    this.combo = 0;
                    this.wrongCount++;
                    onTimeout();
                }
            }
        }, 1000);
    }

    /**
     * Stop timer
     */
    stopTimer() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
    }

    /**
     * Get high score from localStorage
     */
    static getHighScore() {
        return parseInt(localStorage.getItem('philoquest_highscore') || '0', 10);
    }

    /**
     * Save high score to localStorage
     */
    static saveHighScore(score) {
        const currentHigh = GameManager.getHighScore();
        if (score > currentHigh) {
            localStorage.setItem('philoquest_highscore', score.toString());
            return true;
        }
        return false;
    }
}

// Make available globally
window.GameManager = GameManager;
