// Minimal JS and jQuery functionality

$(function(){
  // Mobile nav toggle
  $('.menu-toggle').on('click', function(){
    $('.main-nav').slideToggle(200);
  });

  // Smooth scrolling for anchor links (intra-page)
  $('a[href^="#"]').on('click', function(e){
    var target = $(this.getAttribute('href'));
    if(target.length){
      e.preventDefault();
      $('html, body').animate({ scrollTop: target.offset().top - 20 }, 500);
    }
  });

  // Highlight active nav link based on current file
  var path = window.location.pathname.split('/').pop();
  if(!path) path = 'index.html';
  $('.main-nav .nav-link').removeClass('active');
  $('.main-nav .nav-link').each(function(){
    var href = $(this).attr('href');
    if(href === path) $(this).addClass('active');
  });

  // Simple contact form validation and mock submit
  $('#contactForm').on('submit', function(e){
    e.preventDefault();
    var name = $('#name').val().trim();
    var email = $('#email').val().trim();
    var subject = $('#subject').val().trim();
    var message = $('#message').val().trim();
    var $status = $('#formMessage');

    function isEmail(val){
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
    }

    if(!name){ $status.text('Please enter your name.'); $('#name').focus(); return; }
    if(!email || !isEmail(email)){ $status.text('Please enter a valid email address.'); $('#email').focus(); return; }
    if(!subject){ $status.text('Please enter a subject.'); $('#subject').focus(); return; }
    if(!message || message.length < 10){ $status.text('Message must be at least 10 characters.'); $('#message').focus(); return; }

    // Mock successful submission (in real hosting you'd POST to a server or use a service)
    $status.text('Sending message...');
    setTimeout(function(){
      $status.text('Thank you! Your message has been submitted.');
      $('#contactForm')[0].reset();
    }, 900);
  });

  // Small hover animation for cards
  $('.card, .job, .basic-card').hover(
    function(){ $(this).css('transform','translateY(-6px)'); },
    function(){ $(this).css('transform','translateY(0)'); }
  );

});
