// #IAPour1000Burkinabe - Contact Form Component

class ContactForm {
    constructor() {
        this.form = document.getElementById('contactForm');
        this.formStatus = document.getElementById('formStatus');
        this.fields = this.getFormFields();
        this.validationRules = this.getValidationRules();
        this.isSubmitting = false;
        this.init();
    }
    
    // Initialize contact form
    init() {
        if (!this.form) return;
        
        this.setupEventListeners();
        this.setupRealTimeValidation();
        
        console.log('📧 Contact Form initialized');
    }
    
    // Get form fields
    getFormFields() {
        if (!this.form) return {};
        
        return {
            name: this.form.querySelector('#name'),
            email: this.form.querySelector('#email'),
            phone: this.form.querySelector('#phone'),
            inquiryType: this.form.querySelector('#inquiry-type'),
            message: this.form.querySelector('#message')
        };
    }
    
    // Get validation rules
    getValidationRules() {
        return {
            name: {
                required: true,
                minLength: 2,
                maxLength: 100,
                pattern: /^[a-zA-ZÀ-ÿ\s'-]+$/,
                errorMessages: {
                    required: 'Le nom est requis',
                    minLength: 'Le nom doit contenir au moins 2 caractères',
                    maxLength: 'Le nom ne peut pas dépasser 100 caractères',
                    pattern: 'Le nom ne peut contenir que des lettres, espaces, apostrophes et tirets'
                }
            },
            email: {
                required: true,
                pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                maxLength: 254,
                errorMessages: {
                    required: 'L\'email est requis',
                    pattern: 'Veuillez entrer une adresse email valide',
                    maxLength: 'L\'email ne peut pas dépasser 254 caractères'
                }
            },
            phone: {
                required: false,
                pattern: /^[\+]?[0-9\s\-\(\)]{8,20}$/,
                errorMessages: {
                    pattern: 'Veuillez entrer un numéro de téléphone valide'
                }
            },
            inquiryType: {
                required: true,
                errorMessages: {
                    required: 'Veuillez sélectionner un type de demande'
                }
            },
            message: {
                required: true,
                minLength: 10,
                maxLength: 2000,
                errorMessages: {
                    required: 'Le message est requis',
                    minLength: 'Le message doit contenir au moins 10 caractères',
                    maxLength: 'Le message ne peut pas dépasser 2000 caractères'
                }
            }
        };
    }
    
    // Setup event listeners
    setupEventListeners() {
        // Form submission
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSubmit();
        });
        
