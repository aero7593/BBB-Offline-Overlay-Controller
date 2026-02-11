window.onload = init;

function init(){
    
    var xhr = new XMLHttpRequest();
    var streamJson = '../sc/streamcontrol.json';
    var scObj;
    var startup = true;
    var animated = false;
    var cBust = 0;
    var c1Wrap = $('#c1Name');
    var c2Wrap = $('#c2Name');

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
                commentary();
            }
        }
    }

    function commentary(){
        if(startup == true){
            //$('#commsBG').attr('src', '../webm/commsAnim.webm');

            //document.getElementById('commsBG').play();

            getData();
            startup = false;
            animated = true;
        }
        else{
            getData();
        }
    }

    setTimeout(commentary, 300);

    function getData(){
        var c1Name = scObj['c1Commentary'];
        var c1Pronouns = scObj['c1Pronouns'];
        var c1Twitter = scObj['c1Social'];
        var c2Name = scObj['c2Commentary'];
        var c2Pronouns = scObj['c2Pronouns'];
        var c2Twitter = scObj['c2Social'];
        
        if(startup == true){
            TweenMax.set('#c1Wrapper',{css: {x: '+30px', opacity: 0}});
            TweenMax.set('#c2Wrapper',{css: {x: '-30px', opacity: 0}});
            TweenMax.set('#c1Twitter',{css: {y: '0px', opacity: 0}});
            TweenMax.set('#c2Twitter',{css: {y: '0px', opacity: 0}});

            $('#c1Name').html(c1Name);
            $('#c1Pronouns').html(c1Pronouns);
            $('#c1Twitter').html(c1Twitter);
            $('#c2Name').html(c2Name);
            $('#c2Pronouns').html(c2Pronouns);
            $('#c2Twitter').html(c2Twitter);

            c1Wrap.each(function(i, c1Wrap){ //function to resize font if text string is too long and causes div to overflow its width/height boundaries
                while(c1Wrap.scrollWidth > c1Wrap.offsetWidth || c1Wrap.scrollHeight > c1Wrap.offsetHeight){
                    var newFontSize = (parseFloat($(c1Wrap).css('font-size').slice(0,-2)) * .95) + 'px';
                    $(c1Wrap).css('font-size', newFontSize);
                }
            });
            
            c2Wrap.each(function(i, c2Wrap){ //function to resize font if text string is too long and causes div to overflow its width/height boundaries
                while(c2Wrap.scrollWidth > c2Wrap.offsetWidth || c2Wrap.scrollHeight > c2Wrap.offsetHeight){
                    var newFontSize = (parseFloat($(c2Wrap).css('font-size').slice(0,-2)) * .95) + 'px';
                    $(c2Wrap).css('font-size', newFontSize);
                }
            });
    
            TweenMax.to('#c1Wrapper', .3, {css: {x: '+0px', opacity: 1}, ease:Quad.easeOut,delay:0.5});
            TweenMax.to('#c2Wrapper', .3, {css: {x: '+0px', opacity: 1}, ease:Quad.easeOut,delay:0.5});
            TweenMax.to('#c1Twitter', .3, {css: {y: '+0px', opacity: 1}, ease:Quad.easeOut,delay:0.5});
            TweenMax.to('#c2Twitter', .3, {css: {y: '+0px', opacity: 1}, ease:Quad.easeOut,delay:0.5});
        }
        else{

            c1Wrap.each(function(i, c1Wrap){ //function to resize font if text string is too long and causes div to overflow its width/height boundaries
                while(c1Wrap.scrollWidth > c1Wrap.offsetWidth || c1Wrap.scrollHeight > c1Wrap.offsetHeight){
                    var newFontSize = (parseFloat($(c1Wrap).css('font-size').slice(0,-2)) * .95) + 'px';
                    $(c1Wrap).css('font-size', newFontSize);
                }
            });
            
            c2Wrap.each(function(i, c2Wrap){ //function to resize font if text string is too long and causes div to overflow its width/height boundaries
                while(c2Wrap.scrollWidth > c2Wrap.offsetWidth || c2Wrap.scrollHeight > c2Wrap.offsetHeight){
                    var newFontSize = (parseFloat($(c2Wrap).css('font-size').slice(0,-2)) * .95) + 'px';
                    $(c2Wrap).css('font-size', newFontSize);
                }
            });

            if($('#c1Name').text() != c1Name || $('#c1Pronouns').text() != c1Pronouns){
                TweenMax.to('#c1Wrapper',.3,{css:{x: +30, opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){
                    $('#c1Name').css('font-size', nameSize);
                    $('#c1Pronouns').css('font-size', twitterPronounsSize);
                    $('#c1Name').html(c1Name);
                    $('#c1Pronouns').html(c1Pronouns);

                    c1Wrap.each(function(i, c1Wrap){ //function to resize font if text string is too long and causes div to overflow its width/height boundaries
                        while(c1Wrap.scrollWidth > c1Wrap.offsetWidth || c1Wrap.scrollHeight > c1Wrap.offsetHeight){
                            var newFontSize = (parseFloat($(c1Wrap).css('font-size').slice(0,-2)) * .95) + 'px';
                            $(c1Wrap).css('font-size', newFontSize);
                        }
                    });

                    TweenMax.to('#c1Wrapper', .3, {css: {x: '+0px', opacity: 1}, ease:Quad.easeOut,delay:.2});
                }});
            }

            if($('#c2Name').text() != c2Name || $('#c2Pronouns').text() != c2Pronouns){
                TweenMax.to('#c2Wrapper',.3,{css:{x: -30, opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){
                    $('#c2Name').css('font-size', nameSize);
                    $('#c2Pronouns').css('font-size', twitterPronounsSize);
                    $('#c2Name').html(c2Name);
                    $('#c2Pronouns').html(c2Pronouns);

                    c2Wrap.each(function(i, c2Wrap){ //function to resize font if text string is too long and causes div to overflow its width/height boundaries
                        while(c2Wrap.scrollWidth > c2Wrap.offsetWidth || c2Wrap.scrollHeight > c2Wrap.offsetHeight){
                            var newFontSize = (parseFloat($(c2Wrap).css('font-size').slice(0,-2)) * .95) + 'px';
                            $(c2Wrap).css('font-size', newFontSize);
                        }
                    });

                    TweenMax.to('#c2Wrapper', .3, {css: {x: '+0px', opacity: 1}, ease:Quad.easeOut,delay:.2});
                }});
            }

            if($('#c1Twitter').text() != c1Twitter){ //same as round, no postioning changes just fade out, update text, fade back in
				TweenMax.to('#c1Twitter',.3,{css:{opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){
					$('#c1Twitter').html(c1Twitter);
					
					TweenMax.to('#c1Twitter',.3,{css:{opacity: 1},ease:Quad.easeOut,delay:.2});
				}});
			}
			
			if($('#c2Twitter').text() != c2Twitter){
				TweenMax.to('#c2Twitter',.3,{css:{opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){
					$('#c2Twitter').html(c2Twitter);
					
					TweenMax.to('#c2Twitter',.3,{css:{opacity: 1},ease:Quad.easeOut,delay:.2});
				}});
			}
        }
    }
}