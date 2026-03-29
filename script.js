document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('audit-modal');
    const openBtn = document.getElementById('open-audit-btn');
    const closeBtn = document.getElementById('close-modal-btn');
    const form = document.getElementById('audit-form');
    const statusText = document.getElementById('form-status');

    // Open Modal
    openBtn.addEventListener('click', () => {
        modal.style.display = 'flex';
        // Small delay to allow display flex to apply before animating opacity
        setTimeout(() => {
            modal.classList.add('active');
        }, 10);
    });

    // Close Modal Function
    const closeModal = () => {
        modal.classList.remove('active');
        setTimeout(() => {
            modal.style.display = 'none';
            // Reset form and status on close
            form.reset();
            statusText.innerText = '';
            statusText.className = 'form-status';
        }, 300); // Matches CSS transition duration
    };

    closeBtn.addEventListener('click', closeModal);

    // Close on outside click
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // Form Submission
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerText;
        
        // UI Feedback
        submitBtn.innerText = 'Processing...';
        submitBtn.disabled = true;
        statusText.innerText = 'Connecting to LogicFlow systems...';
        statusText.className = 'form-status';

        // Gather Data
        const formData = {
            name: document.getElementById('name').value,
            businessType: document.getElementById('businessType').value,
            whatsapp: document.getElementById('whatsapp').value,
            automationNeeds: document.getElementById('automationNeeds').value,
            timestamp: new Date().toISOString(),
            source: 'Website Lead'
        };

        try {
            // ---> REPLACE THIS WITH YOUR ACTUAL N8N WEBHOOK URL <---
            // Example: 'https://n8n.yourdomain.com/webhook/logicflow-lead'
            const webhookUrl = 'YOUR_N8N_WEBHOOK_URL_HERE';
            
            // Simulation logic if webhook is not set
            if (webhookUrl === 'YOUR_N8N_WEBHOOK_URL_HERE' || webhookUrl.trim() === '') {
                console.log('--- LOGICFLOW LEAD INTERCEPTED ---');
                console.log('Data intended for n8n:', JSON.stringify(formData, null, 2));
                
                // Simulate network request delay
                await new Promise(resolve => setTimeout(resolve, 1500));
                
                statusText.innerText = 'Success! Simulation Mode Active (Set n8n URL in script.js)';
                statusText.className = 'form-status status-success';
                
                setTimeout(closeModal, 3000);
            } else {
                // Actual Webhook Call
                const response = await fetch(webhookUrl, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(formData) // Sends raw JSON payload to n8n
                });

                if (response.ok) {
                    statusText.innerText = 'Audit request sent successfully! We will contact you on WhatsApp.';
                    statusText.className = 'form-status status-success';
                    setTimeout(closeModal, 3000);
                } else {
                    throw new Error(`Server responded with ${response.status}`);
                }
            }
        } catch (error) {
            console.error('Error submitting form to n8n:', error);
            statusText.innerText = 'Connection error. Please try again or contact us directly.';
            statusText.className = 'form-status status-error';
        } finally {
            // Restore button state
            submitBtn.innerText = originalText;
            submitBtn.disabled = false;
        }
    });
});
