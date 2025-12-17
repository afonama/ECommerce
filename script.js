// script.js - small interactivity for Lumix
document.addEventListener('DOMContentLoaded', () => {
  // Mobile nav toggle (if any)
  const toggle = document.querySelector('.mobile-toggle');
  const nav = document.querySelector('.nav');
  if(toggle){
    toggle.addEventListener('click', () => {
      nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
      nav.style.flexDirection = 'column';
      nav.style.gap = '8px';
      nav.style.background = 'transparent';
    });
  }

  // Simple add-to-cart for shop pages
  const cartKey = 'lumix_cart';
  function getCart(){ try { return JSON.parse(localStorage.getItem(cartKey)) || []; } catch(e){ return [] } }
  function saveCart(c){ localStorage.setItem(cartKey, JSON.stringify(c)); updateCartBadge(); }

  function updateCartBadge(){
    const badge = document.querySelector('.cart-badge');
    const cart = getCart();
    if(badge){
      badge.textContent = cart.length;
      badge.style.display = cart.length ? 'inline-block' : 'none';
    }
  }

  document.querySelectorAll('.btn.add-cart').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = e.target.closest('.card') || e.target.closest('.small-card');
      const id = card?.dataset?.id || Math.random().toString(36).slice(2,8);
      const name = card.querySelector('.name')?.textContent?.trim() || 'Item';
      const price = parseFloat(card.querySelector('.price')?.dataset?.price || card.querySelector('.price')?.textContent?.replace(/[^\d.]/g,'') || '0') || 0;
      const cart = getCart();
      cart.push({id,name,price,added: Date.now()});
      saveCart(cart);
      btn.textContent = 'Added ✓';
      setTimeout(()=> btn.textContent = 'Add to cart', 1200);
    });
  });

  // Contact form handling
  const contactForm = document.querySelector('#contact-form');
  if(contactForm){
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = contactForm.querySelector('input[name="name"]').value.trim();
      const email = contactForm.querySelector('input[name="email"]').value.trim();
      const feedback = contactForm.querySelector('textarea[name="message"]').value.trim();
      if(!name || !email || !feedback){
        alert('Please complete all fields before submitting.');
        return;
      }
      // Save to localStorage as simple demo storage
      const dbKey = 'lumix_feedback';
      const saved = JSON.parse(localStorage.getItem(dbKey) || '[]');
      saved.push({name,email,feedback,ts: Date.now()});
      localStorage.setItem(dbKey, JSON.stringify(saved));
      // show success
      contactForm.reset();
      const btn = contactForm.querySelector('button[type="submit"]');
      btn.textContent = 'Sent ✓';
      setTimeout(()=> btn.textContent = 'Send Feedback', 1500);
    });
  }

  updateCartBadge();
});
