document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector('form[name="TeamBuilding"]');
    if (!form) return;
    document.querySelector('#submit-team-building').addEventListener('click', function(e){
      e.preventDefault();
      if(form.checkValidity()){
        document.querySelector('#submit-team-building').querySelector('.elementor-button-content-wrapper').innerHTML = '<span class="loader"></span>';
        const formData = new FormData(form);
        formData.append('action', 'submit_teambuilding_lead');
      
        fetch(TriplanBookingData.ajaxUrl, {
          method: 'POST',
          body: formData
        })
        .then(res => res.json())
        .then(res => {
          console.log('Form submitted:', res);
          if (res.success) {
            leadId = res.data.lead_id;
            form.action = '/teambuilding-thank-you/';
            HTMLFormElement.prototype.submit.call(form);
          } else {
            console.error(res.message || 'Erreur de soumission');
          }
        })
        .catch(err => {
          console.error('AJAX error:', err);
        });
        
      }else{
        form.reportValidity();
      }
    });
  });