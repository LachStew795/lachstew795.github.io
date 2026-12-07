/*
	Name: Lachlan Stewart
	University: Southern Illinois University Carbondale
	Date Developed: November 5, 2026
	Date Tested: December 6, 2026
*/
/* Initialize the course-required jQuery SlickNav mobile menu. Keep the ordinary navigation visible if a CDN is unavailable. */
(function ($) {
	'use strict';
	if (!$ || !$.fn || !$.fn.slicknav) return;
	$(function () {
		$('#menu').slicknav({ label: 'Menu', prependTo: '#mobile-navigation', closeOnClick: true });
		document.documentElement.classList.add('has-slicknav');
	});
})(window.jQuery);
