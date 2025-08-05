// Enhanced CSV parser with proper handling of commas in values
function parseCSV(text) {
  const lines = text.trim().split('\n');
  const headers = lines[0].split(',').map(h => h.trim());
  
  return lines.slice(1).map(line => {
    const values = [];
    let current = '';
    let inQuotes = false;
    
    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      if (char === '"') {
        inQuotes = !inQuotes;
      } else if (char === ',' && !inQuotes) {
        values.push(current.trim());
        current = '';
      } else {
        current += char;
      }
    }
    values.push(current.trim());
    
    return headers.reduce((obj, header, index) => {
      obj[header] = values[index] || '';
      return obj;
    }, {});
  });
}

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
  const navLinks = document.querySelectorAll('.nav-links a');
  
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      
      if (targetSection) {
        targetSection.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
});

// Load Destinations with error handling
function loadDestinations() {
  fetch('../data/destinations.csv')
    .then(res => {
      if (!res.ok) throw new Error('Failed to load destinations');
      return res.text();
    })
    .then(text => {
      const data = parseCSV(text);
      const destList = document.getElementById('dest-list');
      
      if (data.length === 0) {
        destList.innerHTML = '<p style="text-align: center; color: white; grid-column: 1/-1;">No destinations available</p>';
        return;
      }
      
      data.forEach(dest => {
        const card = document.createElement('div');
        card.className = 'dest-card';
        card.innerHTML = `
          <img src="${dest.image_url}" alt="${dest.name}" onerror="this.src='https://via.placeholder.com/300x200?text=Image+Not+Found'">
          <h3>${dest.name}</h3>
          <p>${dest.description}</p>
        `;
        destList.appendChild(card);
      });
    })
    .catch(error => {
      console.error('Error loading destinations:', error);
      const destList = document.getElementById('dest-list');
      destList.innerHTML = '<p style="text-align: center; color: white; grid-column: 1/-1;">Failed to load destinations</p>';
    });
}

// Load Contact Info with error handling
function loadContactInfo() {
  fetch('../data/contact.csv')
    .then(res => {
      if (!res.ok) throw new Error('Failed to load contact info');
      return res.text();
    })
    .then(text => {
      const data = parseCSV(text);
      const contactList = document.getElementById('contact-list');
      
      data.forEach(row => {
        const li = document.createElement('li');
        li.innerHTML = `<strong>${row.field}:</strong> ${row.value}`;
        contactList.appendChild(li);
      });
    })
    .catch(error => {
      console.error('Error loading contact info:', error);
      const contactList = document.getElementById('contact-list');
      contactList.innerHTML = '<li>Contact information not available</li>';
    });
}

// Load User Inputs (Testimonials) with error handling
function loadUserInputs() {
  fetch('../data/user_inputs.csv')
    .then(res => {
      if (!res.ok) throw new Error('Failed to load testimonials');
      return res.text();
    })
    .then(text => {
      const data = parseCSV(text);
      const userList = document.getElementById('user-list');
      
      if (data.length === 0) {
        userList.innerHTML = '<li>No testimonials available</li>';
        return;
      }
      
      data.forEach(row => {
        const li = document.createElement('li');
        li.innerHTML = `<strong>${row.name}:</strong> ${row.message}`;
        userList.appendChild(li);
      });
    })
    .catch(error => {
      console.error('Error loading testimonials:', error);
      const userList = document.getElementById('user-list');
      userList.innerHTML = '<li>Failed to load testimonials</li>';
    });
}

// Handle contact form submission
function handleContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(form);
    const name = formData.get('name') || form.querySelector('input[type="text"]').value;
    const email = formData.get('email') || form.querySelector('input[type="email"]').value;
    const message = formData.get('message') || form.querySelector('textarea').value;
    
    // Here you would typically send the data to a server
    // For now, we'll just show a success message
    alert(`Thank you for your message, ${name}! We'll get back to you at ${email} soon.`);
    form.reset();
  });
}

// Handle testimonial form submission
function handleTestimonialForm() {
  const form = document.getElementById('testimonial-form');
  if (!form) return;
  
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const message = document.getElementById('message').value;
    
    if (!name || !message) {
      alert('Please fill in all fields');
      return;
    }
    
    // Add testimonial to the list immediately (for demo purposes)
    const userList = document.getElementById('user-list');
    const li = document.createElement('li');
    li.innerHTML = `<strong>${name}:</strong> ${message}`;
    userList.appendChild(li);
    
    // Clear the form
    form.reset();
    
    // Show success message
    alert('Thank you for sharing your experience!');
  });
}

// Initialize everything when the page loads
document.addEventListener('DOMContentLoaded', function() {
  loadDestinations();
  loadContactInfo();
  loadUserInputs();
  handleContactForm();
  handleTestimonialForm();
  
  // Add loading states
  const sections = document.querySelectorAll('section');
  sections.forEach(section => {
    const content = section.querySelector('.container') || section;
    if (content.children.length === 0) {
      content.innerHTML = '<p style="text-align: center; color: white;">Loading...</p>';
    }
  });
});

// Add some interactive features
document.addEventListener('DOMContentLoaded', function() {
  // Add hover effects for destination cards
  const cards = document.querySelectorAll('.dest-card');
  cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1)';
    });
  });
  
  // Add scroll-based animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);
  
  // Observe sections for animation
  document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
  });
});