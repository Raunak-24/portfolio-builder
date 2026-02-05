// ============================================
// PREVIEW & LIVE UPDATE FUNCTIONALITY
// ============================================

/**
 * Auto-update preview when form changes
 */
function enableLivePreview() {
    const formInputs = document.querySelectorAll('input, textarea');

    formInputs.forEach(input => {
        input.addEventListener('change', () => {
            if (formHandler) {
                formHandler.generatePreview();
            }
        });

        input.addEventListener('keyup', debounce(() => {
            if (formHandler) {
                formHandler.generatePreview();
            }
        }, 500));
    });
}

/**
 * Debounce function to avoid too many updates
 */
function debounce(func, delay) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, delay);
    };
}

/**
 * Initialize live preview
 */
document.addEventListener('DOMContentLoaded', () => {
    // Generate initial preview after a short delay
    setTimeout(() => {
        if (formHandler) {
            formHandler.generatePreview();
        }
    }, 1000);

    // Enable live preview
    enableLivePreview();
});