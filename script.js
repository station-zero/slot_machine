let pixel = 0;
let spin = new Array();
spin[1] = 0;
spin[2] = 0;
spin[3] = 0;
spin_on = false;
let score = 0;
let spin_dis = 0;
scoreList = [25,50,150,250,400,500,700,1000];

function init()
{
	pixel = window.innerWidth / 100;
	if(window.innerWidth > window.innerHeight){
		pixel = 5;
	}
				
	document.getElementById("main").style.backgroundSize = pixel * 100 + "px";
	document.getElementById("btn").style.top = pixel * 116.4 + "px";
	document.getElementById("btn").style.left = pixel * 61 + "px";
				
	document.getElementById("btn").style.height = pixel * 14.5 + "px";
	document.getElementById("btn").style.width = pixel * 29 + "px";
	
	document.getElementById("btn").style.backgroundSize = pixel * 29 + "px";
	
	for(let i = 1; i < 6; i++)
	{
		document.getElementById("light_" + i).style.height = pixel * 20 + "px";
		document.getElementById("light_" + i).style.width = pixel * 20 + "px";
		document.getElementById("light_" + i).style.backgroundSize = pixel * 20 + "px";
	}

	for(let i = 1; i < 4; i++)
	{
		document.getElementById("pointer_" + i).style.height = pixel * 20 + "px";
		document.getElementById("pointer_" + i).style.width = pixel * 20 + "px";
		document.getElementById("pointer_" + i).style.backgroundSize = pixel * 20 + "px";
		document.getElementById("pointer_" + i).style.top = pixel * 49 + "px";
		document.getElementById("pointer_" + i).style.left = pixel * (33.4 + ((i-1) * 19.6)) + "px";
		document.getElementById("pointer_" + i).style.display = "none";
	}
	
	document.getElementById("light_1").style.top = pixel * 18.6 + "px";
	document.getElementById("light_1").style.left = pixel * 3.8 + "px";
	
	document.getElementById("light_2").style.top = pixel * 4.4 + "px";
	document.getElementById("light_2").style.left = pixel * 18.5 + "px";

	document.getElementById("light_3").style.top = pixel * -0.6 + "px";
	document.getElementById("light_3").style.left = pixel * 40 + "px";

	document.getElementById("light_4").style.top = pixel * 4.4 + "px";
	document.getElementById("light_4").style.left = pixel * 61.2 + "px";
	
	document.getElementById("light_5").style.top = pixel * 18.6 + "px";
	document.getElementById("light_5").style.left = pixel * 76.3 + "px";

	//place spin_boxes
	spin_dis = ((14 * pixel) * 10) / 8;
	spin[1] = 1;
	spin[2] = 2;
	spin[3] = 3;
	
	for(let i = 1; i < 4; i++)
	{
		const dis = (i - 1) * 19.6;
		document.getElementById("spin_box_" + i).style.top = pixel * 71.5 + "px";
		document.getElementById("spin_box_" + i).style.left = pixel * (36.4 + dis) + "px";
		document.getElementById("spin_box_" + i).style.width = pixel * 14 + "px";
		document.getElementById("spin_box_" + i).style.height = pixel * 33 + "px";
		document.getElementById("spin_box_" + i).style.backgroundSize = pixel * 14 + "px";
		
		document.getElementById("spin_box_" + i).style.backgroundPosition = "0px " +  calcTopPos(spin[i]) + "px";
	}
	
	//place score display
	document.getElementById("score").style.top = pixel * 122 + "px";
	document.getElementById("score").style.left = pixel * 9 + "px";
	document.getElementById("score").style.width = pixel * 40 + "px";
	document.getElementById("score").style.height = pixel * 10 + "px";
	document.getElementById("score").style.fontSize = pixel * 8 + "px";
	
	displayScore();
}

function calcTopPos(pos)
{
	return (((pos - 1) * spin_dis) * -1) - (spin_dis/1.5);
}

function checkSpin()
{
	let id;
		
	if(spin[1] == spin[2] && spin[2] == spin[3])
	{
		score += scoreList[spin[1] - 1];
		
		displayScore();
		
		clearInterval(id);
		id = setInterval(frame, 150);
		let counter = 0;
		let block_status = "none";
		
		function frame() {
			counter++;
			if (counter % 2 == 0)
			{
				block_status = "none";
			}else{
				block_status = "block";
			}
			
			for(let i=1; i < 6; i++)
			{
				document.getElementById("light_" + i).style.display = block_status;
			}

			for(let i=1; i < 4; i++)
			{
				document.getElementById("pointer_" + i).style.display = block_status;
			}					
			
			document.getElementById("score").style.display = block_status;
			
			if(counter == 10){
				clearInterval(id);
				lightEffect("all");
				spin_on = false;
				document.getElementById("score").style.display = "block";
			
			}
		}
		
	}else{
		spin_on = false;
	}

}

function lightEffect(index)
{
	for(let i=1; i < 6; i++)
	{
		document.getElementById("light_" + i).style.display = "none";
	}

	if(index == "all"){
		for(let i=1; i < 6; i++)
		{
			document.getElementById("light_" + i).style.display = "block";
		}
	}else{
		document.getElementById("light_" + index).style.display = "block";
	}
}

function displayScore()
{
	let str = String(score).padStart(8, "0");
	document.getElementById("score").innerHTML = str;
}

function spinning()
{	
	if(spin_on == false)
	{
		let spin_round = 16;	
		let pos = 0;
		let counter = 0;
		let index = 1;
		let id;
		let stop_position = [];
		stop_position[1] = Math.floor(Math.random() * 8);
		stop_position[2] = Math.floor(Math.random() * 8);
		stop_position[3] = Math.floor(Math.random() * 8);
		
		let topPos = calcTopPos(spin[index]);
		let blob_i = 1;
		spin_on = true;
		
		let winning_correction = Math.floor(Math.random() * 6);
		let fixed_spin = false;
		
		if(winning_correction == 2 || winning_correction == 5){
			fixed_spin = true
			stop_position[2] = stop_position[1];
			stop_position[3] = stop_position[1];
		}
		
		clearInterval(id);
		id = setInterval(frame, 12);
		document.getElementById("pointer_" + index).style.display = "block";

		document.getElementById("btn").style.backgroundPosition = "0px -" + (pixel * 14.37) + "px";
					
		function frame() {
			
			if (pos == 10) {
				pos = 0;
				counter++;
				
				lightEffect(blob_i);
				
				if(blob_i==5){
					blob_i = 1;
					document.getElementById("btn").style.backgroundPosition = "0px 0px";
				}else{
					blob_i += 1;
				}
				
				if(counter == (spin_round - (8 - spin[index])) - stop_position[index])
				{
					spin[index] = stop_position[index] + 1;
					counter = 0;
					
					if(fixed_spin == false){
						stop_position[index] = Math.floor(Math.random() * 7);
					}
					
					if(index==3){
						clearInterval(id);
						lightEffect("all");
						checkSpin();
						document.getElementById("pointer_1").style.display = "none";
						document.getElementById("pointer_2").style.display = "none";
						document.getElementById("pointer_3").style.display = "none";
					}else{
						index += 1;
						topPos = calcTopPos(spin[index]);
						console.log(topPos);
						document.getElementById("pointer_" + index).style.display = "block";
					}
				}
			} else {
				pos++;
				topPos += (spin_dis/10);	
			}
			
			document.getElementById("spin_box_" + index).style.backgroundPosition = "0px " +  topPos + "px";
		}
	}
}
