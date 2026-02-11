window.onload = init;

function init() {

    var xhr = new XMLHttpRequest();
    var streamJson = '../sc/streamcontrol.json';
    var scObj;
    var startup = true;
    var animated = false;
    var cBust = 0;
    var p1Wrap = $('#p1Wrapper'); //variables to shortcut copypasting text resize functions
	var p2Wrap = $('#p2Wrapper');
	var rdResize = $('#roundWrapper');

    xhr.overrideMimeType('application/json');

    function pollJSON(){
        xhr.open('GET', streamJson+'?v='+cBust, true);
        xhr.send();
        cBust++;
    }

    pollJSON();
    setInterval(function(){pollJSON();}, 500);

    xhr.onreadystatechange = parseJSON;

    function parseJSON(){
        if(xhr.readyState === 4){
            scObj = JSON.parse(xhr.responseText);
            if(animated == true){
                scoreboard();
            }
        }
        
    }

    function scoreboard(){
        

        if(startup == true){
            
           
            //$('#namesAndScoresBG').attr('src', '../webm/scoreboardAnim_1.webm');
            //$('#roundCountBG').attr('src', '../webm/roundAnim.webm');

            //document.getElementById('namesAndScoresBG').play();
            //document.getElementById('roundCountBG').play();

            getData();
            setTimeout(logoLoop, logoTime);
            startup = false; // we did startup
            animated = true; // we animated the scoreboard
        }
        else{
            getData();
        }
    }

    setTimeout(scoreboard, 300);

    function getData(){
        var p1Name = scObj['p1Name'];
        var p1Team = scObj['p1Team'];
        var p1Pronouns = scObj['p1Pronouns'];
        var p1Score = scObj['p1Score'];
        var p2Name = scObj['p2Name'];
        var p2Team = scObj['p2Team'];
        var p2Pronouns = scObj['p2Pronouns'];
        var p2Score = scObj['p2Score'];
        var round = scObj['round'];

        if(startup == true){
            TweenMax.set('#p1Wrapper', {css: {x: '+30px', opacity: 0}});
            TweenMax.set('#p2Wrapper', {css: {x: '-30px', opacity: 0}});
            TweenMax.set('#roundWrapper', {css: {opacity: 0}});
            TweenMax.set('#p1Score', {css: {opacity: 0}});
            TweenMax.set('#p2Score', {css: {opacity: 0}});
            TweenMax.set('#p1Pronouns', {css: {opacity: 0}});
            TweenMax.set('#p2Pronouns', {css: {opacity: 0}});

            $('#p1Name').html(p1Name);
            $('#p1Team').html(p1Team);
            $('#p1Pronouns').html(p1Pronouns);
            $('#p1Score').html(p1Score);
            $('#p2Name').html(p2Name);
            $('#p2Team').html(p2Team);
            $('#p2Pronouns').html(p2Pronouns);
            $('#p2Score').html(p2Score);
            $('#round').html(round);

            p1Wrap.each(function(i, p1Wrap){ //function to resize font if text string is too long and causes div to overflow its width/height boundaries
				while(p1Wrap.scrollWidth > p1Wrap.offsetWidth || p1Wrap.scrollHeight > p1Wrap.offsetHeight){
					var newFontSize = (parseFloat($(p1Wrap).css('font-size').slice(0,-2)) * .95) + 'px';
					$(p1Wrap).css('font-size', newFontSize);
				}
			});
			
			p2Wrap.each(function(i, p2Wrap){
				while(p2Wrap.scrollWidth > p2Wrap.offsetWidth || p2Wrap.scrollHeight > p2Wrap.offsetHeight){
					var newFontSize = (parseFloat($(p2Wrap).css('font-size').slice(0,-2)) * .95) + 'px';
					$(p2Wrap).css('font-size', newFontSize);
				}
			});
			
			rdResize.each(function(i, rdResize){
				while(rdResize.scrollWidth > rdResize.offsetWidth || rdResize.scrollHeight > rdResize.offsetHeight){
					var newFontSize = (parseFloat($(rdResize).css('font-size').slice(0,-2)) * .95) + 'px';
					$(rdResize).css('font-size', newFontSize);
				}
			});

            TweenMax.to('#p1Wrapper', .3, {css: {x: '+0px', opacity: 1}, ease:Quad.easeOut,delay:.5});
            TweenMax.to('#p2Wrapper', .3, {css: {x: '+0px', opacity: 1}, ease:Quad.easeOut,delay:.5});
            TweenMax.to('#roundWrapper', .3, {css: {opacity: 1}, ease:Quad.easeOut,delay:0.5});
            TweenMax.to('#p1Score', .3, {css: {opacity: 1}, ease:Quad.easeOut,delay:.5});
            TweenMax.to('#p2Score', .3, {css: {opacity: 1}, ease:Quad.easeOut,delay:.5});
            TweenMax.to('#p1Pronouns', .3, {css: {opacity: 1}, ease:Quad.easeOut,delay:.5});
            TweenMax.to('#p2Pronouns', .3, {css: {opacity: 1}, ease:Quad.easeOut,delay:.5});

        }
        else{

            if($('#p1Name').text() != p1Name || $('#p1Team').text() != p1Team){
                TweenMax.to('#p1Wrapper',.3,{css:{x: +30, opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){
                    $('#p1Wrapper').css('font-size', nameSize);
                    $('#p1Name').html(p1Name);
                    $('#p1Team').html(p1Team);

                    p1Wrap.each(function(i, p1Wrap){ //function to resize font if text string is too long and causes div to overflow its width/height boundaries
                        while(p1Wrap.scrollWidth > p1Wrap.offsetWidth || p1Wrap.scrollHeight > p1Wrap.offsetHeight){
                            var newFontSize = (parseFloat($(p1Wrap).css('font-size').slice(0,-2)) * .95) + 'px';
                            $(p1Wrap).css('font-size', newFontSize);
                        }
                    });

                    TweenMax.to('#p1Wrapper', .3, {css: {x: '+0px', opacity: 1}, ease:Quad.easeOut,delay:.2});
                }});
            }

            if($('#p2Name').text() != p2Name || $('#p2Team').text() != p2Team){
                TweenMax.to('#p2Wrapper',.3,{css:{x: -30, opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){
                    $('#p2Wrapper').css('font-size', nameSize);
                    $('#p2Name').html(p2Name);
                    $('#p2Team').html(p2Team);

                    p2Wrap.each(function(i, p2Wrap){ //function to resize font if text string is too long and causes div to overflow its width/height boundaries
                        while(p2Wrap.scrollWidth > p2Wrap.offsetWidth || p2Wrap.scrollHeight > p2Wrap.offsetHeight){
                            var newFontSize = (parseFloat($(p2Wrap).css('font-size').slice(0,-2)) * .95) + 'px';
                            $(p2Wrap).css('font-size', newFontSize);
                        }
                    });

                    TweenMax.to('#p2Wrapper', .3, {css: {x: '+0px', opacity: 1}, ease:Quad.easeOut,delay:.2});
                }});
            }

            if($('#round').text() != round){
                TweenMax.to('#roundWrapper',.3,{css:{opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){
                    $('#roundWrapper').css('font-size', roundSize);
                    $('#round').html(round);

                    rdResize.each(function(i, rdResize){ //function to resize font if text string is too long and causes div to overflow its width/height boundaries
                        while(rdResize.scrollWidth > rdResize.offsetWidth || rdResize.scrollHeight > rdResize.offsetHeight){
                            var newFontSize = (parseFloat($(rdResize).css('font-size').slice(0,-2)) * .95) + 'px';
                            $(rdResize).css('font-size', newFontSize);
                        }
                    });

                    TweenMax.to('#roundWrapper', .3, {css: {y: '+0px', opacity: 1}, ease:Quad.easeOut,delay:.2});
                }});
            }
			
			if($('#p1Score').text() != p1Score){ //same as round, no postioning changes just fade out, update text, fade back in
				TweenMax.to('#p1Score',.3,{css:{opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){
					$('#p1Score').html(p1Score);
					
					TweenMax.to('#p1Score',.3,{css:{opacity: 1},ease:Quad.easeOut,delay:.2});
				}});
			}
			
			if($('#p2Score').text() != p2Score){
				TweenMax.to('#p2Score',.3,{css:{opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){
					$('#p2Score').html(p2Score);
					
					TweenMax.to('#p2Score',.3,{css:{opacity: 1},ease:Quad.easeOut,delay:.2});
				}});
			}

            if($('#p1Pronouns').text() != p1Pronouns){
                TweenMax.to('#p1Pronouns',.3,{css:{opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){
                    $('#p1Pronouns').html(p1Pronouns);

                    TweenMax.to('#p1Pronouns',.3,{css:{opacity: 1},ease:Quad.easeOut,delay:.2});
                }})
            }

            if($('#p2Pronouns').text() != p2Pronouns){
                TweenMax.to('#p2Pronouns',.3,{css:{opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){
                    $('#p2Pronouns').html(p2Pronouns);

                    TweenMax.to('#p2Pronouns',.3,{css:{opacity: 1},ease:Quad.easeOut,delay:.2});
                }})
            }
        }
    }

    function logoLoop(){
        var initialTime = 700; //initial fade-in time for first logo
		var intervalTime = 15000; //amount of time between changing of logos
		var fadeTime = 2000; //duration of crossfade between logos
		var currentItem = 0; //placement value within logoWrapper container of current logo being operated on in function
		var itemCount = $('#logoWrapper').children().length; //number of logo <img> objects located within logoWrapper container
		
		if(itemCount > 1){
			$('#logoWrapper').find('img').eq(currentItem).fadeIn(initialTime);
			
			setInterval(function(){
				
				$('#logoWrapper').find('img').eq(currentItem).fadeOut(fadeTime);
			
				if(currentItem == itemCount - 1){
					currentItem = 0;
				}
				else{
					currentItem++;
				}
				
				$('#logoWrapper').find('img').eq(currentItem).fadeIn(fadeTime);
				
			},intervalTime);
		}
		else{
			$('.logos').fadeIn(initialTime);
		}
    }

}