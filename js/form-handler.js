// ============================================
// FORM HANDLING & DATA MANAGEMENT
// ============================================

/**
 * Form state and management
 */
class PortfolioFormHandler {
    constructor() {
        this.currentTemplate = DEFAULT_TEMPLATE;
        this.skills = [];
        this.projects = [];
        this.initializeEventListeners();
        this.loadSampleData(); // Load sample data for demo
    }

    /**
     * Initialize all event listeners
     */
    initializeEventListeners() {
        // Skills
        document.getElementById('addSkillBtn').addEventListener('click', () => this.addSkill());
        document.getElementById('skillsInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                this.addSkill();
            }
        });

        // Projects
        document.getElementById('addProjectBtn').addEventListener('click', () => this.addProject());

        // Template selection
        document.querySelectorAll('.template-option').forEach(option => {
            option.addEventListener('click', (e) => this.selectTemplate(e.target.closest('.template-option')));
        });

        // Preview and Download
        document.getElementById('previewBtn').addEventListener('click', () => this.generatePreview());
        document.getElementById('downloadBtn').addEventListener('click', () => this.downloadPDF());

        // Add initial project form
        this.addProject();
    }

    /**
     * Add a skill from input
     */
    addSkill() {
        const input = document.getElementById('skillsInput');
        const skillsText = input.value.trim();

        if (!skillsText) {
            alert('Please enter at least one skill');
            return;
        }

        // Split by comma and add each skill
        const newSkills = skillsText.split(',').map(s => s.trim()).filter(s => s);
        this.skills = [...new Set([...this.skills, ...newSkills])];

        input.value = '';
        this.renderSkillsList();
    }

    /**
     * Remove a skill
     */
    removeSkill(index) {
        this.skills.splice(index, 1);
        this.renderSkillsList();
    }

    /**
     * Render skills display
     */
    renderSkillsList() {
        const container = document.getElementById('skillsList');
        container.innerHTML = '';

        this.skills.forEach((skill, index) => {
            const tag = document.createElement('div');
            tag.className = 'skill-tag';
            tag.innerHTML = `
                ${skill}
                <button type="button" onclick="formHandler.removeSkill(${index})">×</button>
            `;
            container.appendChild(tag);
        });
    }

    /**
     * Add a project form
     */
    addProject() {
        const projectIndex = this.projects.length;
        const projectContainer = document.getElementById('projectsList');

        const projectForm = document.createElement('div');
        projectForm.className = 'project-item';
        projectForm.id = `project-${projectIndex}`;
        projectForm.innerHTML = `
            <div class="project-header">
                <h4>Project ${projectIndex + 1}</h4>
                ${projectIndex > 0 ? `<button type="button" class="btn-remove" onclick="formHandler.removeProject(${projectIndex})">Remove</button>` : ''}
            </div>
            <div class="form-group">
                <label>Project Name</label>
                <input type="text" class="project-name" placeholder="My Awesome Project" onchange="formHandler.updateProject(${projectIndex})">
            </div>
            <div class="form-group">
                <label>Description</label>
                <textarea class="project-desc" placeholder="Brief description of the project" rows="2" onchange="formHandler.updateProject(${projectIndex})"></textarea>
            </div>
            <div class="form-group">
                <label>Technology Used</label>
                <input type="text" class="project-tech" placeholder="React, Node.js, MongoDB..." onchange="formHandler.updateProject(${projectIndex})">
            </div>
        `;

        projectContainer.appendChild(projectForm);
        this.projects.push({ name: '', description: '', tech: '' });
    }

    /**
     * Remove a project
     */
    removeProject(index) {
        this.projects.splice(index, 1);
        document.getElementById(`project-${index}`).remove();

        // Re-render to update indices
        this.renderAllProjects();
    }

    /**
     * Update project data
     */
    updateProject(index) {
        const projectDiv = document.getElementById(`project-${index}`);
        if (projectDiv) {
            this.projects[index] = {
                name: projectDiv.querySelector('.project-name').value,
                description: projectDiv.querySelector('.project-desc').value,
                tech: projectDiv.querySelector('.project-tech').value
            };
        }
    }

    /**
     * Re-render all projects (useful after removal)
     */
    renderAllProjects() {
        const container = document.getElementById('projectsList');
        container.innerHTML = '';
        this.projects.forEach((_, index) => {
            const projectForm = document.createElement('div');
            projectForm.className = 'project-item';
            projectForm.id = `project-${index}`;
            projectForm.innerHTML = `
                <div class="project-header">
                    <h4>Project ${index + 1}</h4>
                    ${index > 0 ? `<button type="button" class="btn-remove" onclick="formHandler.removeProject(${index})">Remove</button>` : ''}
                </div>
                <div class="form-group">
                    <label>Project Name</label>
                    <input type="text" class="project-name" placeholder="My Awesome Project" value="${escapeHTML(this.projects[index].name)}" onchange="formHandler.updateProject(${index})">
                </div>
                <div class="form-group">
                    <label>Description</label>
                    <textarea class="project-desc" placeholder="Brief description of the project" rows="2" onchange="formHandler.updateProject(${index})">${escapeHTML(this.projects[index].description)}</textarea>
                </div>
                <div class="form-group">
                    <label>Technology Used</label>
                    <input type="text" class="project-tech" placeholder="React, Node.js, MongoDB..." value="${escapeHTML(this.projects[index].tech)}" onchange="formHandler.updateProject(${index})">
                </div>
            `;
            container.appendChild(projectForm);
        });
    }

    /**
     * Select a template
     */
    selectTemplate(element) {
        document.querySelectorAll('.template-option').forEach(el => el.classList.remove('active'));
        element.classList.add('active');
        this.currentTemplate = element.dataset.template;
    }

    /**
     * Collect all form data
     */
    getFormData() {
        return {
            fullName: document.getElementById('fullName').value,
            phone: document.getElementById('phone').value,
            email: document.getElementById('email').value,
            college: document.getElementById('college').value,
            branch: document.getElementById('branch').value,
            school10: document.getElementById('school10').value,
            marks10: document.getElementById('marks10').value,
            school12: document.getElementById('school12').value,
            marks12: document.getElementById('marks12').value,
            skills: this.skills,
            projects: this.projects
        };
    }

    /**
     * Generate preview
     */
    generatePreview() {
        const data = this.getFormData();
        const previewContainer = document.getElementById('portfolioPreview');

        const html = generatePortfolioHTML(data, this.currentTemplate);
        previewContainer.innerHTML = `<div class="portfolio-preview-content">${html}</div>`;
    }

    /**
     * Download as PDF
     */
    downloadPDF() {
        const data = this.getFormData();
        
        if (!data.fullName || !data.email || !data.phone) {
            alert('Please fill in all required fields');
            return;
        }

        const html = generatePortfolioHTML(data, this.currentTemplate);
        const element = document.createElement('div');
        element.innerHTML = html;

        const options = {
            margin: 10,
            filename: `${data.fullName.replace(/\s+/g, '_')}_Portfolio.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { orientation: 'portrait', unit: 'mm', format: 'a4' }
        };

        html2pdf().set(options).from(element).save();
    }

    /**
     * Load sample data for demo
     */
    loadSampleData() {
        setTimeout(() => {
            document.getElementById('fullName').value = 'John Doe';
            document.getElementById('phone').value = '+91 98765 43210';
            document.getElementById('email').value = 'john.doe@example.com';
            document.getElementById('college').value = 'ABC University';
            document.getElementById('branch').value = 'Computer Science & Engineering';
            document.getElementById('school10').value = 'Central High School';
            document.getElementById('marks10').value = '92';
            document.getElementById('school12').value = 'Modern Senior Secondary';
            document.getElementById('marks12').value = '88';

            // Add sample skills
            this.skills = ['JavaScript', 'React', 'CSS', 'Python', 'SQL', 'Git'];
            this.renderSkillsList();

            // Add sample projects
            this.projects[0] = {
                name: 'E-Commerce Platform',
                description: 'Built a full-stack e-commerce website with product catalog, shopping cart, and payment integration.',
                tech: 'React, Node.js, MongoDB'
            };

            this.addProject();
            this.projects[1] = {
                name: 'Task Management App',
                description: 'Developed a collaborative task management application with real-time updates.',
                tech: 'React, Firebase'
            };

            this.renderAllProjects();

            // Select modern template
            document.querySelector('[data-template="modern"]').click();
            
            console.log('Sample data loaded. Click Preview Portfolio to see the portfolio!');
        }, 500);
    }
}

// Initialize form handler when DOM is ready
let formHandler;
document.addEventListener('DOMContentLoaded', () => {
    formHandler = new PortfolioFormHandler();
});