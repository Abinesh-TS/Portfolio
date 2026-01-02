
  AOS.init({ 
    duration: 1000,
    once: true,
    easing: 'ease-out-cubic' });

    
  
    (function () {
      emailjs.init("rZiajONkfaQ4Wr0bY"); // Your Public Key
    })();
  




  /* ===== Typing effect ===== */
  const words = ["Full Stack Developer", "Designer"];
  const typingSpeed = 110, eraseSpeed = 70, holdAfterType = 1300, fadeDuration = 600;
  const typingText = document.getElementById("typing-text");
  let wordIndex = 0, charIndex = 0, isDeleting = false;

  function fadeTyping() {
    const currentWord = words[wordIndex];
    typingText.style.opacity = 1;
    if (!isDeleting && charIndex < currentWord.length) {
      typingText.textContent += currentWord.charAt(charIndex);
      charIndex++;
      setTimeout(fadeTyping, typingSpeed);
    } else if (!isDeleting && charIndex === currentWord.length) {
      setTimeout(() => {
        typingText.style.opacity = 0;
        setTimeout(() => isDeleting = true, fadeDuration);
        setTimeout(fadeTyping, fadeDuration);
      }, holdAfterType);
    } else if (isDeleting && charIndex > 0) {
      typingText.style.opacity = 1;
      typingText.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      setTimeout(fadeTyping, eraseSpeed);
    } else {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      setTimeout(fadeTyping, 500);
    }
  }
  document.addEventListener("DOMContentLoaded", () => setTimeout(fadeTyping, 700));

  /* ===== Animate timeline on scroll ===== */
  const timelineItems = document.querySelectorAll('.timeline-item');
  function animateTimeline() {
    const triggerBottom = window.innerHeight * 0.85;
    timelineItems.forEach(item => {
      const itemTop = item.getBoundingClientRect().top;
      if(itemTop < triggerBottom){ item.classList.add('active'); }
    });
  }
  window.addEventListener('scroll', animateTimeline);
  window.addEventListener('load', animateTimeline);

   AOS.init({
      duration: 1200,
      once: true,
    });

    let index=0;
const slider=document.getElementById("certSlider");
const cards=document.querySelectorAll(".cert-card");
const wrapper=document.getElementById("sliderWrapper");

/* SLIDE */
function moveSlide(step){
  cards[index].classList.remove("active");
  index+=step;
  if(index<0) index=cards.length-1;
  if(index>=cards.length) index=0;
  slider.style.transform=`translateX(-${index*100}%)`;
  cards[index].classList.add("active");
}

/* AUTO SLIDE */
setInterval(()=>moveSlide(1), 4500);

/* MODAL */
function openModal(card){
  document.getElementById("modalImg").src = card.querySelector("img").src;
  new bootstrap.Modal(document.getElementById("certModal")).show();
}

/* SWIPE */
let startX=0,endX=0;
wrapper.addEventListener("touchstart",e=>startX=e.touches[0].clientX);
wrapper.addEventListener("touchmove",e=>endX=e.touches[0].clientX);
wrapper.addEventListener("touchend",()=>{
  if(Math.abs(startX-endX)>60){
    startX>endX?moveSlide(1):moveSlide(-1);
  }
});
  document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
    link.addEventListener('click', () => {
      const nav = document.getElementById('navMenu');
      const bsCollapse = bootstrap.Collapse.getInstance(nav);
      if (bsCollapse) {
        bsCollapse.hide();
      }
    });
  });
   const navbar = document.querySelector('.navbar');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
   function revealOnScroll() {
      const reveals = document.querySelectorAll(".reveal");
      const windowHeight = window.innerHeight;

      reveals.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        const revealPoint = 120;

        if (elementTop < windowHeight - revealPoint) {
          el.classList.add("active");
        }
      });
    }

    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll();


document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault(); // STOP page reload

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    alert("Please fill all fields");
    return;
  }

  const templateParams = {
    name: name,
    email: email,
    message: message,
    time: new Date().toLocaleString()
  };

  emailjs.send("service_qwra31a", "template_ncqsxcg", templateParams)
    .then(() => {
      document.getElementById("contactForm").reset();

      // SHOW SUCCESS MODAL
      const modal = new bootstrap.Modal(
        document.getElementById("successModal")
      );
      modal.show();
    })
    .catch(error => {
      alert("Message failed. Please try again!");
      console.error("EmailJS Error:", error);
    });
});
    
