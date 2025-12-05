// SNOW Customer Review Application
class SNOWCustomerReview {
    constructor() {
        this.reviews = [];
        this.maxWords = 150;
        this.initializeApp();
    }

    initializeApp() {
        this.setupEventListeners();
        this.updateWordCount();
    }

    setupEventListeners() {
        // Form submission
        const form = document.getElementById('reviewForm');
        form.addEventListener('submit', (e) => this.handleSubmit(e));

        // Clear form button
        document.getElementById('clearForm').addEventListener('click', () => {
            this.clearForm();
        });

        // Word counter for management info
        const managementInfo = document.getElementById('managementInfo');
        managementInfo.addEventListener('input', () => this.updateWordCount());

        // Copy all reviews button
        document.getElementById('copyAllBtn').addEventListener('click', () => {
            this.copyAllReviews();
        });

        // Clear all reviews button
        document.getElementById('clearAllBtn').addEventListener('click', () => {
            this.clearAllReviews();
        });
    }

    updateWordCount() {
        const textarea = document.getElementById('managementInfo');
        const wordCountSpan = document.getElementById('wordCount');
        const wordCounter = document.querySelector('.word-counter');
        
        // Count words (split by whitespace and filter empty strings)
        const text = textarea.value.trim();
        const words = text ? text.split(/\s+/).filter(word => word.length > 0) : [];
        const wordCount = words.length;
        
        wordCountSpan.textContent = wordCount;
        
        // Update styling based on word count
        wordCounter.classList.remove('warning', 'error');
        
        if (wordCount > this.maxWords) {
            wordCounter.classList.add('error');
        } else if (wordCount > this.maxWords * 0.9) {
            wordCounter.classList.add('warning');
        }
    }

    handleSubmit(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(e.target);
        
        // Validate word count
        const managementInfo = formData.get('managementInfo');
        const words = managementInfo.trim().split(/\s+/).filter(word => word.length > 0);
        
        if (words.length > this.maxWords) {
            this.showToast(`Please limit management information to ${this.maxWords} words or less.`, 'error');
            return;
        }
        
        // Create review object
        const review = {
            id: Date.now().toString(36) + Math.random().toString(36).substr(2),
            customerName: formData.get('customerName'),
            managementInfo: managementInfo,
            renewalDue: formData.get('renewalDue'),
            ltsStatus: formData.get('ltsStatus'),
            aemVersion: formData.get('aemVersion'),
            patching: `${formData.get('patchingSchedule')} - ${formData.get('patchingStatus')}`,
            load: formData.get('load'),
            overages: formData.get('overages'),
            timestamp: new Date().toISOString()
        };
        
        // Add review to array
        this.reviews.push(review);
        
        // Update UI
        this.renderReviews();
        this.clearForm();
        this.showToast('Customer review added successfully!', 'success');
        
        // Scroll to reviews section on mobile
        if (window.innerWidth <= 968) {
            document.querySelector('.reviews-section').scrollIntoView({ behavior: 'smooth' });
        }
    }

    clearForm() {
        document.getElementById('reviewForm').reset();
        this.updateWordCount();
    }

    renderReviews() {
        const reviewsList = document.getElementById('reviewsList');
        const reviewCount = document.getElementById('reviewCount');
        const reviewsActions = document.getElementById('reviewsActions');
        
        // Update count
        reviewCount.textContent = this.reviews.length;
        
        // Show/hide action buttons
        if (this.reviews.length > 0) {
            reviewsActions.style.display = 'flex';
        } else {
            reviewsActions.style.display = 'none';
        }
        
        // Clear existing content
        reviewsList.innerHTML = '';
        
        // Show empty state if no reviews
        if (this.reviews.length === 0) {
            reviewsList.innerHTML = `
                <div class="empty-state">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M9 11l3 3L22 4"></path>
                        <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"></path>
                    </svg>
                    <h3>No Reviews Added Yet</h3>
                    <p>Fill out the form above to add your first customer review</p>
                </div>
            `;
            return;
        }
        
        // Render each review (most recent first)
        const sortedReviews = [...this.reviews].reverse();
        sortedReviews.forEach(review => {
            const reviewCard = this.createReviewCard(review);
            reviewsList.appendChild(reviewCard);
        });
    }

    createReviewCard(review) {
        const card = document.createElement('div');
        card.className = 'review-card';
        card.setAttribute('data-review-id', review.id);
        
        const renewalClass = review.renewalDue === 'Yes' ? 'renewal-yes' : 'renewal-no';
        
        card.innerHTML = `
            <div class="review-card-header">
                <div class="review-customer-name">${this.escapeHtml(review.customerName)}</div>
                <button class="review-remove-btn" onclick="app.removeReview('${review.id}')">Remove</button>
            </div>
            <div class="review-card-content">
                <div class="review-field">
                    <div class="review-field-label">Renewal Due Soon</div>
                    <div class="review-field-value ${renewalClass}">${review.renewalDue}</div>
                </div>
                <div class="review-field">
                    <div class="review-field-label">LTS Status</div>
                    <div class="review-field-value">${this.escapeHtml(review.ltsStatus)}</div>
                </div>
                <div class="review-field">
                    <div class="review-field-label">AEM Version</div>
                    <div class="review-field-value">${this.escapeHtml(review.aemVersion)}</div>
                </div>
                <div class="review-field">
                    <div class="review-field-label">Patching</div>
                    <div class="review-field-value">${this.escapeHtml(review.patching)}</div>
                </div>
                <div class="review-field">
                    <div class="review-field-label">Load</div>
                    <div class="review-field-value">${this.escapeHtml(review.load)}</div>
                </div>
                <div class="review-field">
                    <div class="review-field-label">Overages</div>
                    <div class="review-field-value">${this.escapeHtml(review.overages)}</div>
                </div>
                <div class="review-field">
                    <div class="review-field-label">Additional Information for Management</div>
                    <div class="review-field-value">${this.escapeHtml(review.managementInfo)}</div>
                </div>
            </div>
        `;
        
        return card;
    }

