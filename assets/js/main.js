;(function ($) {
  'use strict'

  $(window).on('load', function () {
    // form validation
    $(document).on('submit', '#contact-form', function (e) {
      e.preventDefault()
      var form = $(this)
      var name = $('#name').val()
      var email = $('#email').val()
      var subject = $('#subject').val()
      if (name == '') {
        $('#name').css('border-outline', 'red')
        $('#name').parents('.form-group').find('.error').remove()
        $('#name').after('<span class="error">This field is required</span>')
        $('.error').css('color', 'red')
        return false
      } else {
        $('#name').css('border-outline', 'invert')
        $('#name').parents('.form-group').find('.error').remove()
      }

      if (email == '') {
        $('#e').css('border-outline', 'red')
        $('#email').parents('.form-group').find('.error').remove()
        $('#email').after('<span class="error">This field is required</span>')
        $('.error').css('color', 'red')
        return false
      } else {
        $('#email').css('border-outline', 'invert')
        $('#email').parents('.form-group').find('.error').remove()
      }

      if (subject == '') {
        $('#subject').css('border-outline', 'red')
        $('#subject').parents('.form-group').find('.error').remove()
        $('#subject').after('<span class="error">This field is required</span>')
        $('.error').css('color', 'red')
        return false
      } else {
        $('#subject').css('border-outline', 'invert')
        $('#subject').parents('.form-group').find('.error').remove()
      }

      var url = 'http://localhost/portfolio/form-submit.php'
      var data = form.serialize()
      form.find('#submit').text('Sending...').css('disabled', true)
      $.ajax({
        type: 'POST',
        url: url,
        data: data,
        //dataType: 'json',
        success: function (resp) {
          var response = JSON.parse(resp)
          console.log('response is', response)
          if ((response.status = true)) {
            $('#contact-form')[0].reset()
            form.find('#submit').text('Submit').css('disabled', false)
            $('#contact-form').after(
              '<div class="alert alert-success" role="alert">' +
                response.message +
                '</div>',
            )
            $('.alert-success').fadeOut(10000)
          } else {
            $('#contact-form')[0].reset()
            form.find('#submit').text('Submit').css('disabled', false)
            $('#contact-form').after(
              '<div class="alert alert-danger" role="alert">' +
                response.message +
                '</div>',
            )
            $('.alert-danger').fadeOut(10000)
          }
        },
      })
      return false
    })

    /* 
   MixitUp
   ========================================================================== */
    $('#portfolio').mixItUp()

    /* 
   One Page Navigation & wow js
   ========================================================================== */
    var OnePNav = $('.onepage-nev')
    var top_offset = OnePNav.height() - -0
    OnePNav.onePageNav({
      currentClass: 'active',
      scrollOffset: top_offset,
    })

    /*Page Loader active
    ========================================================*/
    $('#preloader').fadeOut()

    // Sticky Nav
    $(window).on('scroll', function () {
      if ($(window).scrollTop() > 200) {
        $('.scrolling-navbar').addClass('top-nav-collapse')
      } else {
        $('.scrolling-navbar').removeClass('top-nav-collapse')
      }
    })

    /* slicknav mobile menu active  */
    $('.mobile-menu').slicknav({
      prependTo: '.navbar-header',
      parentTag: 'liner',
      allowParentLinks: true,
      duplicate: true,
      label: '',
      closedSymbol: '<i class="icon-arrow-right"></i>',
      openedSymbol: '<i class="icon-arrow-down"></i>',
    })

    /* WOW Scroll Spy
    ========================================================*/
    var wow = new WOW({
      //disabled for mobile
      mobile: false,
    })

    wow.init()

    /* Nivo Lightbox 
    ========================================================*/
    $('.lightbox').nivoLightbox({
      effect: 'fadeScale',
      keyboardNav: true,
    })

    /* Counter
    ========================================================*/
    $('.counterUp').counterUp({
      delay: 10,
      time: 1000,
    })

    /* Back Top Link active
    ========================================================*/
    var offset = 200
    var duration = 500
    $(window).scroll(function () {
      if ($(this).scrollTop() > offset) {
        $('.back-to-top').fadeIn(400)
      } else {
        $('.back-to-top').fadeOut(400)
      }
    })

    $('.back-to-top').on('click', function (event) {
      event.preventDefault()
      $('html, body').animate(
        {
          scrollTop: 0,
        },
        600,
      )
      return false
    })
  })
})(jQuery)