        // Prevent double submission
        this.form.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                e.preventDefault();
                if (!this.isSubmitting) {
                    this.handleSubmit();
                }
            }
        });
        
        // Auto-resize textarea
        if (this.fields.message) {
            this.fields.message.addEventListener('input', this.autoResizeTextarea);
        }
        
        // Format phone number as user types
        if (this.fields.phone) {
            this.fields.phone.addEventListener('input', this.formatPhoneNumber);
        }
        
        // Clear form button (if exists)
        const clearButton = this.form.querySelector('.clear-form');
        if (clearButton) {
            clearButton.addEventListener('click', () => {
                this.clearForm();
            });
        }
    }
    
    // Setup real-time validation
    setupRealTimeValidation() {
        Object.keys(this.fields).forEach(fieldName => {
            const field = this.fields[fieldName];
            if (!field) return;
            
            // Validate on blur
            field.addEventListener('blur', () => {
                this.validateField(fieldName);
            });
            
            // Clear errors on input (with debounce)
            field.addEventListener('input', this.debounce(() => {
                this.clearFieldError(fieldName);
                
                // Validate email in real-time
                if (fieldName === 'email' && field.value.length > 0) {
                    setTimeout(() => this.validateField(fieldName), 500);
                }
            }, 300));
            
            // Add ARIA attributes
            field.setAttribute('aria-describedby', `${fieldName}Error`);
        });
    }
    
    // Validate individual field
    validateField(fieldName) {
        const field = this.fields[fieldName];
        const rules = this.validationRules[fieldName];
        
        if (!field || !rules) return true;
        
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';
        
        // Required validation
        if (rules.required && !value) {
            isValid = false;
            errorMessage = rules.errorMessages.required;
        }
        
        // Pattern validation
        else if (value && rules.pattern && !rules.pattern.test(value)) {
            isValid = false;
            errorMessage = rules.errorMessages.pattern;
        }
        
        // Length validations
        else if (value && rules.minLength && value.length < rules.minLength) {
            isValid = false;
            errorMessage = rules.errorMessages.minLength;
        }
        
        else if (value && rules.maxLength && value.length > rules.maxLength) {
            isValid = false;
            errorMessage = rules.errorMessages.maxLength;
        }
        
        // Custom validations
        else if (fieldName === 'email' && value) {
            // Additional email validation
            if (value.includes('..') || value.startsWith('.') || value.endsWith('.')) {
                isValid = false;
                errorMessage = rules.errorMessages.pattern;
            }
        }
        
        // Show/hide error
        if (isValid) {
            this.clearFieldError(fieldName);
            field.setAttribute('aria-invalid', 'false');
        } else {
            this.showFieldError(fieldName, errorMessage);
            field.setAttribute('aria-invalid', 'true');
        }
        
        return isValid;
    }
    
    // Show field error
    showFieldError(fieldName, message) {
        const field = this.fields[fieldName];
        const errorElement = document.getElementById(`${fieldName}Error`);
        
        if (field && errorElement) {
            errorElement.textContent = message;
            errorElement.style.display = 'block';
            field.classList.add('error');
            
            // Add red border
            field.style.borderColor = 'var(--error-color)';
        }
    }
    
    // Clear field error
    clearFieldError(fieldName) {
        const field = this.fields[fieldName];
        const errorElement = document.getElementById(`${fieldName}Error`);
        
        if (field && errorElement) {
            errorElement.textContent = '';
            errorElement.style.display = 'none';
            field.classList.remove('error');
            field.style.borderColor = '';
        }
    }
    
    // Validate entire form
    validateForm() {
        let isValid = true;
        const errors = [];
        
        Object.keys(this.fields).forEach(fieldName => {
            if (!this.validateField(fieldName)) {
                isValid = false;
                errors.push(fieldName);
            }
        });
        
        return { isValid, errors };
    }
    
    // Handle form submission
    async handleSubmit() {
        if (this.isSubmitting) return;
        
        // Validate form
        const validation = this.validateForm();
        if (!validation.isValid) {
            this.showFormStatus('Veuillez corriger les erreurs ci-dessus.', 'error');
            
            // Focus first error field
            const firstErrorField = this.fields[validation.errors[0]];
            if (firstErrorField) {
                firstErrorField.focus();
            }
            
            return;
        }
        
        this.isSubmitting = true;
        this.showFormStatus('Envoi en cours...', 'info');
        this.setFormLoading(true);
        
        try {
            // Collect form data
            const formData = this.collectFormData();
            
            // Simulate form submission (replace with actual submission logic)
            const success = await this.submitForm(formData);
            
            if (success) {
                this.showFormStatus('Message envoyé avec succès! Nous vous répondrons bientôt.', 'success');
                this.clearForm();
                
                // Track successful submission
                this.trackFormSubmission(formData);
                
                // Show success toast
                if (window.IAPour1000Utils) {
                    window.IAPour1000Utils.showToast('Message envoyé avec succès!', 'success');
                }
            } else {
                throw new Error('Échec de l\'envoi');
            }
            
        } catch (error) {
            console.error('Form submission error:', error);
            this.showFormStatus('Erreur lors de l\'envoi. Veuillez réessayer.', 'error');
            
            if (window.IAPour1000Utils) {
                window.IAPour1000Utils.showToast('Erreur lors de l\'envoi du message', 'error');
            }
        } finally {
            this.isSubmitting = false;
            this.setFormLoading(false);
        }
    }
    
    // Collect form data
    collectFormData() {
        const data = {};
        
        Object.keys(this.fields).forEach(fieldName => {
            const field = this.fields[fieldName];
            if (field) {
                data[fieldName] = field.value.trim();
            }
        });
        
        // Add metadata
        data.timestamp = new Date().toISOString();
        data.userAgent = navigator.userAgent;
        data.language = navigator.language;
        data.referrer = document.referrer;
        
        return data;
    }
    
    // Submit form (placeholder - implement actual submission logic)
    async submitForm(formData) {
        // Simulate API call
        return new Promise((resolve) => {
            setTimeout(() => {
                // Simulate 90% success rate
                resolve(Math.random() > 0.1);
            }, 2000);
        });
        
        // Example implementations:
        
        // Option 1: EmailJS
        /*
        try {
            await emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {
                from_name: formData.name,
                from_email: formData.email,
                phone: formData.phone,
                inquiry_type: formData.inquiryType,
                message: formData.message
            });
            return true;
        } catch (error) {
            return false;
        }
        */
        
        // Option 2: Netlify Forms
        /*
        try {
            const response = await fetch('/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: new URLSearchParams({
                    'form-name': 'contact',
                    ...formData
                }).toString()
            });
            return response.ok;
        } catch (error) {
            return false;
        }
        */
        
        // Option 3: Custom API
        /*
        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            return response.ok;
        } catch (error) {
            return false;
        }
        */
    }
    
    // Show form status message
    showFormStatus(message, type) {
        if (!this.formStatus) return;
        
        this.formStatus.textContent = message;
        this.formStatus.className = `form-status ${type}`;
        this.formStatus.style.display = 'block';
        
        // Auto-hide success messages
        if (type === 'success') {
            setTimeout(() => {
                this.formStatus.style.display = 'none';
            }, 5000);
        }
        
        // Announce to screen readers
        const announcer = document.getElementById('announcer');
        if (announcer) {
            announcer.textContent = message;
        }
    }
    
    // Set form loading state
    setFormLoading(loading) {
        const submitButton = this.form.querySelector('button[type="submit"]');
        
        if (submitButton) {
            if (loading) {
                submitButton.disabled = true;
                submitButton.classList.add('loading');
                submitButton.textContent = 'Envoi...';
            } else {
                submitButton.disabled = false;
                submitButton.classList.remove('loading');
                submitButton.textContent = 'Envoyer le Message';
            }
        }
        
        // Disable all form fields during submission
        Object.values(this.fields).forEach(field => {
            if (field) {
                field.disabled = loading;
            }
        });
    }
    
    // Clear form
    clearForm() {
        this.form.reset();
        
        // Clear all errors
        Object.keys(this.fields).forEach(fieldName => {
            this.clearFieldError(fieldName);
        });
        
        // Hide form status
        if (this.formStatus) {
            this.formStatus.style.display = 'none';
        }
        
        // Reset textarea height
        if (this.fields.message) {
            this.fields.message.style.height = 'auto';
        }
        
        // Focus first field
        if (this.fields.name) {
            this.fields.name.focus();
        }
    }
    
    // Auto-resize textarea
    autoResizeTextarea(e) {
        const textarea = e.target;
        textarea.style.height = 'auto';
        textarea.style.height = textarea.scrollHeight + 'px';
    }
    
    // Format phone number
    formatPhoneNumber(e) {
        let value = e.target.value.replace(/\D/g, '');
        
        // Basic formatting for common patterns
        if (value.length >= 8) {
            if (value.startsWith('226')) {
                // Burkina Faso format: +226 XX XX XX XX
                value = value.replace(/(\d{3})(\d{2})(\d{2})(\d{2})(\d{2})/, '+$1 $2 $3 $4 $5');
            } else if (value.length === 8) {
                // Local format: XX XX XX XX
                value = value.replace(/(\d{2})(\d{2})(\d{2})(\d{2})/, '$1 $2 $3 $4');
            }
        }
        
        e.target.value = value;
    }
    
    // Track form submission for analytics
    trackFormSubmission(formData) {
        if (typeof gtag !== 'undefined') {
            gtag('event', 'form_submit', {
                form_type: 'contact',
                inquiry_type: formData.inquiryType
            });
        }
        
        console.log('📧 Contact form submitted:', {
            inquiryType: formData.inquiryType,
            timestamp: formData.timestamp
        });
    }
    
    // Debounce function
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
    // Get form statistics
    getStatistics() {
        const submissions = JSON.parse(localStorage.getItem('contact_submissions') || '[]');
        
        const inquiryTypes = {};
        submissions.forEach(submission => {
            inquiryTypes[submission.inquiryType] = (inquiryTypes[submission.inquiryType] || 0) + 1;
        });
        
        return {
            totalSubmissions: submissions.length,
            inquiryTypeDistribution: inquiryTypes,
            lastSubmission: submissions[submissions.length - 1]?.timestamp
        };
    }
    
    // Save submission to local storage (for admin reference)
    saveSubmissionLocally(formData) {
        try {
            const submissions = JSON.parse(localStorage.getItem('contact_submissions') || '[]');
            
            // Remove sensitive data for local storage
            const sanitizedData = {
                inquiryType: formData.inquiryType,
                timestamp: formData.timestamp,
                id: Date.now().toString()
            };
            
            submissions.push(sanitizedData);
            
            // Keep only last 100 submissions
            if (submissions.length > 100) {
                submissions.splice(0, submissions.length - 100);
            }
            
            localStorage.setItem('contact_submissions', JSON.stringify(submissions));
        } catch (error) {
            console.warn('Could not save submission locally:', error);
        }
    }
    
    // Prefill form with data (for testing or user convenience)
    prefillForm(data) {
        Object.keys(data).forEach(fieldName => {
            const field = this.fields[fieldName];
            if (field && data[fieldName]) {
                field.value = data[fieldName];
            }
        });
    }
    
    // Export form data for backup
    exportSubmissions() {
        const submissions = localStorage.getItem('contact_submissions');
        if (!submissions) {
            if (window.IAPour1000Utils) {
                window.IAPour1000Utils.showToast('Aucune soumission à exporter', 'info');
            }
            return;
        }
        
        const dataBlob = new Blob([submissions], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `contact_submissions_${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        URL.revokeObjectURL(url);
    }
}

// Initialize contact form when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    window.contactForm = new ContactForm();
});

// Export for use in admin panel
window.ContactForm = ContactForm;