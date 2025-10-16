$(document).ready(function(){
  // set year
  $('#year').text(new Date().getFullYear());

  // AOS
  AOS.init({ duration:700, once:true });

  // Hero carousel
  $('.hero-carousel').owlCarousel({
    items:1,
    loop:true,
    nav:true,
    dots:true,
    autoplay:true,
    autoplayTimeout:6000,
    navText:['<i class="fa fa-chevron-left"></i>','<i class="fa fa-chevron-right"></i>'],
    animateOut: 'fadeOut'
  });

  // product carousel (if needed)
  if($('.product-carousel').length){
    $('.product-carousel').owlCarousel({
      loop:true,margin:20,nav:true,dots:false,autoplay:true,autoplayTimeout:5000,
      responsive:{0:{items:1},576:{items:2},992:{items:4}}
    });
  }

  // dropdown hover for desktop
  function toggleDropdown(e){
    const _d = $(e.target).closest('.dropdown');
    if(!_d.length) return;
    const _m = $('.dropdown-menu', _d);
    setTimeout(function(){
      const shouldOpen = e.type !== 'click' && $(window).width() > 991;
      _d.toggleClass('show', shouldOpen);
      _m.toggleClass('show', shouldOpen);
    }, e.type === 'mouseleave' ? 50 : 0);
  }
  $('body').on('mouseenter mouseleave','.navbar .dropdown', toggleDropdown);

  // simple cart badge demo
  var cart = 0;
  $(document).on('click', '.btn-green, .product-actions .btn', function(e){
    cart++; $('.cart-badge').text(cart);
  });

  // filter buttons UI (front-end only)
  $('.filters .btn').on('click', function(){
    $('.filters .btn').removeClass('active');
    $(this).addClass('active');
    // here you could filter #productGrid items by category using data attributes
  });
});



    document.addEventListener("DOMContentLoaded", () => {
  // Search Overlay
  const searchIcon = document.getElementById("searchIcon");
  const searchOverlay = document.getElementById("searchOverlay");
  const closeSearch = document.querySelector(".close-btn");

  searchIcon.addEventListener("click", (e) => {
    e.preventDefault();
    searchOverlay.classList.add("active");
  });

  closeSearch.addEventListener("click", () => {
    searchOverlay.classList.remove("active");
  });

  // Close search when clicking outside input
  searchOverlay.addEventListener("click", (e) => {
    if (e.target === searchOverlay) searchOverlay.classList.remove("active");
  });

  // Cart Panel
  const cartIcon = document.getElementById("cartIcon");
  const cartPanel = document.getElementById("cartPanel");
  const closeCart = document.getElementById("closeCart");

  cartIcon.addEventListener("click", (e) => {
    e.preventDefault();
    cartPanel.classList.add("active");
  });

  closeCart.addEventListener("click", () => {
    cartPanel.classList.remove("active");
  });

  // Close cart when clicking outside it
  document.addEventListener("click", (e) => {
    if (!cartPanel.contains(e.target) && !cartIcon.contains(e.target)) {
      cartPanel.classList.remove("active");
    }
  });
});



  const scrollContainer = document.getElementById('productScroll');
  const nextBtn = document.getElementById('nextBtn');
  const prevBtn = document.getElementById('prevBtn');

  const scrollAmount = 300; // how far to scroll per click

  nextBtn.addEventListener('click', () => {
    scrollContainer.scrollBy({
      left: scrollAmount,
      behavior: 'smooth'
    });
  });

  prevBtn.addEventListener('click', () => {
    scrollContainer.scrollBy({
      left: -scrollAmount,
      behavior: 'smooth'
    });
  });


  // Make dropdowns open on click for nested submenus
document.addEventListener("DOMContentLoaded", function () {
  var dropdownSubmenus = document.querySelectorAll('.dropdown-submenu > a');

  dropdownSubmenus.forEach(function (submenuLink) {
    submenuLink.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();

      // Close other open submenus
      var parentMenu = submenuLink.closest('.dropdown-menu');
      var openSubmenus = parentMenu.querySelectorAll('.dropdown-submenu.show');
      openSubmenus.forEach(function (openItem) {
        if (openItem !== submenuLink.parentElement) {
          openItem.classList.remove('show');
        }
      });

      // Toggle this submenu
      submenuLink.parentElement.classList.toggle('show');
    });
  });

  // Close submenu when parent dropdown closes
  var dropdowns = document.querySelectorAll('.dropdown');
  dropdowns.forEach(function (dd) {
    dd.addEventListener('hidden.bs.dropdown', function () {
      var submenus = dd.querySelectorAll('.dropdown-submenu.show');
      submenus.forEach(function (submenu) {
        submenu.classList.remove('show');
      });
    });
  });
});


  