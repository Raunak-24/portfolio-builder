// ============================================
// PDF GENERATION UTILITIES
// ============================================

/**
 * Enhanced PDF generation with styling
 */
class PDFGenerator {
    /**
     * Generate and download PDF
     */
    static async generatePDF(data, templateId) {
        try {
            const html = generatePortfolioHTML(data, templateId);
            const element = document.createElement('div');
            element.innerHTML = html;
            element.style.padding = '20px';

            const options = {
                margin: 10,
                filename: `${data.fullName.replace(/\s+/g, '_')}_Portfolio.pdf`,
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: { scale: 2, useCORS: true },
                jsPDF: { 
                    orientation: 'portrait', 
                    unit: 'mm', 
                    format: 'a4',
                    compress: true
                }
            };

            await html2pdf().set(options).from(element).save();
            console.log('PDF generated successfully');
        } catch (error) {
            console.error('Error generating PDF:', error);
            alert('Error generating PDF. Please try again.');
        }
    }

    /**
     * Validate data before PDF generation
     */
    static validateData(data) {
        const requiredFields = ['fullName', 'email', 'phone', 'college', 'branch'];
        const missing = requiredFields.filter(field => !data[field]);

        if (missing.length > 0) {
            throw new Error(`Missing required fields: ${missing.join(', ')}`);
        }

        return true;
    }
}