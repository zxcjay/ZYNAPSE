(function(){
  const form = document.getElementById('contactForm');
  if(!form) {
    console.error('Contact form not found!');
    return;
  }
  
  console.log('Contact form validation script loaded successfully');
  
  const status = document.getElementById('formStatus');
  const modal = document.getElementById('wait-modal');
  const submitBtn = form.querySelector('button[type="submit"]');
  
  if (!submitBtn) {
    console.error('Submit button not found!');
    return;
  }
  
  console.log('Form elements found, attaching submit handler...');
  
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    console.log('Form submit event triggered - default prevented');
    
    // Get form data
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const service = form.service.value;
    const message = form.message.value.trim();

    // Client-side validation
    if(!name || !email || !message){
      status.textContent = 'Please fill out all required fields.';
      status.style.color = '#b91c1c';
      return;
    }
    
    const emailOk = /.+@.+\..+/.test(email);
    if(!emailOk){
      status.textContent = 'Please enter a valid email address.';
      status.style.color = '#b91c1c';
      return;
    }
    
    // Show loading modal
    if (modal) {
      modal.removeAttribute('hidden');
      modal.setAttribute('aria-hidden', 'false');
    }
    
    // Disable submit button
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    status.textContent = '';
    
    try {
      // Send data to PHP backend
      console.log('Sending form data to send-email.php...');
      const response = await fetch('send-email.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: name,
          email: email,
          phone: phone,
          service: service,
          message: message
        })
      });
      
      console.log('Response status:', response.status);
      console.log('Response headers:', response.headers);
      
      const result = await response.json();
      console.log('Response data:', result);
      
      // Hide loading modal
      if (modal) {
        modal.setAttribute('hidden', '');
        modal.setAttribute('aria-hidden', 'true');
      }
      
      if (result.success) {
        // Success - Show animated success message
        const formSection = form.closest('.contact-form-section');
        if (formSection) {
          formSection.innerHTML = `
            <div class="success-message">
              <div class="success-icon">
                <svg viewBox="0 0 52 52">
                  <polyline points="14 27 22 35 38 19"/>
                </svg>
              </div>
              <h3 class="success-title">Message Sent Successfully!</h3>
              <p class="success-text">Thank you for contacting us. We'll get back to you shortly.</p>
            </div>
          `;
          
          // Reset the form after 3 seconds and restore original form
          setTimeout(() => {
            location.reload();
          }, 3000);
        } else {
          status.textContent = result.message;
          status.style.color = '#16a34a';
          form.reset();
        }
      } else {
        // Error from server
        status.textContent = result.message || 'An error occurred. Please try again.';
        status.style.color = '#b91c1c';
      }
      
    } catch (error) {
      // Network or other error
      if (modal) {
        modal.setAttribute('hidden', '');
        modal.setAttribute('aria-hidden', 'true');
      }
      status.textContent = 'Network error. Please check your connection and try again.';
      status.style.color = '#b91c1c';
      console.error('Form submission error:', error);
    } finally {
      // Re-enable submit button
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Message';
    }
  });
})();
