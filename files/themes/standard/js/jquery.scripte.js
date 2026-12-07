function fixedNav() {
	$(window).scroll(function() {
	var breite = $(window).width();
  	if(breite >= 1024)
	{
	var hoehe = $('#header').height();
	var pos = 0;		
    if($(this).scrollTop() > pos)
    {
      $('#header').addClass('fixed');
	}
    else
    {
      $('#header').removeClass('fixed');
    }
	}
	else
	{
      $('#header').removeClass('fixed');
	}
	});
}
	
jQuery(function($){

if (navigator.appName == 'Microsoft Internet Explorer' ||  !!(navigator.userAgent.match(/Trident/) || navigator.userAgent.match(/rv:11/)) || (typeof $.browser !== "undefined" && $.browser.msie == 1))
{
}
else
{
  	fixedNav();
	$(window).resize(fixedNav);
}
});

jQuery(function($){
    var offset = 220;
    var duration = 1000;
     $(window).scroll(function() {
        if ($(this).scrollTop() > offset) {
            $('.back-to-top').fadeIn(duration);
        } else {
            $('.back-to-top').fadeOut(duration);
        }
    });
    $('.back-to-top').click(function(event) {
        event.preventDefault();
        $('html, body').animate({scrollTop: 0}, duration);
        return false;
    })
});


/* jQuery(function($){
    $('.btn a[href^="#"],.startseite .mod_navigation_standard a[href^="#"]').click(function(event) {
        event.preventDefault();
        var href=$(this).attr('href');
		var abstand = 50;
		var fixedHeight = $('#header').height() + abstand;
		console.log(fixedHeight);
	$('html, body').animate({scrollTop:$(href).offset().top - fixedHeight},1000);
        return false;
    })
}); */

jQuery(function($){
	$("body .mod_article.js-article").each(function(index) {
	var dataIndex = index;
	$(this).attr("data-index", dataIndex);           
	});
});

jQuery(function($){
	var url = location.href;
	var file = url.substr(url.lastIndexOf('/')+1);
	//console.log(file);
	var file2 = $("[file^='#']");
	if(file!="index.html" && file!="" && file!=file2)
	{
	}
	else
	{
	$('.mod_navigation_standard li.first a').addClass('active');
	$('.mod_navigation_mobile li.first a').addClass('active');
$(window).scroll(function() {
		$('.js-article').each(function() {
		var navHeight = 220;
	    var scrollPos = $(window).scrollTop();
		currentOffset = $(this).offset().top - navHeight;
		//console.log(navHeight);
			if ( scrollPos >= currentOffset ) {
				currentIndex = $(this).attr('data-index');
				$('.mod_navigation_standard a').removeClass('active');
				$('.mod_navigation_standard a').eq(currentIndex).addClass('active');
				$('#mod_navigation_mobile a').removeClass('active');
				$('#mod_navigation_mobile a').eq(currentIndex).addClass('active');
			}
		});
	})
}
});

jQuery(function($){
	userAgent = window.navigator.userAgent.toLowerCase();
    ios = /iphone|ipod|ipad/.test(userAgent);
	if(ios)
	{
	$(".prx-container").addClass("prx-container-ipad");
	}
	if(window.navigator.userAgent.indexOf("Safari") != -1)
	{
	$(".prx-container").addClass("prx-container-ipad");
	}
	if(window.navigator.userAgent.indexOf("Chrome") != -1)
	{
	$(".prx-container").removeClass("prx-container-ipad");
	}
});

var isMobile = {
    Android: function() {
        return navigator.userAgent.match(/Android/i);
    },
    BlackBerry: function() {
        return navigator.userAgent.match(/BlackBerry/i);
    },
    iOS: function() {
        return navigator.userAgent.match(/iPhone|iPad|iPod/i);
    },
    Opera: function() {
        return navigator.userAgent.match(/Opera Mini/i);
    },
    Windows: function() {
        return navigator.userAgent.match(/IEMobile/i);
    },
    any: function() {
        return (isMobile.Android() || isMobile.BlackBerry() || isMobile.iOS() || isMobile.Opera() || isMobile.Windows());
    }
};
