/* ==========================================================================
   NAVIGATION & MOBILE MENU
   ========================================================================== */
const mobileToggle = document.getElementById('mobile-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const header = document.getElementById('header');

// Toggle Mobile Nav Menu
if (mobileToggle && navMenu) {
  mobileToggle.addEventListener('click', () => {
    const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
    mobileToggle.setAttribute('aria-expanded', !isExpanded);
    mobileToggle.classList.toggle('open');
    navMenu.classList.toggle('open');
  });
}

// Close Menu when clicking a Link
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (navMenu.classList.contains('open')) {
      mobileToggle.setAttribute('aria-expanded', 'false');
      mobileToggle.classList.remove('open');
      navMenu.classList.remove('open');
    }
  });
});

// Change header styling on Scroll
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
  
  // Highlight active section link
  highlightNavSection();
});

function highlightNavSection() {
  let scrollPosition = window.scrollY + 200;
  
  document.querySelectorAll('section').forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');
    
    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

/* ==========================================================================
   INTERACTIVE LINUX TERMINAL WIDGET
   ========================================================================== */
const terminalInput = document.getElementById('terminal-input');
const terminalBody = document.getElementById('terminal-body');
const quickButtons = document.querySelectorAll('.terminal-btn');

// Command definitions and outputs
const commands = {
  help: `
<span class="text-success">Available commands:</span>
  <span class="text-cmd">about</span>       - Brief overview of my background & goals
  <span class="text-cmd">skills</span>      - Technical competency list (Linux, Cloud, Scripting)
  <span class="text-cmd">projects</span>    - Showcase of automation & storage projects
  <span class="text-cmd">experience</span>  - Details of Spiegel Technology internship
  <span class="text-cmd">education</span>   - High school and college qualifications
  <span class="text-cmd">contact</span>     - Email, Mobile, LinkedIn connection channels
  <span class="text-cmd">clear</span>       - Wipe terminal output
  <span class="text-cmd">help</span>        - Display this menu
  `,
  
  about: `
<span class="text-success">Vasudevan T K</span> - Aspiring Linux Administrator & Cloud Engineer.
Based in Madurai, Tamil Nadu.
Specialized in Ubuntu Linux server management and Microsoft Azure computing services.
Focused on building reliable, automated systems and continuous learning.
  `,
  
  skills: `
<span class="text-success"># Technical Skills Inventory</span>
<span class="text-cmd">Linux Admin:</span> Ubuntu, User/Group Management, Chmod Permissions, SSH, SFTP, LVM
<span class="text-cmd">Cloud Infrastructure:</span> Microsoft Azure Virtual Machines, Storage Accounts, VNet, RBAC, Azure Monitor
<span class="text-cmd">Scripting:</span> Bash shell scripting, Automated job scheduling (Cron jobs)
<span class="text-cmd">Networking:</span> IP Configuration, Firewalls (UFW/iptables), Ping, Traceroute diagnostics
<span class="text-cmd">Monitoring:</span> CPU/Memory usage tools (top, htop), Service management (systemctl, Nginx, MySQL)
  `,
  
  projects: `
<span class="text-success"># Featured Projects</span>
1. <span class="text-cmd">Automated Linux User & Group Management (Bash)</span>
   - Automation script to bulk-provision users/groups.
   - Saves time and ensures proper file permissions.
   - Validated with 'id' and 'getent' commands.

2. <span class="text-cmd">Secure File Storage (Azure Blob)</span>
   - Secure repository utilizing Azure Blob storage tiers.
   - Configured secure SAS access tokens and custom RBAC permissions.
   - Integration tested using Azure CLI and PowerShell.
  `,
  
  experience: `
<span class="text-success"># Professional Work History</span>
<span class="text-cmd">Server Admin Intern - Spiegel Technology (Sep 2025 - Oct 2025)</span>
- Deployed a demo web server using an LNMP (Linux, Nginx, MySQL, PHP) stack on Ubuntu.
- Managed user security, secure directory privileges, and SFTP access.
- Resized partitions and mapped virtual drives using Logical Volume Manager (LVM).
  `,
  
  education: `
<span class="text-success"># Education History</span>
- <span class="text-cmd">B.Sc. Computer Science</span> (73.05% GPA)
  Sourashtra College, Madurai | Aug 2022 - Apr 2025
- <span class="text-cmd">HSC Secondary Certificate</span> (71.66% GPA)
  Pasumalai Higher Secondary School, Madurai | Jun 2021 - May 2022
- <span class="text-cmd">Azure Cloud Training</span> (3 Months)
  Comprehensive training covering Azure Virtual Machines, Networking, Storage Account, IAM, and Monitor.
  `,
  
  contact: `
<span class="text-success"># Get in Touch</span>
  - <span class="text-cmd">Email:</span>    <a href="mailto:tkvasudeven@gmail.com" class="text-success">tkvasudeven@gmail.com</a>
  - <span class="text-cmd">Mobile:</span>   <a href="tel:+919500497045" class="text-success">+91 9500497045</a>
  - <span class="text-cmd">LinkedIn:</span> <a href="https://www.linkedin.com/in/vasudevan-t-k-341498348" target="_blank" class="text-success">Vasudevan T K</a>
  - <span class="text-cmd">Location:</span> Madurai, Tamil Nadu, India
  `
};

// Initial welcome output
function appendWelcomeMessage() {
  const outputContainer = document.querySelector('.terminal-output');
  outputContainer.innerHTML = `
    <p class="text-comment"># Welcome to Vasudevan's Interactive Shell (v1.0.0)</p>
    <p class="text-comment"># Type 'help' to see available commands or click the buttons below.</p>
    <p>&nbsp;</p>
  `;
}

// Execute a command in the terminal
function executeCommand(commandText) {
  const trimmedCmd = commandText.trim().toLowerCase();
  const outputContainer = document.querySelector('.terminal-output');
  
  // Create history line
  const cmdLine = document.createElement('div');
  cmdLine.className = 'terminal-output-line';
  cmdLine.innerHTML = `<span class="prompt-user">guest@tkvas</span><span class="prompt-char">:~$</span> <span class="text-light">${commandText}</span>`;
  outputContainer.appendChild(cmdLine);
  
  // Create output
  const resultDiv = document.createElement('div');
  resultDiv.className = 'terminal-result';
  
  if (trimmedCmd === '') {
    // Empty line, do nothing
  } else if (trimmedCmd === 'clear') {
    outputContainer.innerHTML = '';
  } else if (commands.hasOwnProperty(trimmedCmd)) {
    resultDiv.innerHTML = commands[trimmedCmd].trim().replace(/\n/g, '<br>');
    outputContainer.appendChild(resultDiv);
  } else {
    resultDiv.innerHTML = `<span class="text-error">bash: command not found: ${commandText}</span><br>Type <span class="text-cmd">'help'</span> for a list of valid commands.`;
    outputContainer.appendChild(resultDiv);
  }
  
  // Scroll to bottom
  terminalBody.scrollTop = terminalBody.scrollHeight;
}

// Event Listeners for Input
if (terminalInput) {
  terminalInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const command = terminalInput.value;
      executeCommand(command);
      terminalInput.value = '';
    }
  });
  
  // Focus input when clicking anywhere on the terminal body
  terminalBody.addEventListener('click', () => {
    terminalInput.focus();
  });
}