    removeReview(reviewId) {
        // Confirm removal
        if (!confirm('Are you sure you want to remove this customer review?')) {
            return;
        }
        
        // Remove from array
        this.reviews = this.reviews.filter(review => review.id !== reviewId);
        
        // Update UI
        this.renderReviews();
        this.showToast('Customer review removed.', 'success');
    }

    clearAllReviews() {
        // Confirm clearing all
        if (!confirm(`Are you sure you want to clear all ${this.reviews.length} customer reviews? This cannot be undone.`)) {
            return;
        }
        
        // Clear array
        this.reviews = [];
        
        // Update UI
        this.renderReviews();
        this.showToast('All customer reviews cleared.', 'success');
    }

    copyAllReviews() {
        if (this.reviews.length === 0) {
            this.showToast('No reviews to copy.', 'error');
            return;
        }
        
        // Generate plain text format
        const textContent = this.generateEmailText();
        
        // Copy to clipboard
        this.copyToClipboard(textContent);
    }

    generateEmailText() {
        let text = 'SNOW Customer Reviews\n';
        text += '='.repeat(50) + '\n\n';
        
        // Add each review
        this.reviews.forEach((review, index) => {
            text += `Customer: ${review.customerName}\n`;
            text += `Renewal Due Soon: ${review.renewalDue}\n`;
            text += `LTS Status: ${review.ltsStatus}\n`;
            text += `AEM Version: ${review.aemVersion}\n`;
            text += `Patching: ${review.patching}\n`;
            text += `Load: ${review.load}\n`;
            text += `Overages: ${review.overages}\n`;
            text += `Additional Information: ${review.managementInfo}\n`;
            
            // Add separator between reviews (but not after the last one)
            if (index < this.reviews.length - 1) {
                text += '\n' + '-'.repeat(50) + '\n\n';
            }
        });
        
        text += '\n' + '='.repeat(50) + '\n';
        text += `Total Reviews: ${this.reviews.length}\n`;
        text += `Generated: ${new Date().toLocaleString()}\n`;
        
        return text;
    }

    async copyToClipboard(text) {
        try {
            // Modern clipboard API
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(text);
                this.showToast('All reviews copied to clipboard! Ready to paste into email.', 'success');
            } else {
                // Fallback for older browsers or non-secure contexts
                const textArea = document.createElement('textarea');
                textArea.value = text;
                textArea.style.position = 'fixed';
                textArea.style.left = '-999999px';
                textArea.style.top = '-999999px';
                document.body.appendChild(textArea);
                textArea.focus();
                textArea.select();
                
                const successful = document.execCommand('copy');
                document.body.removeChild(textArea);
                
                if (successful) {
                    this.showToast('All reviews copied to clipboard! Ready to paste into email.', 'success');
                } else {
                    throw new Error('Copy command failed');
                }
            }
        } catch (err) {
            console.error('Failed to copy:', err);
            
            // Show the text in a modal or alert as last resort
            const shouldShowText = confirm('Unable to copy automatically. Would you like to see the text to copy manually?');
            if (shouldShowText) {
                this.showTextModal(text);
            }
        }
    }

    showTextModal(text) {
        // Create a simple modal to display the text
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.7);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            padding: 20px;
        `;
        
        const content = document.createElement('div');
        content.style.cssText = `
            background: white;
            padding: 30px;
            border-radius: 8px;
            max-width: 800px;
            max-height: 90vh;
            overflow-y: auto;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
        `;
        
        content.innerHTML = `
            <h3 style="margin-bottom: 16px; color: #111827;">Copy this text for your email:</h3>
            <textarea readonly style="
                width: 100%;
                height: 400px;
                padding: 12px;
                border: 1px solid #e5e7eb;
                border-radius: 6px;
                font-family: monospace;
                font-size: 13px;
                resize: vertical;
            ">${this.escapeHtml(text)}</textarea>
            <button onclick="this.closest('div[style*=fixed]').remove()" style="
                margin-top: 16px;
                padding: 10px 20px;
                background: #2563eb;
                color: white;
                border: none;
                border-radius: 6px;
                cursor: pointer;
                font-weight: 600;
            ">Close</button>
        `;
        
        modal.appendChild(content);
        document.body.appendChild(modal);
        
        // Select the text
        const textarea = content.querySelector('textarea');
        textarea.focus();
        textarea.select();
    }

    showToast(message, type = 'success') {
        const toast = document.getElementById('toast');
        toast.textContent = message;
        toast.className = `toast ${type}`;
        
        // Trigger reflow to restart animation
        void toast.offsetWidth;
        
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize the application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.app = new SNOWCustomerReview();
});

