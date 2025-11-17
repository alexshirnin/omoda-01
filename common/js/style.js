$(document).ready(function () {
    if($('body').hasClass('item')){
        anchorsClick();
    } else {
        agreementCheck();
        menuTop();
        anchorsClick();
        menuHeight();
        modelSlider();
        characteristicSlider();
        equipmentSlider();
        autoModalTitle();
        sliderTop();
    }

    $('#wrapMap').length ? mapHolder() : false;

    $("#phoneMask").inputmask({'mask': '+7 (___) ___-__-__'});


    $(window).on('resize', function(){
        menuHeight();
        characteristicSlider();
        equipmentSlider();
    }).trigger('resize');

})// ready

$(window).on('load', function(){
    if($(window).width() > 1366) {
        if ($(window).scrollTop() >= 200) {
            $('.menu-top').addClass('menu-shrink');
        } else {
            $('.menu-top').removeClass('menu-shrink');
        }
    }

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // console.log(entry.target.dataset.src)
                    // .classList.add('article')
                entry.target.src = entry.target.dataset.src
                observer.unobserve(entry.target)
            }
        })
    }, { threshold: 0.5 })
    document.querySelectorAll('img[data-src]').forEach(img => observer.observe(img));

    $('.section-top--about').addClass('active')
}).trigger('load');

