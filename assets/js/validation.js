
$(document).ready(function() {
    const $form = $('#contactForm');
    const $btn = $form.find('button');
    const $success = $('.success');

    $form.on('submit', function(e) {
        e.preventDefault();
        let valid = true;

        $('.error').hide();
        $('input, textarea').removeClass('invalid');

        // Validating the Name field
        if ($.trim($('#name').val()) === '') {
            showError('#name', 'Please enter your full name');
            valid = false;
        }

        // Validating the Email field
        const email = $('#email').val().trim();
        if (email === '' || !/^\S+@\S+\.\S+$/.test(email)) {
            showError('#email', 'Please enter a valid email address');
            valid = false;
        }

        // Validating the Subject field
        if ($.trim($('#subject').val()) === '') {
            showError('#subject', 'Please enter a subject');
            valid = false;
        }

        // Validating the Message field
        if ($.trim($('#message').val()) === '') {
            showError('#message', 'Please write your message');
            valid = false;
        }

        if (valid) {
           // If success store the data in local server
        }
    });

    function showError(selector, msg) {
        $(selector).addClass('invalid').next('.error').text(msg).show();
    }

    // Clear error on input
    $('input, textarea').on('input blur', function() {
        if ($(this).val().trim() !== '') {
            $(this).removeClass('invalid');
            $(this).next('.error').hide();
        }
    });
});