window.onload = init;

function init() {

    var xhr = new XMLHttpRequest();
    var streamJson = '../sc/streamcontrol.json';
    var scObj;
    var startup = true;
    var animated = false;
    var cBust = 0;
    var l3rdTopText = $('#topText'); //variables to shortcut copypasting text resize functions
	var l3rdBottomText = $('#bottomText');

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

            getData();
            startup = false; // we did startup
            animated = true; // we animated the scoreboard
        }
        else{
            getData();
        }
    }

    setTimeout(scoreboard, 300);

    function getData(){
        var topText = scObj['L3rdTop'];
        var bottomText = scObj['L3rdBot'];

        if(startup == true){
            TweenMax.set('#topText', {css: {opacity: 0}});
            TweenMax.set('#bottomText', {css: { opacity: 0}});

            $('#topText').html(topText);
            $('#bottomText').html(bottomText);

            //function to resize font if text string is too long and causes div to overflow its width/height boundaries
            l3rdTopText.each(function(i, l3rdTopText){
                while(l3rdTopText.scrollWidth > l3rdTopText.offsetWidth || l3rdTopText.scrollHeight > l3rdTopText.offsetHeight){
                    var newFontSize = (parseFloat($(l3rdTopText).css('font-size').slice(0,-2)) * .95) + 'px';
                    $(l3rdTopText).css('font-size', newFontSize);
                }
            });
            
			l3rdBottomText.each(function(i, l3rdBottomText){
                while(l3rdBottomText.scrollWidth > l3rdBottomText.offsetWidth || l3rdBottomText.scrollHeight > l3rdBottomText.offsetHeight){
                    var newFontSize = (parseFloat($(l3rdBottomText).css('font-size').slice(0,-2)) * .95) + 'px';
                    $(l3rdBottomText).css('font-size', newFontSize);
                }
            });
            

            TweenMax.to('#topText', .3, {css: {opacity: 1}, ease:Quad.easeOut,delay:0});
            TweenMax.to('#bottomText', .3, {css: {opacity: 1}, ease:Quad.easeOut,delay:0});

        }
        else{

            l3rdTopText.each(function(i, l3rdTopText){
                while(l3rdTopText.scrollWidth > l3rdTopText.offsetWidth || l3rdTopText.scrollHeight > l3rdTopText.offsetHeight){
                    var newFontSize = (parseFloat($(l3rdTopText).css('font-size').slice(0,-2)) * .95) + 'px';
                    $(l3rdTopText).css('font-size', newFontSize);
                }
            });
            
            l3rdBottomText.each(function(i, l3rdBottomText){
                while(l3rdBottomText.scrollWidth > l3rdBottomText.offsetWidth || l3rdBottomText.scrollHeight > l3rdBottomText.offsetHeight){
                    var newFontSize = (parseFloat($(l3rdBottomText).css('font-size').slice(0,-2)) * .95) + 'px';
                    $(l3rdBottomText).css('font-size', newFontSize);
                }
            });

            if($('#topText').text() != topText){
                TweenMax.to('#topText',.3,{css:{opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){
                    $('#topText').css('font-size', topSize);
                    $('#topText').html(topText);

                    l3rdTopText.each(function(i, l3rdTopText){
                        while(l3rdTopText.scrollWidth > l3rdTopText.offsetWidth || l3rdTopText.scrollHeight > l3rdTopText.offsetHeight){
                            var newFontSize = (parseFloat($(l3rdTopText).css('font-size').slice(0,-2)) * .95) + 'px';
                            $(l3rdTopText).css('font-size', newFontSize);
                        }
                    });
                    
                    TweenMax.to('#topText', .3, {css: {opacity: 1}, ease:Quad.easeOut,delay:.2});
                }});
            }

            if($('#bottomText').text() != bottomText){
                TweenMax.to('#bottomText',.3,{css:{opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){
                    $('#bottomText').css('font-size', bottomSize);
                    $('#bottomText').html(bottomText);

                    //function to resize font if text string is too long and causes div to overflow its width/height boundaries
                    l3rdBottomText.each(function(i, l3rdBottomText){
                        while(l3rdBottomText.scrollWidth > l3rdBottomText.offsetWidth || l3rdBottomText.scrollHeight > l3rdBottomText.offsetHeight){
                            var newFontSize = (parseFloat($(l3rdBottomText).css('font-size').slice(0,-2)) * .95) + 'px';
                            $(l3rdBottomText).css('font-size', newFontSize);
                        }
                    });

                    TweenMax.to('#bottomText', .3, {css: {opacity: 1}, ease:Quad.easeOut,delay:.2});
                }});
            }
        }
    }

}