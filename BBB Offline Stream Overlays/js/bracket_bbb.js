window.onload = init;

function init(){
	
	var xhr = new XMLHttpRequest(); 
	var streamJSON = '../sc/streamcontrol.json';
	var scObj;
	var startup = true;
	var animated = false;
	var cBust = 0;
	var Top16w1 = $('#w1Top16')
	var Top16w2 = $('#w2Top16')
	var Top16w3 = $('#w3Top16')
	var Top16w4 = $('#w4Top16')
	var Top16w5 = $('#w5Top16')
	var Top16w6 = $('#w6Top16')
	var Top16w7 = $('#w7Top16')
	var Top16w8 = $('#w8Top16')
	var Top8w1 = $('#w1Top8')
	var Top8w2 = $('#w2Top8')
	var Top8w3 = $('#w3Top8')
	var Top8w4 = $('#w4Top8')
	var Top8L1r1 = $('#l1Top8R1')
	var Top8L2r1 = $('#l2Top8R1')
	var Top8L3r1 = $('#l3Top8R1')
	var Top8L4r1 = $('#l4Top8R1')
	var WF1 = $('#w1WF')
	var WF2 = $('#w2WF')
	var Top8L1r2 = $('#l1Top8R2')
	var Top8L2r2 = $('#l2Top8R2')
	var Top8L3r2 = $('#l3Top8R2')
	var Top8L4r2 = $('#l4Top8R2')
	var LSF1 = $('#l1LSF')
	var LSF2 = $('#l2LSF')	
	var LF1 = $('#l1LF')
	var LF2 = $('#l2LF')
	var GF1 = $('#w1GF')
	var GF2 = $('#w2GF')
	var GFR1 = $('#w1GFR')
	var GFR2 = $('#w2GFR')
	var Champion = $('#w1Champ')

	
	xhr.overrideMimeType('application/json');
	
	function pollJSON() {
		xhr.open('GET',streamJSON+'?v='+cBust,true);
		xhr.send();
		cBust++;	
	}
	
	pollJSON();
	setInterval(function(){pollJSON();},500);
	
	xhr.onreadystatechange = parseJSON;
	
	function parseJSON() {
		if(xhr.readyState === 4){
			scObj = JSON.parse(xhr.responseText);
			if(animated == true){
				scoreboard();
			}
		}	
	}
	
	function scoreboard(){
		var w1Top16 = scObj['w1Top16'];
		var w2Top16 = scObj['w2Top16'];
		var w3Top16 = scObj['w3Top16'];	
		var w4Top16 = scObj['w4Top16'];	
		var w5Top16 = scObj['w5Top16'];
		var w6Top16 = scObj['w6Top16'];
		var w7Top16 = scObj['w7Top16'];	
		var w8Top16 = scObj['w8Top16'];	
		var w1Top8 = scObj['w1Top8'];
		var w2Top8 = scObj['w2Top8'];
		var w3Top8 = scObj['w3Top8'];	
		var w4Top8 = scObj['w4Top8'];		
		var l1Top8R1 = scObj['l1Top8R1'];
		var l2Top8R1 = scObj['l2Top8R1'];
		var l3Top8R1 = scObj['l3Top8R1'];	
		var l4Top8R1 = scObj['l4Top8R1'];
		var w1WF = scObj['w1WF'];
		var w2WF = scObj['w2WF'];		
		var l1Top8R2 = scObj['l1Top8R2'];
		var l2Top8R2 = scObj['l2Top8R2'];
		var l3Top8R2 = scObj['l3Top8R2'];	
		var l4Top8R2 = scObj['l4Top8R2'];
		var l1LSF = scObj['l1LSF'];
		var l2LSF = scObj['l2LSF'];			
		var l1LF = scObj['l1LF'];
		var l2LF = scObj['l2LF'];	
		var w1GF = scObj['w1GF'];
		var w2GF = scObj['w2GF'];
		var w1GFR = scObj['w1GFR'];
		var w2GFR = scObj['w2GFR'];
		var w1Champ = scObj['w1Champ'];
		
		if (startup == true){
			
			TweenMax.set('#w1Top16',{css:{x: '+90px'}});
			TweenMax.set('#w2Top16',{css:{x: '+90px'}});
			TweenMax.set('#w3Top16',{css:{x: '+90px'}});
			TweenMax.set('#w4Top16',{css:{x: '+90px'}});
			TweenMax.set('#w5Top16',{css:{x: '+90px'}});
			TweenMax.set('#w6Top16',{css:{x: '+90px'}});
			TweenMax.set('#w7Top16',{css:{x: '+90px'}});
			TweenMax.set('#w8Top16',{css:{x: '+90px'}});
			TweenMax.set('#w1Top8',{css:{x: '+90px'}});
			TweenMax.set('#w2Top8',{css:{x: '+90px'}});
			TweenMax.set('#w3Top8',{css:{x: '+90px'}});
			TweenMax.set('#w4Top8',{css:{x: '+90px'}});
			TweenMax.set('#l1Top8R1',{css:{x: '+90px'}});
			TweenMax.set('#l2Top8R1',{css:{x: '+90px'}});
			TweenMax.set('#l3Top8R1',{css:{x: '+90px'}});
			TweenMax.set('#l4Top8R1',{css:{x: '+90px'}});
			TweenMax.set('#w1WF',{css:{x: '+90px'}});
			TweenMax.set('#w2WF',{css:{x: '+90px'}});	
			TweenMax.set('#l1Top8R2',{css:{x: '+90px'}});
			TweenMax.set('#l2Top8R2',{css:{x: '+90px'}});
			TweenMax.set('#l3Top8R2',{css:{x: '+90px'}});
			TweenMax.set('#l4Top8R2',{css:{x: '+90px'}});			
			TweenMax.set('#l1LSF',{css:{x: '+90px'}});
			TweenMax.set('#l2LSF',{css:{x: '+90px'}});
			TweenMax.set('#l1LF',{css:{x: '+90px'}});
			TweenMax.set('#l2LF',{css:{x: '+90px'}});
			TweenMax.set('#w1GF',{css:{x: '+90px'}});
			TweenMax.set('#w2GF',{css:{x: '+90px'}});
			TweenMax.set('#w1GFR',{css:{x: '+90px'}});
			TweenMax.set('#w2GFR',{css:{x: '+90px'}});	
			TweenMax.set('#w1Champ',{css:{x: '+90px'}});	
			
			$('#w1Top16').html(w1Top16);
			$('#w2Top16').html(w2Top16);
			$('#w3Top16').html(w3Top16);
			$('#w4Top16').html(w4Top16);
			$('#w5Top16').html(w5Top16);
			$('#w6Top16').html(w6Top16);
			$('#w7Top16').html(w7Top16);
			$('#w8Top16').html(w8Top16);
			$('#w1Top8').html(w1Top8);
			$('#w2Top8').html(w2Top8);
			$('#w3Top8').html(w3Top8);
			$('#w4Top8').html(w4Top8);
			$('#l1Top8R1').html(l1Top8R1);
			$('#l2Top8R1').html(l2Top8R1);
			$('#l3Top8R1').html(l3Top8R1);
			$('#l4Top8R1').html(l4Top8R1);			
			$('#w1WF').html(w1WF);	
			$('#w2WF').html(w2WF);	
			$('#l1Top8R2').html(l1Top8R2);
			$('#l2Top8R2').html(l2Top8R2);
			$('#l3Top8R2').html(l3Top8R2);
			$('#l4Top8R2').html(l4Top8R2);	
			$('#l1LSF').html(l1LSF);	
			$('#l2LSF').html(l2LSF);				
			$('#l1LF').html(l1LF);	
			$('#l2LF').html(l2LF);	
			$('#w1GF').html(w1GF);	
			$('#w2GF').html(w2GF);
			$('#w1GFR').html(w1GFR);	
			$('#w2GFR').html(w2GFR);
			$('#w1Champ').html(w1Champ);
			
			Top16w1.each(function(i, Top16w1){
				while(Top16w1.scrollWidth > Top16w1.offsetWidth || Top16w1.scrollHeight > Top16w1.offsetHeight){
					var newFontSize = (parseFloat($(Top16w1).css('font-size').slice(0,-2)) * .95) + 'px';
					$(Top16w1).css('font-size', newFontSize)
				};
			});

			
			Top16w2.each(function(i, Top16w2){
				while(Top16w2.scrollWidth > Top16w2.offsetWidth || Top16w2.scrollHeight > Top16w2.offsetHeight){
					var newFontSize = (parseFloat($(Top16w2).css('font-size').slice(0,-2)) * .95) + 'px';
					$(Top16w2).css('font-size', newFontSize)
				};
			});

			
			Top16w3.each(function(i, Top16w3){
				while(Top16w3.scrollWidth > Top16w3.offsetWidth || Top16w3.scrollHeight > Top16w3.offsetHeight){
					var newFontSize = (parseFloat($(Top16w3).css('font-size').slice(0,-2)) * .95) + 'px';
					$(Top16w3).css('font-size', newFontSize)
				};
			});

			
			Top16w4.each(function(i, Top16w4){
				while(Top16w4.scrollWidth > Top16w4.offsetWidth || Top16w4.scrollHeight > Top16w4.offsetHeight){
					var newFontSize = (parseFloat($(Top16w4).css('font-size').slice(0,-2)) * .95) + 'px';
					$(Top16w4).css('font-size', newFontSize)
				};
			});

			
			Top16w5.each(function(i, Top16w5){
				while(Top16w5.scrollWidth > Top16w5.offsetWidth || Top16w5.scrollHeight > Top16w5.offsetHeight){
					var newFontSize = (parseFloat($(Top16w5).css('font-size').slice(0,-2)) * .95) + 'px';
					$(Top16w5).css('font-size', newFontSize)
				};
			});

			
			Top16w6.each(function(i, Top16w6){
				while(Top16w6.scrollWidth > Top16w6.offsetWidth || Top16w6.scrollHeight > Top16w6.offsetHeight){
					var newFontSize = (parseFloat($(Top16w6).css('font-size').slice(0,-2)) * .95) + 'px';
					$(Top16w6).css('font-size', newFontSize)
				};
			});

			
			Top16w7.each(function(i, Top16w7){
				while(Top16w7.scrollWidth > Top16w7.offsetWidth || Top16w7.scrollHeight > Top16w7.offsetHeight){
					var newFontSize = (parseFloat($(Top16w7).css('font-size').slice(0,-2)) * .95) + 'px';
					$(Top16w7).css('font-size', newFontSize)
				};
			});

			
			Top16w8.each(function(i, Top16w8){
				while(Top16w8.scrollWidth > Top16w8.offsetWidth || Top16w8.scrollHeight > Top16w8.offsetHeight){
					var newFontSize = (parseFloat($(Top16w8).css('font-size').slice(0,-2)) * .95) + 'px';
					$(Top16w8).css('font-size', newFontSize)
				};
			});

			
			Top8w1.each(function(i, Top8w1){
				while(Top8w1.scrollWidth > Top8w1.offsetWidth || Top8w1.scrollHeight > Top8w1.offsetHeight){
					var newFontSize = (parseFloat($(Top8w1).css('font-size').slice(0,-2)) * .95) + 'px';
					$(Top8w1).css('font-size', newFontSize)
				};
			});

			Top8w2.each(function(i, Top8w2){
				while(Top8w2.scrollWidth > Top8w2.offsetWidth || Top8w2.scrollHeight > Top8w2.offsetHeight){
					var newFontSize = (parseFloat($(Top8w2).css('font-size').slice(0,-2)) * .95) + 'px';
					$(Top8w2).css('font-size', newFontSize)
				};
			});			

			Top8w3.each(function(i, Top8w3){
				while(Top8w3.scrollWidth > Top8w3.offsetWidth || Top8w3.scrollHeight > Top8w3.offsetHeight){
					var newFontSize = (parseFloat($(Top8w3).css('font-size').slice(0,-2)) * .95) + 'px';
					$(Top8w3).css('font-size', newFontSize)
				};
			});		

			Top8w4.each(function(i, Top8w4){
				while(Top8w4.scrollWidth > Top8w4.offsetWidth || Top8w4.scrollHeight > Top8w4.offsetHeight){
					var newFontSize = (parseFloat($(Top8w4).css('font-size').slice(0,-2)) * .95) + 'px';
					$(Top8w4).css('font-size', newFontSize)
				};
			});				

			Top8L1r1.each(function(i, Top8L1r1){
				while(Top8L1r1.scrollWidth > Top8L1r1.offsetWidth || Top8L1r1.scrollHeight > Top8L1r1.offsetHeight){
					var newFontSize = (parseFloat($(Top8L1r1).css('font-size').slice(0,-2)) * .95) + 'px';
					$(Top8L1r1).css('font-size', newFontSize)
				};
			});	

			Top8L2r1.each(function(i, Top8L2r1){
				while(Top8L2r1.scrollWidth > Top8L2r1.offsetWidth || Top8L2r1.scrollHeight > Top8L2r1.offsetHeight){
					var newFontSize = (parseFloat($(Top8L2r1).css('font-size').slice(0,-2)) * .95) + 'px';
					$(Top8L2r1).css('font-size', newFontSize)
				};
			});	

			Top8L3r1.each(function(i, Top8L3r1){
				while(Top8L3r1.scrollWidth > Top8L3r1.offsetWidth || Top8L3r1.scrollHeight > Top8L3r1.offsetHeight){
					var newFontSize = (parseFloat($(Top8L3r1).css('font-size').slice(0,-2)) * .95) + 'px';
					$(Top8L3r1).css('font-size', newFontSize)
				};
			});	

			Top8L4r1.each(function(i, Top8L4r1){
				while(Top8L4r1.scrollWidth > Top8L4r1.offsetWidth || Top8L4r1.scrollHeight > Top8L4r1.offsetHeight){
					var newFontSize = (parseFloat($(Top8L4r1).css('font-size').slice(0,-2)) * .95) + 'px';
					$(Top8L4r1).css('font-size', newFontSize)
				};
			});	

			WF1.each(function(i, WF1){
				while(WF1.scrollWidth > WF1.offsetWidth || WF1.scrollHeight > WF1.offsetHeight){
					var newFontSize = (parseFloat($(WF1).css('font-size').slice(0,-2)) * .95) + 'px';
					$(WF1).css('font-size', newFontSize)
				};
			});	

			WF2.each(function(i, WF2){
				while(WF2.scrollWidth > WF2.offsetWidth || WF2.scrollHeight > WF2.offsetHeight){
					var newFontSize = (parseFloat($(WF2).css('font-size').slice(0,-2)) * .95) + 'px';
					$(WF2).css('font-size', newFontSize)
				};
			});	

			Top8L1r2.each(function(i, Top8L1r2){
				while(Top8L1r2.scrollWidth > Top8L1r2.offsetWidth || Top8L1r2.scrollHeight > Top8L1r2.offsetHeight){
					var newFontSize = (parseFloat($(Top8L1r2).css('font-size').slice(0,-2)) * .95) + 'px';
					$(Top8L1r2).css('font-size', newFontSize)
				};
			});	

			Top8L2r2.each(function(i, Top8L2r2){
				while(Top8L2r2.scrollWidth > Top8L2r2.offsetWidth || Top8L2r2.scrollHeight > Top8L2r2.offsetHeight){
					var newFontSize = (parseFloat($(Top8L2r2).css('font-size').slice(0,-2)) * .95) + 'px';
					$(Top8L2r2).css('font-size', newFontSize)
				};
			});	

			Top8L3r2.each(function(i, Top8L3r2){
				while(Top8L3r2.scrollWidth > Top8L3r2.offsetWidth || Top8L3r2.scrollHeight > Top8L3r2.offsetHeight){
					var newFontSize = (parseFloat($(Top8L3r2).css('font-size').slice(0,-2)) * .95) + 'px';
					$(Top8L3r2).css('font-size', newFontSize)
				};
			});	

			Top8L4r2.each(function(i, Top8L4r2){
				while(Top8L4r2.scrollWidth > Top8L4r2.offsetWidth || Top8L4r2.scrollHeight > Top8L4r2.offsetHeight){
					var newFontSize = (parseFloat($(Top8L4r2).css('font-size').slice(0,-2)) * .95) + 'px';
					$(Top8L4r2).css('font-size', newFontSize)
				};
			});	

			LSF1.each(function(i, LSF1){
				while(LSF1.scrollWidth > LSF1.offsetWidth || LSF1.scrollHeight > LSF1.offsetHeight){
					var newFontSize = (parseFloat($(LSF1).css('font-size').slice(0,-2)) * .95) + 'px';
					$(LSF1).css('font-size', newFontSize)
				};
			});	

			LSF2.each(function(i, LSF2){
				while(LSF2.scrollWidth > LSF2.offsetWidth || LSF2.scrollHeight > LSF2.offsetHeight){
					var newFontSize = (parseFloat($(LSF2).css('font-size').slice(0,-2)) * .95) + 'px';
					$(LSF2).css('font-size', newFontSize)
				};
			});		

			LF1.each(function(i, LF1){
				while(LF1.scrollWidth > LF1.offsetWidth || LF1.scrollHeight > LF1.offsetHeight){
					var newFontSize = (parseFloat($(LF1).css('font-size').slice(0,-2)) * .95) + 'px';
					$(LF1).css('font-size', newFontSize)
				};
			});	

			LF2.each(function(i, LF2){
				while(LF2.scrollWidth > LF2.offsetWidth || LF2.scrollHeight > LF2.offsetHeight){
					var newFontSize = (parseFloat($(LF2).css('font-size').slice(0,-2)) * .95) + 'px';
					$(LF2).css('font-size', newFontSize)
				};
			});	
			
			GF1.each(function(i, GF1){
				while(GF1.scrollWidth > GF1.offsetWidth || GF1.scrollHeight > GF1.offsetHeight){
					var newFontSize = (parseFloat($(GF1).css('font-size').slice(0,-2)) * .95) + 'px';
					$(GF1).css('font-size', newFontSize)
				};
			});				


			GF2.each(function(i, GF2){
				while(GF2.scrollWidth > GF2.offsetWidth || GF2.scrollHeight > GF2.offsetHeight){
					var newFontSize = (parseFloat($(GF2).css('font-size').slice(0,-2)) * .95) + 'px';
					$(GF2).css('font-size', newFontSize)
				};
			});	
			
			GFR1.each(function(i, GFR1){
				while(GFR1.scrollWidth > GFR1.offsetWidth || GFR1.scrollHeight > GFR1.offsetHeight){
					var newFontSize = (parseFloat($(GFR1).css('font-size').slice(0,-2)) * .95) + 'px';
					$(GFR1).css('font-size', newFontSize)
				};
			});				

			GFR2.each(function(i, GFR2){
				while(GFR2.scrollWidth > GFR2.offsetWidth || GFR2.scrollHeight > GFR2.offsetHeight){
					var newFontSize = (parseFloat($(GFR2).css('font-size').slice(0,-2)) * .95) + 'px';
					$(GFR2).css('font-size', newFontSize)
				};
			});	

			Champion.each(function(i, Champion){
				while(Champion.scrollWidth > Champion.offsetWidth || Champion.scrollHeight > Champion.offsetHeight){
					var newFontSize = (parseFloat($(Champion).css('font-size').slice(0,-2)) * .95) + 'px';
					$(Champion).css('font-size', newFontSize)
				};
			});	
			
			TweenMax.to('#w1Top16',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2});
			TweenMax.to('#w2Top16',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2});
			TweenMax.to('#w3Top16',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2});	
			TweenMax.to('#w4Top16',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2});
			TweenMax.to('#w5Top16',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2});
			TweenMax.to('#w6Top16',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2});
			TweenMax.to('#w7Top16',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2});	
			TweenMax.to('#w8Top16',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2});
			TweenMax.to('#w1Top8',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2});
			TweenMax.to('#w2Top8',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2});
			TweenMax.to('#w3Top8',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2});	
			TweenMax.to('#w4Top8',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2});
			TweenMax.to('#l1Top8R1',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2});	
			TweenMax.to('#l2Top8R1',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2});	
			TweenMax.to('#l3Top8R1',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2});	
			TweenMax.to('#l4Top8R1',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2});
			TweenMax.to('#w1WF',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2});
			TweenMax.to('#w2WF',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2});			
			TweenMax.to('#l1Top8R2',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2});	
			TweenMax.to('#l2Top8R2',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2});	
			TweenMax.to('#l3Top8R2',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2});	
			TweenMax.to('#l4Top8R2',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2});
			TweenMax.to('#l1LSF',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2});
			TweenMax.to('#l2LSF',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2});
			TweenMax.to('#l1LF',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2});
			TweenMax.to('#l2LF',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2});
			TweenMax.to('#w1GF',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2});
			TweenMax.to('#w2GF',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2});
			TweenMax.to('#w1GFR',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2});
			TweenMax.to('#w2GFR',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2});
			TweenMax.to('#w1Champ',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2});
			
			startup = false; //flags that the scoreboard/getData functions have run their first pass
			animated = true; //flags that the scoreboard video animation has run
			
		}	
		else{
			if($('#w1Top16').text() !== w1Top16){ //if either name or team do not match, fades out wrapper and updates them both
				TweenMax.to('#w1Top16',.3,{css:{x: c1Move, opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){ //uses onComplete parameter to execute function after TweenMax
					$('#w1Top16').css('font-size',nameSize); //restores default font size based on variable set in scoreboard.html
					$('#w1Top16').html(w1Top16); //updates name and team html objects with current json values			
			
					Top16w1.each(function(i, Top16w1){//same resize functions from above
						while(Top16w1.scrollWidth > Top16w1.offsetWidth || Top16w1.scrollHeight > Top16w1.offsetHeight){
							var newFontSize = (parseFloat($(Top16w1).css('font-size').slice(0,-2)) * .95) + 'px';
							$(Top16w1).css('font-size', newFontSize);
						}
					});
					
					TweenMax.to('#w1Top16',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2}); 
				}});
			}
			
			if($('#w2Top16').text() !== w2Top16){ //if either name or team do not match, fades out wrapper and updates them both
				TweenMax.to('#w2Top16',.3,{css:{x: c1Move, opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){ //uses onComplete parameter to execute function after TweenMax
					$('#w2Top16').css('font-size',nameSize); //restores default font size based on variable set in scoreboard.html
					$('#w2Top16').html(w2Top16); //updates name and team html objects with current json values			
			
					Top16w2.each(function(i, Top16w2){//same resize functions from above
						while(Top16w2.scrollWidth > Top16w2.offsetWidth || Top16w2.scrollHeight > Top16w2.offsetHeight){
							var newFontSize = (parseFloat($(Top16w2).css('font-size').slice(0,-2)) * .95) + 'px';
							$(Top16w2).css('font-size', newFontSize);
						}
					});
					
					TweenMax.to('#w2Top16',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2}); 
				}});
			}

			
			if($('#w3Top16').text() !== w3Top16){ //if either name or team do not match, fades out wrapper and updates them both
				TweenMax.to('#w3Top16',.3,{css:{x: c1Move, opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){ //uses onComplete parameter to execute function after TweenMax
					$('#w3Top16').css('font-size',nameSize); //restores default font size based on variable set in scoreboard.html
					$('#w3Top16').html(w3Top16); //updates name and team html objects with current json values			
			
					Top16w3.each(function(i, Top16w3){//same resize functions from above
						while(Top16w3.scrollWidth > Top16w3.offsetWidth || Top16w3.scrollHeight > Top16w3.offsetHeight){
							var newFontSize = (parseFloat($(Top16w3).css('font-size').slice(0,-2)) * .95) + 'px';
							$(Top16w3).css('font-size', newFontSize);
						}
					});
					
					TweenMax.to('#w3Top16',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2}); 
				}});
			}

			
			if($('#w4Top16').text() !== w4Top16){ //if either name or team do not match, fades out wrapper and updates them both
				TweenMax.to('#w4Top16',.3,{css:{x: c1Move, opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){ //uses onComplete parameter to execute function after TweenMax
					$('#w4Top16').css('font-size',nameSize); //restores default font size based on variable set in scoreboard.html
					$('#w4Top16').html(w4Top16); //updates name and team html objects with current json values			
			
					Top16w4.each(function(i, Top16w4){//same resize functions from above
						while(Top16w4.scrollWidth > Top16w4.offsetWidth || Top16w4.scrollHeight > Top16w4.offsetHeight){
							var newFontSize = (parseFloat($(Top16w4).css('font-size').slice(0,-2)) * .95) + 'px';
							$(Top16w4).css('font-size', newFontSize);
						}
					});
					
					TweenMax.to('#w4Top16',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2}); 
				}});
			}

			
			if($('#w5Top16').text() !== w5Top16){ //if either name or team do not match, fades out wrapper and updates them both
				TweenMax.to('#w5Top16',.3,{css:{x: c1Move, opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){ //uses onComplete parameter to execute function after TweenMax
					$('#w5Top16').css('font-size',nameSize); //restores default font size based on variable set in scoreboard.html
					$('#w5Top16').html(w5Top16); //updates name and team html objects with current json values			
			
					Top16w5.each(function(i, Top16w5){//same resize functions from above
						while(Top16w5.scrollWidth > Top16w5.offsetWidth || Top16w5.scrollHeight > Top16w5.offsetHeight){
							var newFontSize = (parseFloat($(Top16w5).css('font-size').slice(0,-2)) * .95) + 'px';
							$(Top16w5).css('font-size', newFontSize);
						}
					});
					
					TweenMax.to('#w5Top16',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2}); 
				}});
			}

			
			if($('#w6Top16').text() !== w6Top16){ //if either name or team do not match, fades out wrapper and updates them both
				TweenMax.to('#w6Top16',.3,{css:{x: c1Move, opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){ //uses onComplete parameter to execute function after TweenMax
					$('#w6Top16').css('font-size',nameSize); //restores default font size based on variable set in scoreboard.html
					$('#w6Top16').html(w6Top16); //updates name and team html objects with current json values			
			
					Top16w6.each(function(i, Top16w6){//same resize functions from above
						while(Top16w6.scrollWidth > Top16w6.offsetWidth || Top16w6.scrollHeight > Top16w6.offsetHeight){
							var newFontSize = (parseFloat($(Top16w6).css('font-size').slice(0,-2)) * .95) + 'px';
							$(Top16w6).css('font-size', newFontSize);
						}
					});
					
					TweenMax.to('#w6Top16',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2}); 
				}});
			}

			
			if($('#w7Top16').text() !== w7Top16){ //if either name or team do not match, fades out wrapper and updates them both
				TweenMax.to('#w7Top16',.3,{css:{x: c1Move, opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){ //uses onComplete parameter to execute function after TweenMax
					$('#w7Top16').css('font-size',nameSize); //restores default font size based on variable set in scoreboard.html
					$('#w7Top16').html(w7Top16); //updates name and team html objects with current json values			
			
					Top16w7.each(function(i, Top16w7){//same resize functions from above
						while(Top16w7.scrollWidth > Top16w7.offsetWidth || Top16w7.scrollHeight > Top16w7.offsetHeight){
							var newFontSize = (parseFloat($(Top16w7).css('font-size').slice(0,-2)) * .95) + 'px';
							$(Top16w7).css('font-size', newFontSize);
						}
					});
					
					TweenMax.to('#w7Top16',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2}); 
				}});
			}

			
			if($('#w8Top16').text() !== w8Top16){ //if either name or team do not match, fades out wrapper and updates them both
				TweenMax.to('#w8Top16',.3,{css:{x: c1Move, opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){ //uses onComplete parameter to execute function after TweenMax
					$('#w8Top16').css('font-size',nameSize); //restores default font size based on variable set in scoreboard.html
					$('#w8Top16').html(w8Top16); //updates name and team html objects with current json values			
			
					Top16w8.each(function(i, Top16w8){//same resize functions from above
						while(Top16w8.scrollWidth > Top16w8.offsetWidth || Top16w8.scrollHeight > Top16w8.offsetHeight){
							var newFontSize = (parseFloat($(Top16w8).css('font-size').slice(0,-2)) * .95) + 'px';
							$(Top16w8).css('font-size', newFontSize);
						}
					});
					
					TweenMax.to('#w8Top16',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2}); 
				}});
			}

			
			if($('#w1Top8').text() !== w1Top8){ //if either name or team do not match, fades out wrapper and updates them both
				TweenMax.to('#w1Top8',.3,{css:{x: c1Move, opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){ //uses onComplete parameter to execute function after TweenMax
					$('#w1Top8').css('font-size',nameSize); //restores default font size based on variable set in scoreboard.html
					$('#w1Top8').html(w1Top8); //updates name and team html objects with current json values			
			
					Top8w1.each(function(i, Top8w1){//same resize functions from above
						while(Top8w1.scrollWidth > Top8w1.offsetWidth || Top8w1.scrollHeight > Top8w1.offsetHeight){
							var newFontSize = (parseFloat($(Top8w1).css('font-size').slice(0,-2)) * .95) + 'px';
							$(Top8w1).css('font-size', newFontSize);
						}
					});
					
					TweenMax.to('#w1Top8',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2}); 
				}});
			}

			if($('#w2Top8').text() !== w2Top8){ //if either name or team do not match, fades out wrapper and updates them both
				TweenMax.to('#w2Top8',.3,{css:{x: c1Move, opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){ //uses onComplete parameter to execute function after TweenMax
					$('#w2Top8').css('font-size',nameSize); //restores default font size based on variable set in scoreboard.html
					$('#w2Top8').html(w2Top8); //updates name and team html objects with current json values			
			
					Top8w2.each(function(i, Top8w2){//same resize functions from above
						while(Top8w2.scrollWidth > Top8w2.offsetWidth || Top8w2.scrollHeight > Top8w2.offsetHeight){
							var newFontSize = (parseFloat($(Top8w2).css('font-size').slice(0,-2)) * .95) + 'px';
							$(Top8w2).css('font-size', newFontSize);
						}
					});
					
					TweenMax.to('#w2Top8',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2}); 
				}});
			}

			if($('#w3Top8').text() !== w3Top8){ //if either name or team do not match, fades out wrapper and updates them both
				TweenMax.to('#w3Top8',.3,{css:{x: c1Move, opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){ //uses onComplete parameter to execute function after TweenMax
					$('#w3Top8').css('font-size',nameSize); //restores default font size based on variable set in scoreboard.html
					$('#w3Top8').html(w3Top8); //updates name and team html objects with current json values			
			
					Top8w3.each(function(i, Top8w3){//same resize functions from above
						while(Top8w3.scrollWidth > Top8w3.offsetWidth || Top8w3.scrollHeight > Top8w3.offsetHeight){
							var newFontSize = (parseFloat($(Top8w3).css('font-size').slice(0,-2)) * .95) + 'px';
							$(Top8w3).css('font-size', newFontSize);
						}
					});
					
					TweenMax.to('#w3Top8',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2}); 
				}});
			}

			if($('#w4Top8').text() !== w4Top8){ //if either name or team do not match, fades out wrapper and updates them both
				TweenMax.to('#w4Top8',.3,{css:{x: c1Move, opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){ //uses onComplete parameter to execute function after TweenMax
					$('#w4Top8').css('font-size',nameSize); //restores default font size based on variable set in scoreboard.html
					$('#w4Top8').html(w4Top8); //updates name and team html objects with current json values			
			
					Top8w4.each(function(i, Top8w4){//same resize functions from above
						while(Top8w4.scrollWidth > Top8w4.offsetWidth || Top8w4.scrollHeight > Top8w4.offsetHeight){
							var newFontSize = (parseFloat($(Top8w4).css('font-size').slice(0,-2)) * .95) + 'px';
							$(Top8w4).css('font-size', newFontSize);
						}
					});
					
					TweenMax.to('#w4Top8',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2}); 
				}});
			}

			if($('#w1WF').text() !== w1WF){ //if either name or team do not match, fades out wrapper and updates them both
				TweenMax.to('#w1WF',.3,{css:{x: c1Move, opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){ //uses onComplete parameter to execute function after TweenMax
					$('#w1WF').css('font-size',nameSize); //restores default font size based on variable set in scoreboard.html
					$('#w1WF').html(w1WF); //updates name and team html objects with current json values			
			
					WF1.each(function(i, WF1){//same resize functions from above
						while(WF1.scrollWidth > WF1.offsetWidth || WF1.scrollHeight > WF1.offsetHeight){
							var newFontSize = (parseFloat($(WF1).css('font-size').slice(0,-2)) * .95) + 'px';
							$(WF1).css('font-size', newFontSize);
						}
					});
					
					TweenMax.to('#w1WF',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2}); 
				}});
			}

			if($('#w2WF').text() !== w2WF){ //if either name or team do not match, fades out wrapper and updates them both
				TweenMax.to('#w2WF',.3,{css:{x: c1Move, opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){ //uses onComplete parameter to execute function after TweenMax
					$('#w2WF').css('font-size',nameSize); //restores default font size based on variable set in scoreboard.html
					$('#w2WF').html(w2WF); //updates name and team html objects with current json values			
			
					WF2.each(function(i, WF2){//same resize functions from above
						while(WF2.scrollWidth > WF2.offsetWidth || WF2.scrollHeight > WF2.offsetHeight){
							var newFontSize = (parseFloat($(WF2).css('font-size').slice(0,-2)) * .95) + 'px';
							$(WF2).css('font-size', newFontSize);
						}
					});
					
					TweenMax.to('#w2WF',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2}); 
				}});
			}

			if($('#w1GF').text() !== w1GF){ //if either name or team do not match, fades out wrapper and updates them both
				TweenMax.to('#w1GF',.3,{css:{x: c1Move, opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){ //uses onComplete parameter to execute function after TweenMax
					$('#w1GF').css('font-size',nameSize); //restores default font size based on variable set in scoreboard.html
					$('#w1GF').html(w1GF); //updates name and team html objects with current json values			
			
					GF1.each(function(i, GF1){//same resize functions from above
						while(GF1.scrollWidth > GF1.offsetWidth || GF1.scrollHeight > GF1.offsetHeight){
							var newFontSize = (parseFloat($(GF1).css('font-size').slice(0,-2)) * .95) + 'px';
							$(GF1).css('font-size', newFontSize);
						}
					});
					
					TweenMax.to('#w1GF',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2}); 
				}});
			}

			if($('#w2GF').text() !== w2GF){ //if either name or team do not match, fades out wrapper and updates them both
				TweenMax.to('#w2GF',.3,{css:{x: c1Move, opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){ //uses onComplete parameter to execute function after TweenMax
					$('#w2GF').css('font-size',nameSize); //restores default font size based on variable set in scoreboard.html
					$('#w2GF').html(w2GF); //updates name and team html objects with current json values			
			
					GF2.each(function(i, GF2){//same resize functions from above
						while(GF2.scrollWidth > GF2.offsetWidth || GF2.scrollHeight > GF2.offsetHeight){
							var newFontSize = (parseFloat($(GF2).css('font-size').slice(0,-2)) * .95) + 'px';
							$(GF2).css('font-size', newFontSize);
						}
					});
					
					TweenMax.to('#w2GF',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2}); 
				}});
			}

			if($('#w1GFR').text() !== w1GFR){ //if either name or team do not match, fades out wrapper and updates them both
				TweenMax.to('#w1GFR',.3,{css:{x: c1Move, opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){ //uses onComplete parameter to execute function after TweenMax
					$('#w1GFR').css('font-size',nameSize); //restores default font size based on variable set in scoreboard.html
					$('#w1GFR').html(w1GFR); //updates name and team html objects with current json values			
			
					GFR1.each(function(i, GFR1){//same resize functions from above
						while(GFR1.scrollWidth > GFR1.offsetWidth || GFR1.scrollHeight > GFR1.offsetHeight){
							var newFontSize = (parseFloat($(GFR1).css('font-size').slice(0,-2)) * .95) + 'px';
							$(GFR1).css('font-size', newFontSize);
						}
					});
					
					TweenMax.to('#w1GFR',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2}); 
				}});
			}

			if($('#w2GFR').text() !== w2GFR){ //if either name or team do not match, fades out wrapper and updates them both
				TweenMax.to('#w2GFR',.3,{css:{x: c1Move, opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){ //uses onComplete parameter to execute function after TweenMax
					$('#w2GFR').css('font-size',nameSize); //restores default font size based on variable set in scoreboard.html
					$('#w2GFR').html(w2GFR); //updates name and team html objects with current json values			
			
					GFR2.each(function(i, GFR2){//same resize functions from above
						while(GFR2.scrollWidth > GFR2.offsetWidth || GFR2.scrollHeight > GFR2.offsetHeight){
							var newFontSize = (parseFloat($(GFR2).css('font-size').slice(0,-2)) * .95) + 'px';
							$(GFR2).css('font-size', newFontSize);
						}
					});
					
					TweenMax.to('#w2GFR',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2}); 
				}});
			}

			if($('#w1Champ').text() !== w1Champ){ //if either name or team do not match, fades out wrapper and updates them both
				TweenMax.to('#w1Champ',.3,{css:{x: c1Move, opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){ //uses onComplete parameter to execute function after TweenMax
					$('#w1Champ').css('font-size',nameSize); //restores default font size based on variable set in scoreboard.html
					$('#w1Champ').html(w1Champ); //updates name and team html objects with current json values			
			
					Champion.each(function(i, Champion){//same resize functions from above
						while(Champion.scrollWidth > Champion.offsetWidth || Champion.scrollHeight > Champion.offsetHeight){
							var newFontSize = (parseFloat($(Champion).css('font-size').slice(0,-2)) * .95) + 'px';
							$(Champion).css('font-size', newFontSize);
						}
					});
					
					TweenMax.to('#w1Champ',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2}); 
				}});
			}
			
			if($('#l1Top8R1').text() !== l1Top8R1){ //if either name or team do not match, fades out wrapper and updates them both
				TweenMax.to('#l1Top8R1',.3,{css:{x: c1Move, opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){ //uses onComplete parameter to execute function after TweenMax
					$('#l1Top8R1').css('font-size',nameSize); //restores default font size based on variable set in scoreboard.html
					$('#l1Top8R1').html(l1Top8R1); //updates name and team html objects with current json values			
			
					Top8L1r1.each(function(i, Top8L1r1){//same resize functions from above
						while(Top8L1r1.scrollWidth > Top8L1r1.offsetWidth || Top8L1r1.scrollHeight > Top8L1r1.offsetHeight){
							var newFontSize = (parseFloat($(Top8L1r1).css('font-size').slice(0,-2)) * .95) + 'px';
							$(Top8L1r1).css('font-size', newFontSize);
						}
					});
					
					TweenMax.to('#l1Top8R1',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2}); 
				}});
			}

			if($('#l2Top8R1').text() !== l2Top8R1){ //if either name or team do not match, fades out wrapper and updates them both
				TweenMax.to('#l2Top8R1',.3,{css:{x: c1Move, opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){ //uses onComplete parameter to execute function after TweenMax
					$('#l2Top8R1').css('font-size',nameSize); //restores default font size based on variable set in scoreboard.html
					$('#l2Top8R1').html(l2Top8R1); //updates name and team html objects with current json values			
			
					Top8L2r1.each(function(i, Top8L2r1){//same resize functions from above
						while(Top8L2r1.scrollWidth > Top8L2r1.offsetWidth || Top8L2r1.scrollHeight > Top8L2r1.offsetHeight){
							var newFontSize = (parseFloat($(Top8L2r1).css('font-size').slice(0,-2)) * .95) + 'px';
							$(Top8L2r1).css('font-size', newFontSize);
						}
					});
					
					TweenMax.to('#l2Top8R1',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2}); 
				}});
			}

			if($('#l3Top8R1').text() !== l3Top8R1){ //if either name or team do not match, fades out wrapper and updates them both
				TweenMax.to('#l3Top8R1',.3,{css:{x: c1Move, opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){ //uses onComplete parameter to execute function after TweenMax
					$('#l3Top8R1').css('font-size',nameSize); //restores default font size based on variable set in scoreboard.html
					$('#l3Top8R1').html(l3Top8R1); //updates name and team html objects with current json values			
			
					Top8L3r1.each(function(i, Top8L3r1){//same resize functions from above
						while(Top8L3r1.scrollWidth > Top8L3r1.offsetWidth || Top8L3r1.scrollHeight > Top8L3r1.offsetHeight){
							var newFontSize = (parseFloat($(Top8L3r1).css('font-size').slice(0,-2)) * .95) + 'px';
							$(Top8L3r1).css('font-size', newFontSize);
						}
					});
					
					TweenMax.to('#l3Top8R1',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2}); 
				}});
			}

			if($('#l4Top8R1').text() !== l4Top8R1){ //if either name or team do not match, fades out wrapper and updates them both
				TweenMax.to('#l4Top8R1',.3,{css:{x: c1Move, opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){ //uses onComplete parameter to execute function after TweenMax
					$('#l4Top8R1').css('font-size',nameSize); //restores default font size based on variable set in scoreboard.html
					$('#l4Top8R1').html(l4Top8R1); //updates name and team html objects with current json values			
			
					Top8L4r1.each(function(i, Top8L4r1){//same resize functions from above
						while(Top8L4r1.scrollWidth > Top8L4r1.offsetWidth || Top8L4r1.scrollHeight > Top8L4r1.offsetHeight){
							var newFontSize = (parseFloat($(Top8L4r1).css('font-size').slice(0,-2)) * .95) + 'px';
							$(Top8L4r1).css('font-size', newFontSize);
						}
					});
					
					TweenMax.to('#l4Top8R1',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2}); 
				}});
			}

			if($('#l1Top8R2').text() !== l1Top8R2){ //if either name or team do not match, fades out wrapper and updates them both
				TweenMax.to('#l1Top8R2',.3,{css:{x: c1Move, opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){ //uses onComplete parameter to execute function after TweenMax
					$('#l1Top8R2').css('font-size',nameSize); //restores default font size based on variable set in scoreboard.html
					$('#l1Top8R2').html(l1Top8R2); //updates name and team html objects with current json values			
			
					Top8L1r2.each(function(i, Top8L1r2){//same resize functions from above
						while(Top8L1r2.scrollWidth > Top8L1r2.offsetWidth || Top8L1r2.scrollHeight > Top8L1r2.offsetHeight){
							var newFontSize = (parseFloat($(Top8L1r2).css('font-size').slice(0,-2)) * .95) + 'px';
							$(Top8L1r2).css('font-size', newFontSize);
						}
					});
					
					TweenMax.to('#l1Top8R2',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2}); 
				}});
			}

			if($('#l2Top8R2').text() !== l2Top8R2){ //if either name or team do not match, fades out wrapper and updates them both
				TweenMax.to('#l2Top8R2',.3,{css:{x: c1Move, opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){ //uses onComplete parameter to execute function after TweenMax
					$('#l2Top8R2').css('font-size',nameSize); //restores default font size based on variable set in scoreboard.html
					$('#l2Top8R2').html(l2Top8R2); //updates name and team html objects with current json values			
			
					Top8L2r2.each(function(i, Top8L2r2){//same resize functions from above
						while(Top8L2r2.scrollWidth > Top8L2r2.offsetWidth || Top8L2r2.scrollHeight > Top8L2r2.offsetHeight){
							var newFontSize = (parseFloat($(Top8L2r2).css('font-size').slice(0,-2)) * .95) + 'px';
							$(Top8L2r2).css('font-size', newFontSize);
						}
					});
					
					TweenMax.to('#l2Top8R2',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2}); 
				}});
			}

			if($('#l3Top8R2').text() !== l3Top8R2){ //if either name or team do not match, fades out wrapper and updates them both
				TweenMax.to('#l3Top8R2',.3,{css:{x: c1Move, opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){ //uses onComplete parameter to execute function after TweenMax
					$('#l3Top8R2').css('font-size',nameSize); //restores default font size based on variable set in scoreboard.html
					$('#l3Top8R2').html(l3Top8R2); //updates name and team html objects with current json values			
			
					Top8L3r2.each(function(i, Top8L3r2){//same resize functions from above
						while(Top8L3r2.scrollWidth > Top8L3r2.offsetWidth || Top8L3r2.scrollHeight > Top8L3r2.offsetHeight){
							var newFontSize = (parseFloat($(Top8L3r2).css('font-size').slice(0,-2)) * .95) + 'px';
							$(Top8L3r2).css('font-size', newFontSize);
						}
					});
					
					TweenMax.to('#l3Top8R2',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2}); 
				}});
			}

			if($('#l4Top8R2').text() !== l4Top8R2){ //if either name or team do not match, fades out wrapper and updates them both
				TweenMax.to('#l4Top8R2',.3,{css:{x: c1Move, opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){ //uses onComplete parameter to execute function after TweenMax
					$('#l4Top8R2').css('font-size',nameSize); //restores default font size based on variable set in scoreboard.html
					$('#l4Top8R2').html(l4Top8R2); //updates name and team html objects with current json values			
			
					Top8L4r2.each(function(i, Top8L4r2){//same resize functions from above
						while(Top8L4r2.scrollWidth > Top8L4r2.offsetWidth || Top8L4r2.scrollHeight > Top8L4r2.offsetHeight){
							var newFontSize = (parseFloat($(Top8L4r2).css('font-size').slice(0,-2)) * .95) + 'px';
							$(Top8L4r2).css('font-size', newFontSize);
						}
					});
					
					TweenMax.to('#l4Top8R2',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2}); 
				}});
			}

			if($('#l1LSF').text() !== l1LSF){ //if either name or team do not match, fades out wrapper and updates them both
				TweenMax.to('#l1LSF',.3,{css:{x: c1Move, opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){ //uses onComplete parameter to execute function after TweenMax
					$('#l1LSF').css('font-size',nameSize); //restores default font size based on variable set in scoreboard.html
					$('#l1LSF').html(l1LSF); //updates name and team html objects with current json values			
			
					LSF1.each(function(i, LSF1){//same resize functions from above
						while(LSF1.scrollWidth > LSF1.offsetWidth || LSF1.scrollHeight > LSF1.offsetHeight){
							var newFontSize = (parseFloat($(LSF1).css('font-size').slice(0,-2)) * .95) + 'px';
							$(LSF1).css('font-size', newFontSize);
						}
					});
					
					TweenMax.to('#l1LSF',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2}); 
				}});
			}

			if($('#l2LSF').text() !== l2LSF){ //if either name or team do not match, fades out wrapper and updates them both
				TweenMax.to('#l2LSF',.3,{css:{x: c1Move, opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){ //uses onComplete parameter to execute function after TweenMax
					$('#l2LSF').css('font-size',nameSize); //restores default font size based on variable set in scoreboard.html
					$('#l2LSF').html(l2LSF); //updates name and team html objects with current json values			
			
					LSF2.each(function(i, LSF2){//same resize functions from above
						while(LSF2.scrollWidth > LSF2.offsetWidth || LSF2.scrollHeight > LSF2.offsetHeight){
							var newFontSize = (parseFloat($(LSF2).css('font-size').slice(0,-2)) * .95) + 'px';
							$(LSF2).css('font-size', newFontSize);
						}
					});
					
					TweenMax.to('#l2LSF',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2}); 
				}});
			}

			if($('#l1LF').text() !== l1LF){ //if either name or team do not match, fades out wrapper and updates them both
				TweenMax.to('#l1LF',.3,{css:{x: c1Move, opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){ //uses onComplete parameter to execute function after TweenMax
					$('#l1LF').css('font-size',nameSize); //restores default font size based on variable set in scoreboard.html
					$('#l1LF').html(l1LF); //updates name and team html objects with current json values			
			
					LF1.each(function(i, LF1){//same resize functions from above
						while(LF1.scrollWidth > LF1.offsetWidth || LF1.scrollHeight > LF1.offsetHeight){
							var newFontSize = (parseFloat($(LF1).css('font-size').slice(0,-2)) * .95) + 'px';
							$(LF1).css('font-size', newFontSize);
						}
					});
					
					TweenMax.to('#l1LF',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2}); 
				}});
			}

			if($('#l2LF').text() !== l2LF){ //if either name or team do not match, fades out wrapper and updates them both
				TweenMax.to('#l2LF',.3,{css:{x: c1Move, opacity: 0},ease:Quad.easeOut,delay:0,onComplete:function(){ //uses onComplete parameter to execute function after TweenMax
					$('#l2LF').css('font-size',nameSize); //restores default font size based on variable set in scoreboard.html
					$('#l2LF').html(l2LF); //updates name and team html objects with current json values			
			
					LF2.each(function(i, LF2){//same resize functions from above
						while(LF2.scrollWidth > LF2.offsetWidth || LF2.scrollHeight > LF2.offsetHeight){
							var newFontSize = (parseFloat($(LF2).css('font-size').slice(0,-2)) * .95) + 'px';
							$(LF2).css('font-size', newFontSize);
						}
					});
					
					TweenMax.to('#l2LF',.3,{css:{x: '+0px', opacity: 1},ease:Quad.easeOut,delay:.2}); 
				}});
			}
		}
	}	
	
	setTimeout(scoreboard,300)
}	
