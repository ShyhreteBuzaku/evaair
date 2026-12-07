(function($) {
    $(document).ready(function() {
		$(".animated").waypoint(function() {			
			for (var i = $(this).length - 1; i >= 0; i--) {
				if ($($(this)[i]['element']).hasClass('a-fi')) {
					$($(this)[i]['element']).addClass('fadeIn');
				} else if ($($(this)[i]['element']).hasClass('a-fid')) {
					$($(this)[i]['element']).addClass('fadeInDown');
				} else if ($($(this)[i]['element']).hasClass('a-fidb')) {
					$($(this)[i]['element']).addClass('fadeInDownBig');
				} else if ($($(this)[i]['element']).hasClass('a-fil')) {
					$($(this)[i]['element']).addClass('fadeInLeft');
				} else if ($($(this)[i]['element']).hasClass('a-filb')) {
					$($(this)[i]['element']).addClass('fadeInLeftBig');
				} else if ($($(this)[i]['element']).hasClass('a-fir')) {
					$($(this)[i]['element']).addClass('fadeInRight');
				} else if ($($(this)[i]['element']).hasClass('a-firb')) {
					$($(this)[i]['element']).addClass('fadeInRightBig');
				} else if ($($(this)[i]['element']).hasClass('a-fiu')) {
					$($(this)[i]['element']).addClass('fadeInUp');
				} else if ($($(this)[i]['element']).hasClass('a-fiub')) {
					$($(this)[i]['element']).addClass('fadeInUpBig');
				}
			};
		}, { offset: '90%'});
    });
})(jQuery);

// function selectionAnimation(a_class) {
// 	switch (a_class) {
// 		case 'a-fi':
// 	    	return 'fadeIn';
// 	    case 'a-fid':
// 	    	return 'fadeInDown';
// 	    case 'a-fidb':
// 	    	return 'fadeInDownBig';
// 	    case 'a-fil':
// 	    	return 'fadeInLeft';
// 	    case 'a-filb':
// 	    	return 'fadeInLeftBig';
// 	    case 'a-fir':
// 	    	return 'fadeInRight';
// 	    case 'a-firb':
// 	    	return 'fadeInRightBig';
// 	    case 'a-fiu':
// 	    	return 'fadeInUp';
// 	    case 'a-fiub':
// 	    	return 'fadeInUpBig';
// 		default:
// 			return 'fadeIn';
// 	}
// }