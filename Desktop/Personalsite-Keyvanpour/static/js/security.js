(function() {
    'use strict';

    window.sanitizeText = function(text) {
        if (!text) return '';
        const element = document.createElement('div');
        element.textContent = text;
        return element.innerHTML;
    };

    const originalInnerHTML = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML');
    Object.defineProperty(Element.prototype, 'innerHTML', {
        get: function() {
            return originalInnerHTML.get.call(this);
        },
        set: function(value) {
            if (typeof value === 'string') {
                const sanitized = value.replace(/<script[^>]*>.*?<\/script>/gi, '')
                                       .replace(/on\w+="[^"]*"/gi, '');
                originalInnerHTML.set.call(this, sanitized);
            } else {
                originalInnerHTML.set.call(this, value);
            }
        }
    });

    if (window.top !== window.self) {
        window.top.location = window.self.location;
    }

    const SUBMIT_KEY = 'form_submit_log';
    const DAILY_LIMIT = 5;
    const COOLDOWN_SECONDS = 300;

    window.canSubmitForm = function() {
        const now = Date.now();
        const log = JSON.parse(localStorage.getItem(SUBMIT_KEY) || '[]');
        
        const oneDayAgo = now - 86400000;
        const filtered = log.filter(timestamp => timestamp > oneDayAgo);
        
        if (filtered.length >= DAILY_LIMIT) {
            return { allowed: false, reason: 'daily_limit' };
        }

        if (filtered.length > 0) {
            const last = filtered[filtered.length - 1];
            const diff = (now - last) / 1000;
            if (diff < COOLDOWN_SECONDS) {
                return { 
                    allowed: false, 
                    reason: 'cooldown', 
                    remaining: Math.ceil(COOLDOWN_SECONDS - diff) 
                };
            }
        }

        return { allowed: true };
    };

    window.recordSubmission = function() {
        const now = Date.now();
        const log = JSON.parse(localStorage.getItem(SUBMIT_KEY) || '[]');
        log.push(now);
        const oneDayAgo = now - 86400000;
        const filtered = log.filter(timestamp => timestamp > oneDayAgo);
        localStorage.setItem(SUBMIT_KEY, JSON.stringify(filtered));
    };

    document.addEventListener('securitypolicyviolation', function(e) {
        console.warn('CSP Violation:', e.violatedDirective, e.blockedURI);
    });

    const originalCreateElement = document.createElement;
    document.createElement = function(tagName) {
        const element = originalCreateElement.call(document, tagName);
        if (tagName.toLowerCase() === 'script') {
            const originalSetAttribute = element.setAttribute;
            element.setAttribute = function(name, value) {
                if (name === 'src' && value) {
                    const allowed = [
                        'https://cdnjs.cloudflare.com/',
                        'https://fonts.googleapis.com/',
                        'https://code.jquery.com/'
                    ];
                    const isAllowed = allowed.some(prefix => value.startsWith(prefix));
                    if (!isAllowed && !value.startsWith(window.location.origin)) {
                        console.warn('Blocked unsafe script source:', value);
                        return;
                    }
                }
                return originalSetAttribute.call(this, name, value);
            };
        }
        return element;
    };

    console.log('✅ Security module loaded successfully.');
})();