function menuTop(){
    let menu = $('.menu-top--nav');
    let menuLink = $('.menu-top--nav-link');
    let menuBtn = $('.js-mob-btn');
    let btnOpen = $('.js-mob-btn .menu-open');
    let btnClose = $('.js-mob-btn .menu-close');
    btnOpen.addClass('active');

    function menuShow(){
        btnOpen.removeClass('active');
        menu.addClass('active');
        btnClose.addClass('active');
        $('body').addClass('menu-show');
    }
    function menuHide(){
        btnOpen.addClass('active');
        menu.removeClass('active');
        btnClose.removeClass('active');
        $('body').removeClass('menu-show');
    }

    menuBtn.click(function (){
        if(btnOpen.hasClass('active')){
            menuShow();
        } else {
            menuHide();
        }
    });

    menuLink.click(function (){
        menuHide();
    });

    $(document).mouseup( function(e){
        var div = $( ".menu-top--nav-overlay" );
        if ( div.is(e.target) && div.has(e.target).length === 0 ) {
            menuHide();
        }
    });
}
function menuHeight(){
    if($(window).width() > 1366) {
        $(window).scroll(function () {
            if ($(window).scrollTop() >= 200) {
                $('.menu-top').addClass('menu-shrink');
            } else {
                $('.menu-top').removeClass('menu-shrink');
            }
        });
    }
}
function mapHolder() {
// создаём элемент <div>, который будем перемещать вместе с указателем мыши пользователя
    var mapTitle = document.createElement('div');
    mapTitle.className = 'mapTitle';
// вписываем нужный нам текст внутрь элемента
    mapTitle.textContent = 'Для активации карты нажмите по ней';
// добавляем элемент с подсказкой последним элементов внутрь нашего <div> с id wrapMap
    wrapMap.appendChild(mapTitle);
// по клику на карту
    wrapMap.onclick = function () {
        // убираем атрибут "style", в котором прописано свойство "pointer-events"
        this.children[0].removeAttribute('style');
        // удаляем элемент с интерактивной подсказкой
        mapTitle.parentElement.removeChild(mapTitle);
    }
// по движению мыши в области карты
    wrapMap.onmousemove = function (event) {
        // показываем подсказку
        mapTitle.style.display = 'block';
        // двигаем подсказку по области карты вместе с мышкой пользователя
        if (event.offsetY > 10) mapTitle.style.top = event.offsetY + 20 + 'px';
        if (event.offsetX > 10) mapTitle.style.left = event.offsetX + 20 + 'px';
    }
// при уходе указателя мыши с области карты
    wrapMap.onmouseleave = function () {
        // прячем подсказку
        mapTitle.style.display = 'none';
    }
}
function agreementCheck() {
    const $agreement = $('.js-agreement');
    const $sendButton = $('.js-btn-submit button[type="submit"]');
    const $buttonMask = $('.modal-form .js-btn-submit');
    $sendButton.attr('disabled', true);
    $buttonMask.addClass('js-disabled');

    $agreement.click(function () {
        $agreement.removeClass('trembling');
        const $checkbox = $(this).find('input');
        if ($checkbox.is(':checked')) {
            $sendButton.attr('disabled', false);
            $buttonMask.removeClass('js-disabled');
        } else {
            $sendButton.attr('disabled', true);
            $buttonMask.addClass('js-disabled');
        }
    });

    $buttonMask.click(function () {
        if ($buttonMask.hasClass('js-disabled')) {
            $agreement.removeClass('trembling');
            setTimeout(function () {
                $agreement.addClass('trembling');
            }, 100);
        }
    });
}
function anchorsClick() {
    $('.menu-top--nav-link[href^="#"]').on("click", function (event) {
        event.preventDefault();
        let winW = $(window).width();
        let menu = $('.menu-top').height();
        let id  = $(this).attr('href');
        if (winW < 768){
            if (location.pathname.replace(/^\//, '') === this.pathname.replace(/^\//, '') && location.hostname === this.hostname) {
                let target = $(this.hash);
                target = target.length ? target : $('[name=' + this.hash.slice(1) + ']');
                if (target.length) {
                    if(id === '#anchor04'){
                        $('html,body').animate({scrollTop: target.offset().top - menu + 300}, 500);
                        return false;
                    }
                    else if(id === '#anchor05'){
                        $('html,body').animate({scrollTop: target.offset().top - menu + 230}, 500);
                        return false;
                    } else {
                        $('html,body').animate({scrollTop: target.offset().top - menu}, 500);
                        return false;
                    }
                }
            }
        }
    });
}
function modelSlider(){
    $('.models-slider--image').each(function (i){
        let modelColor = $(this).attr('data-color');
        $('.js-models-dots').append('<div class="models-slider--dot"><span class="models-slider--dot-bg" data-color="'+modelColor+'"></span></div>');
    });
    //выставляем дефолтные значения для кнопок и лого
    $('.js-models-logo').attr('data-color','black');
    $('.models-slider--dot').first().addClass('active');

    $('.models-slider--dot').click(function (){
        let dotColor = $(this).find('.models-slider--dot-bg').attr('data-color');
        $('.models-slider--dot').removeClass('active');
        $('.models-slider--image').removeClass('active');
        $(this).addClass('active');
        $('.models-slider--image[data-color='+dotColor+']').addClass('active')
        $('.js-models-logo').attr('data-color',dotColor)
    })
}
function characteristicSlider(){
    if($(window).width() > 1199) {
        $('.characteristic-slider').trigger('destroy.owl.carousel');
    }
    else {
        $('.characteristic-slider').owlCarousel({
            loop: false,
            margin: 0,
            stagePadding: 50,
            nav: false,
            dots: false,
            autoplay:false,
            responsive:{
                0:{
                    items: 2,
                },
                576:{
                    items: 3,
                },
                991:{
                    items: 4,
                }
            }
        });
    }
}
function equipmentSlider(){
    if($(window).width() > 1699) {
        $('.equipment-slider').trigger('destroy.owl.carousel');
    }
    else {
        $('.equipment-slider').owlCarousel({
            loop: false,
            margin: 0,
            stagePadding: 50,
            nav: true,
            dots: false,
            autoplay:false,
            responsive:{
                0:{
                    nav: false,
                    items: 1,
                },
                768:{
                    nav: false,
                    items: 2,
                },
                991:{
                    items: 3,
                },
                1399:{
                    items: 4,
                }
            },
            navText: [
                '<svg width="23" height="40" viewBox="0 0 23 40" fill="none" xmlns="http://www.w3.org/2000/svg">\n' +
                '<path d="M0 19.9954C0.04959 19.9421 0.0797385 19.9072 0.112141 19.8746C6.48418 13.4625 12.8571 7.05132 19.2268 0.636985C19.5751 0.286272 19.9684 0.0543531 20.466 0.00757239C21.4063 -0.0808856 22.278 0.622809 22.3967 1.56608C22.475 2.18897 22.2764 2.70497 21.8396 3.14386C19.5438 5.45142 17.2503 7.76097 14.9559 10.07C11.708 13.3378 8.46074 16.6056 5.21343 19.8735C5.18103 19.9061 5.15032 19.941 5.11341 19.9807C5.15286 20.0226 5.18695 20.0606 5.22245 20.0966C10.7743 25.6834 16.3261 31.2698 21.8782 36.8566C22.4533 37.4352 22.604 38.1256 22.3068 38.8236C21.9997 39.5449 21.2775 40.0246 20.5196 39.9991C20.0541 39.9835 19.674 39.77 19.3514 39.4457C18.0158 38.1035 16.6817 36.7596 15.3467 35.4166C10.2758 30.3132 5.20442 25.2104 0.13271 20.108C0.0935448 20.0685 0.0478995 20.0357 0 19.9954Z" fill="#fff"/>\n' +
                '</svg>\n',
                '<svg width="23" height="40" viewBox="0 0 23 40" fill="none" xmlns="http://www.w3.org/2000/svg">\n' +
                '<path d="M22.4556 20.0047C22.406 20.058 22.3758 20.0929 22.3434 20.1255C15.9714 26.5376 9.5985 32.9488 3.22872 39.3631C2.88046 39.7139 2.48712 39.9458 1.98953 39.9926C1.04929 40.081 0.177523 39.3773 0.0589014 38.434C-0.0194283 37.8112 0.179214 37.2951 0.615945 36.8563C2.91174 34.5487 5.20528 32.2392 7.49966 29.9302C10.7475 26.6623 13.9948 23.3945 17.2421 20.1266C17.2745 20.094 17.3052 20.0592 17.3422 20.0195C17.3027 19.9775 17.2686 19.9395 17.2331 19.9035C11.6813 14.3168 6.12946 8.73031 0.577345 3.14356C0.00226987 2.5649 -0.148473 1.87453 0.148785 1.1765C0.455906 0.455231 1.17806 -0.0244861 1.936 0.00103075C2.40147 0.0166244 2.78157 0.230115 3.10418 0.554461C4.43973 1.89664 5.77387 3.24052 7.10886 4.58355C12.1797 9.6869 17.2511 14.7897 22.3229 19.8922C22.362 19.9316 22.4077 19.9645 22.4556 20.0047Z" fill="#fff"/>\n' +
                '</svg>\n'
            ],
        });
    }
}
function autoModalTitle(){
    $('.page-btn').not('[type="submit"]').click(function (){
        let modalTitle = $(this).text();
        $('#feedbackModal .modal-title').html('').append(modalTitle)
    });
}

// slider-top

function sliderTop() {
    $(".top-slider").owlCarousel({
        loop: false,
        rewind: true,
        margin: 0,
        items: 1,
        autoplay: true,
        autoplayTimeout: 5000,
        smartSpeed: 700,
        autoHeight:true,
        // mouseDrag: false,
        // touchDrag: false,
    });
}

$(document).ready(function () {
    const cooks = $('body').find('#messages_cookies');

    $('body').append(cooks);
    $('body main #messages_cookies').remove();
})