// Event Listeners for Quick Action Buttons
quickButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const cmd = btn.getAttribute('data-cmd');
    executeCommand(cmd);
    if (terminalInput) terminalInput.focus();
  });
});

/* ==========================================================================
   CONTACT FORM VALIDATION & SUBMISSION
   ========================================================================== */
const contactForm = document.getElementById('contact-form');
const formFeedback = document.getElementById('form-feedback');

if (contactForm && formFeedback) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form inputs
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');
    
    // Visual processing state
    const submitBtn = contactForm.querySelector('.btn-submit');
    const originalText = submitBtn.innerText;
    submitBtn.innerText = 'Sending...';
    submitBtn.disabled = true;
    
    // Send data to FormSubmit via AJAX
    fetch("https://formsubmit.co/ajax/tkvasudeven@gmail.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        name: nameInput.value,
        email: emailInput.value,
        _subject: subjectInput.value || "New Portfolio Message!",
        message: messageInput.value
      })
    })
    .then(response => {
      if (response.ok) {
        return response.json();
      } else {
        throw new Error("Network response was not ok.");
      }
    })
    .then(data => {
      formFeedback.className = 'form-feedback success';
      formFeedback.innerHTML = `✓ Thank you, ${nameInput.value}! Your message has been sent successfully to my Gmail.`;
      
      // Reset form
      contactForm.reset();
    })
    .catch(error => {
      console.error("Error submitting form:", error);
      formFeedback.className = 'form-feedback error';
      formFeedback.innerHTML = `✗ Error: Failed to send message. Please try again later.`;
    })
    .finally(() => {
      // Reset submit button state
      submitBtn.innerText = originalText;
      submitBtn.disabled = false;
      
      // Clear message after 5 seconds
      setTimeout(() => {
        formFeedback.innerHTML = '';
      }, 5000);
    });
  });
}

// Run initial configurations
document.addEventListener('DOMContentLoaded', () => {
  appendWelcomeMessage();
});
