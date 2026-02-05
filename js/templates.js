// ============================================
// TEMPLATE DEFINITIONS & CONFIGURATIONS
// ============================================

/**
 * Template System
 * Defines all available portfolio templates
 */

const TEMPLATES = {
    modern: {
        name: 'Modern',
        class: 'template-modern',
        description: 'Gradient-based modern design'
    },
    classic: {
        name: 'Classic',
        class: 'template-classic',
        description: 'Traditional serif-based design'
    },
    minimal: {
        name: 'Minimal',
        class: 'template-minimal',
        description: 'Clean and simple design'
    },
    colorful: {
        name: 'Colorful',
        class: 'template-colorful',
        description: 'Vibrant and playful design'
    },
    professional: {
        name: 'Professional',
        class: 'template-professional',
        description: 'Corporate and formal design'
    },
    creative: {
        name: 'Creative',
        class: 'template-creative',
        description: 'Modern and artistic design'
    }
};

// Default template
const DEFAULT_TEMPLATE = 'modern';

/**
 * Generate portfolio HTML based on template
 * @param {Object} data - User data
 * @param {String} templateId - Template ID
 * @returns {String} - Generated HTML
 */
function generatePortfolioHTML(data, templateId) {
    const template = TEMPLATES[templateId] || TEMPLATES[DEFAULT_TEMPLATE];
    const templateClass = template.class;

    // Validate required data
    if (!data.fullName || !data.email || !data.phone) {
        return '<p style="padding: 2rem; text-align: center; color: #dc2626;">Please fill in all required fields (Name, Email, Phone)</p>';
    }

    // Build HTML
    let html = `<div class="${templateClass}">`;
    
    // Header
    html += generatePortfolioHeader(data);
    
    // Content
    html += '<div class="portfolio-content">';
    html += generateContactSection(data);
    html += generateAcademicSection(data);
    html += generateSkillsSection(data);
    html += generateProjectsSection(data);
    html += '</div>';
    
    html += '</div>';

    return html;
}

/**
 * Generate portfolio header
 */
function generatePortfolioHeader(data) {
    return `
        <div class="portfolio-header">
            <h1>${escapeHTML(data.fullName)}</h1>
            <p>${escapeHTML(data.college)} | ${escapeHTML(data.branch)}</p>
        </div>
    `;
}

/**
 * Generate contact information section
 */
function generateContactSection(data) {
    return `
        <section class="section">
            <h2 class="section-title">📞 Contact Information</h2>
            <div class="contact-info">
                <div class="contact-info-item">
                    <strong>Email:</strong>
                    <span>${escapeHTML(data.email)}</span>
                </div>
                <div class="contact-info-item">
                    <strong>Phone:</strong>
                    <span>${escapeHTML(data.phone)}</span>
                </div>
            </div>
        </section>
    `;
}

/**
 * Generate academic details section
 */
function generateAcademicSection(data) {
    let html = '<section class="section"><h2 class="section-title">🎓 Academic Details</h2>';

    if (data.school10 || data.marks10) {
        html += `
            <div class="academic-item">
                <h3>10th Standard</h3>
                <p><strong>School:</strong> ${escapeHTML(data.school10 || 'N/A')}</p>
                <p><strong>Percentage:</strong> ${data.marks10 ? parseFloat(data.marks10).toFixed(2) + '%' : 'N/A'}</p>
            </div>
        `;
    }

    if (data.school12 || data.marks12) {
        html += `
            <div class="academic-item">
                <h3>12th Standard</h3>
                <p><strong>School:</strong> ${escapeHTML(data.school12 || 'N/A')}</p>
                <p><strong>Percentage:</strong> ${data.marks12 ? parseFloat(data.marks12).toFixed(2) + '%' : 'N/A'}</p>
            </div>
        `;
    }

    html += '</section>';
    return html;
}

/**
 * Generate skills section
 */
function generateSkillsSection(data) {
    if (!data.skills || data.skills.length === 0) {
        return '';
    }

    let html = '<section class="section"><h2 class="section-title">🛠 Skills</h2><div class="skills-container">';

    data.skills.forEach(skill => {
        html += `<span class="skill-badge">${escapeHTML(skill.trim())}</span>`;
    });

    html += '</div></section>';
    return html;
}

/**
 * Generate projects section
 */
function generateProjectsSection(data) {
    if (!data.projects || data.projects.length === 0) {
        return '';
    }

    let html = '<section class="section"><h2 class="section-title">💼 Projects</h2>';

    data.projects.forEach(project => {
        html += `
            <div class="project-card">
                <h3>${escapeHTML(project.name)}</h3>
                <p>${escapeHTML(project.description)}</p>
                ${project.tech ? `<strong>Technologies: ${escapeHTML(project.tech)}</strong>` : ''}
            </div>
        `;
    });

    html += '</section>';
    return html;
}

/**
 * Escape HTML to prevent XSS
 */
function escapeHTML(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}