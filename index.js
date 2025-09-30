


document.addEventListener('DOMContentLoaded', function() {
  
  
  // Real-time Form Validation
  const form = document.getElementById('contactForm');
  if (form) {
    const nameInput = document.getElementById('nameInput');
    const emailInput = document.getElementById('emailInput');
    const messageInput = document.getElementById('messageInput');
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');

    function validateName() {
      if (nameInput.value.trim().length < 2) {
        nameInput.classList.add('is-invalid');
        nameError.style.display = 'block';
        return false;
      } else {
        nameInput.classList.remove('is-invalid');
        nameError.style.display = 'none';
        return true;
      }
    }
    function validateEmail() {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!re.test(emailInput.value.trim())) {
        emailInput.classList.add('is-invalid');
        emailError.style.display = 'block';
        return false;
      } else {
        emailInput.classList.remove('is-invalid');
        emailError.style.display = 'none';
        return true;
      }
    }
    function validateMessage() {
      if (messageInput.value.trim().length < 5) {
        messageInput.classList.add('is-invalid');
        messageError.style.display = 'block';
        return false;
      } else {
        messageInput.classList.remove('is-invalid');
        messageError.style.display = 'none';
        return true;
      }
    }
  console.log("Message input value:", messageInput.value);
  
    nameInput.addEventListener('input', validateName);
    emailInput.addEventListener('input', validateEmail);
    messageInput.addEventListener('input', validateMessage);

    form.addEventListener('submit', function(e) {
      let valid = true;
      if (!validateName()) valid = false;
      if (!validateEmail()) valid = false;
      if (!validateMessage()) valid = false;
      if (!valid) {
        e.preventDefault();
      }
    });
  }
    
    
  const scrollBtn = document.getElementById('scrollToTopBtn');
  window.addEventListener('scroll', function() {
    if (window.scrollY > 300) {
      scrollBtn.style.display = 'block';
    } else {
      scrollBtn.style.display = 'none';
    }
  });
  scrollBtn.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
//   console.log("Scroll button initialized");
  
  // creating lightbox elements
  const lightbox = document.createElement('div');
  lightbox.id = 'lightbox';
  lightbox.style.display = 'none';
  lightbox.style.position = 'fixed';
  lightbox.style.top = 0;
  lightbox.style.left = 0;
  lightbox.style.width = '100vw';
  lightbox.style.height = '100vh';
  lightbox.style.background = 'rgba(0,0,0,0.8)';
  lightbox.style.justifyContent = 'center';
  lightbox.style.alignItems = 'center';
  lightbox.style.zIndex = 1000;
  lightbox.style.cursor = 'pointer';

  const img = document.createElement('img');
  img.style.maxWidth = '90vw';
  img.style.maxHeight = '90vh';
  img.style.boxShadow = '0 0 20px #fff';  
  lightbox.appendChild(img);
  document.body.appendChild(lightbox);

  // Show lightbox when you click on image
  document.querySelectorAll('img').forEach(image => {
    image.addEventListener('click', function() {
      img.src = this.src;
      lightbox.style.display = 'flex';
    });
  });

  // Hide lightbox when you click on it
  lightbox.addEventListener('click', function() {
    lightbox.style.display = 'none';
    img.src = '';
  });
});

