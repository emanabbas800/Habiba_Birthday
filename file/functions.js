

// variables
var $win = $(window);
var clientWidth = $win.width();
var clientHeight = $win.height();

// ✅ Safe resize fix – works on mobile & desktop
$(window).resize(function () {
  var newWidth = $win.width();
  var newHeight = $win.height();

  // Only when size changes significantly
  if (Math.abs(newWidth - clientWidth) > 50 || Math.abs(newHeight - clientHeight) > 50) {
    clientWidth = newWidth;
    clientHeight = newHeight;

    // 🩵 Redraw and re-initialize animation safely
    if (typeof runAsync === "function") {
      try {
        $("#canvas").attr("width", newWidth);
        $("#canvas").attr("height", newHeight);

        // Re-start the whole animation
        runAsync().start();
      } catch (e) {
        console.log("Resize restart error:", e);
      }
    }
  }
});

(function($) {
	$.fn.typewriter = function() {
		this.each(function() {
			var $ele = $(this), str = $ele.html(), progress = 0;
			$ele.html('');
			var timer = setInterval(function() {
				var current = str.substr(progress, 1);
				if (current == '<') {
					progress = str.indexOf('>', progress) + 1;
				} else {
					progress++;
				}
				$ele.html(str.substring(0, progress) + (progress & 1 ? '_' : ''));
				if (progress >= str.length) {
					clearInterval(timer);
				}
			}, 75);
		});
		return this;
	};
})(jQuery);

function timeElapse(date){
	var current = Date();
	var seconds = (Date.parse(current) - Date.parse(date)) / 1000;
	var days = Math.floor(seconds / (3600 * 24));
	seconds = seconds % (3600 * 24);
	var hours = Math.floor(seconds / 3600);
	if (hours < 10) {
		hours = "0" + hours;
	}
	seconds = seconds % 3600;
	var minutes = Math.floor(seconds / 60);
	if (minutes < 10) {
		minutes = "0" + minutes;
	}
	seconds = seconds % 60;
	if (seconds < 10) {
		seconds = "0" + seconds;
	}
	var result = "Days <span class=\"digit\">" + days + "</span> Hours <span class=\"digit\">" + hours + "</span> Minutes <span class=\"digit\">" + minutes; 
	$("#clock").html(result);

	var text = "THE WORLD JUST GOT LUCKIER SINCE ";
	$("#message-box").html(text);

}


