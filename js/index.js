$(function () {
    $(window).scroll(function () {
        if ($(window).scrollTop() >= 100) {
            $('.arrowtop').fadeIn()
        } else {
            $('.arrowtop').fadeOut()
        }
    })

    $('.arrowtop').click(function (e) {
        e.preventDefault()
        $('html,body').animate({
            scrollTop: 0
        }, 700)
    })
})