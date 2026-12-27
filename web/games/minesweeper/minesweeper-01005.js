  import { tag, toHtmlString } from '/web-application-plug-ins/html-extrapolator-001.js';
'use strict';
export class Minesweeper{

  static COLS = 10;
  static ROWS = 10;
  static MINES = 12;
	static cssInjected = false;
	static injectCSS(){
		const css = ` 




  .board {
	display: grid;
	grid-template-columns: repeat(10, 40px);
	grid-template-rows: repeat(10, 40px);
	gap: 2px;
	background-color: #bdbdbd;
	border: 3px solid #7b7b7b;
	padding: 2px;
  }
  .cell {
	width: 40px;
	height: 40px;
	background-color: #d1d1d1;
	border: 3px solid;
	border-color: #ffffff #7b7b7b #7b7b7b #ffffff;
	font-weight: bold;
	font-size: 20px;
	display: flex;
	justify-content: center;
	align-items: center;
	cursor: pointer;
	user-select: none;
	box-sizing: border-box;
  }
  .cell.revealed {
	background-color: #c0c0c0;
	border-color: #7b7b7b;
  }
  .cell.mine {
	background-color: #f44336;
  }
  .cell.flagged::before {
	content: '🚩';
	font-size: 24px;
  }
  .cell[data-count="1"] { color: #0000ff; }
  .cell[data-count="2"] { color: #008000; }
  .cell[data-count="3"] { color: #ff0000; }
  .cell[data-count="4"] { color: #000080; }
  .cell[data-count="5"] { color: #800000; }
  .cell[data-count="6"] { color: #008080; }
  .cell[data-count="7"] { color: #000000; }
  .cell[data-count="8"] { color: #808080; }




























/* *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** */
/* *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** */
/* *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** */
/* *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** */
/* *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** */
/* *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** */
/* *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** */









.theme-bubblegum2{

	background:rgba(255,105,180,.18);

}

.theme-red{

	background:rgba(255,40,40,.20);

}

.theme-orange{

	background:rgba(255,140,0,.20);

}

.theme-yellow{

	background:rgba(255,255,0,.18);

}

.theme-green{

	background:rgba(0,220,80,.18);

}

.theme-cyan{

	background:rgba(0,220,220,.18);

}

.theme-blue{

	background:rgba(40,120,255,.18);

}

.theme-indigo{

	background:rgba(90,70,220,.22);

}

.theme-violet{

	background:rgba(180,60,255,.20);

}

.theme-tron2{

	background-color:#001522;

	background-image:

		linear-gradient(
			rgba(0,220,255,.30) 1px,
			transparent 1px
		),

		linear-gradient(
			90deg,
			rgba(0,220,255,.30) 1px,
			transparent 1px
		);

	background-size:40px 40px;

	box-shadow:
		inset 0 0 60px #00c8ff;

	& .cell.revealed{
		background-color:#c0c0c000;
	}
}
.theme-tron3{
/*
	background-color:#001522;

	background-image:

		linear-gradient(
			rgba(0,220,255,.30) 1px,
			transparent 1px
		),

		linear-gradient(
			90deg,
			rgba(0,220,255,.30) 1px,
			transparent 1px
		);

	background-size:40px 40px;

	box-shadow:
		inset 0 0 60px #00c8ff;
*/
	& .cell.revealed{
		background-color:#c0c0c000;
	}
}

.theme-tron4{
/*
	background-color:#001522;

	background-image:

		linear-gradient(
			rgba(0,220,255,.30) 1px,
			transparent 1px
		),

		linear-gradient(
			90deg,
			rgba(0,220,255,.30) 1px,
			transparent 1px
		);

	background-size:40px 40px;

	box-shadow:
		inset 0 0 60px #00c8ff;
*/
	& .cell.revealed{
		background-color:#c0c0c000;
	}
}


.theme-tron {

	background-color:#001522;

	background-image:

		linear-gradient(
			rgba(0,180,255,.25) 1px,
			transparent 1px
		),

		linear-gradient(
			90deg,
			rgba(0,180,255,.25) 1px,
			transparent 1px
		);

	background-size:
		40px 40px;

	box-shadow:
		inset 0 0 60px #00aaff;


	& .cell.revealed{
		background-color:#c0c0c000;
	}
}


.minesweeper.theme-bubblegum {

	background:
		rgba(255,105,180,.18);

}


.minesweeper.theme-midnight {

	background:
		#090014;

}






/* *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** */
/* *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** */
/* *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** */
/* *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** */
/* *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** */
/* *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** */
/* *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** */

.minesweeper-matrix-rain{

	position:relative;

	inset:0;

	pointer-events:none;

	opacity:.35;
	opacity:1.35;

	/* overflow:hidden; */

	z-index:0;

}

.matrix-drop{

	position:absolute;

	top:-2em;

	color:#00ff44;

	font:700 22px monospace;

	text-shadow:

		0 0 6px #00ff44,

		0 0 18px #00ff44;

	animation:matrixFall linear forwards;

}

@keyframes matrixFall{

	from{

		transform:translateY(-2em);

		opacity:1;

	}

	to{

		/* transform:translateY(120%); */
		/* transform:translateY(920%); */
		transform:translateY(24em);
/* translateY(calc(100vh + 100px)); */
/* transform:translateY(650px); */
		opacity:0;

	}

}


/* *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** */
/* *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** */
/* *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** */
/* *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** */
/* *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** */
/* *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** */
/* *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** */

.board{position:relative;/* Matrix Rain needs it, tron4 */}

.cell:has(~ .minesweeper-matrix-rain) { /* Cell s when matrix rain exists */
  z-index:1;
  
}
.cell.revealed:has(~ .minesweeper-matrix-rain) { /* Cell s when matrix rain exists */
  border:2px solid #00e1ff;
  
}
.board:has(.minesweeper-matrix-rain){background:transparent;overflow:hidden;background:black;}


/* *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** */
/* *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** */
/* *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** */
/* *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** */
/* *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** */
/* *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** */
/* *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** */


  `;


		const style=document.createElement("style");

		style.textContent=css;

		document.head.appendChild(style);
	}
static themes = {

	bubblegum:{
		className:"theme-bubblegum"
	}
	,tron3:{
		className:"theme-tron3"
		,special:{callback:function(theThis){
		
		
		console.log(357);
		
		console.log(theThis.root);
		



const matrixRain = tag.div({
	class:"minesweeper-matrix-rain"
	,style:`

				position: relative;
				width:100%;
				height: 100%;
				
				`
}
);
const matrixRainContainer = tag.div({id:'themer-minesweeper'
	,to:theThis.stage,
	class:"minesweeper-matrix-rain",style:`

				position: absolute;
				width:100%;
				height: 100%;
				
				`
},matrixRain);
				
console.log(395);
		
		let matrixTimer;
		function startMatrixRain(){
console.log(398);

	stopMatrixRain();

	matrixTimer=setInterval(()=>{
console.log(402);
		const d=tag.div({
			to:matrixRain,
			class:"matrix-drop"
		},String.fromCharCode(0x30A0+Math.random()*96|0));

		d.style.left=Math.random()*100+"%";

		d.style.animationDuration=(1.5+Math.random()*2)+"s";

		setTimeout(()=>d.remove(),4000);

	},80);

}

function stopMatrixRain(){

	clearInterval(matrixTimer);

	matrixRain.innerHTML="";

}

		startMatrixRain()
		
		}}
	}
	,tron4:{
		className:"theme-tron4"
		,special:{callback:function(theThis){
		
		
		console.log(415);
		
const matrixRain = tag.div({id:'themer-minesweeper'
	,to:theThis.stage,
	class:"minesweeper-matrix-rain",style:`

				position: absolute;
				width:100%;
				height: 100%;
				
				`
},tag.canvas({id:'matrix-canvas',style:`

				position: relative;
				top: 0;
				left: 0;
				width: 100%;
				height: 100%;
				z-index: -1;
				
				`}));
/* <canvas id="matrix-canvas"></canvas> */
		
					// Matrix Rain Module
			let MatrixRainInterval;
			const MatrixRain = (canvasId) => {
				const canvas = document.getElementById(canvasId);
				const ctx = canvas.getContext('2d');

				canvas.width = window.innerWidth;
				canvas.height = window.innerHeight;

				const katakana = 'アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズブヅプエェケセテネヘメレヱゲゼデベペオォコソトノホモヨョロヲゴゾドボポヴッン';
				const latin = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
				const nums = '0123456789';
				const alphabet = katakana + latin + nums;

				const fontSize = 16;
				const columns = canvas.width / fontSize;
				const rainDrops = Array.from({ length: columns }).map(() => 1);

				const draw = () => {
					ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
					ctx.fillRect(0, 0, canvas.width, canvas.height);

					ctx.fillStyle = '#0F0';
					ctx.font = fontSize + 'px monospace';

					for (let i = 0; i < rainDrops.length; i++) {
						const text = alphabet.charAt(Math.floor(Math.random() * alphabet.length));
						ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);

						if (rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975) {
							rainDrops[i] = 0;
						}
						rainDrops[i]++;
					}
				};

				MatrixRainInterval = setInterval(draw, 30);
			};



			MatrixRain('matrix-canvas'); 
				
		}}
	}

	,red:{
		className:"theme-red"
	},

	orange:{
		className:"theme-orange"
	},

	yellow:{
		className:"theme-yellow"
	},

	green:{
		className:"theme-green"
	},

	cyan:{
		className:"theme-cyan"
	},

	blue:{
		className:"theme-blue"
	},

	indigo:{
		className:"theme-indigo"
	},

	violet:{
		className:"theme-violet"
	},

	tron:{
		className:"theme-tron"
	}
	,tron2:{
		className:"theme-tron2"
	}
	,midnight: {

		background:
			"#090014",

		className:
			"theme-midnight"

	}

};
static defaults = {};
nextTheme(){
	const names = Object.keys(Minesweeper.themes);

	let i = names.indexOf(this.currentTheme);

	i = (i + 1) % names.length;

	this.setTheme(names[i]);
console.log(names[i]);

}
				requestMoveToServer({state:statePassed},callback){
					
					let outgoingParams={
						 state:statePassed
						 ,"winner":null
						 ,millisecondTimeSincePageLoad:performance.now()
						 
					};	

					fetch('/sbr/20101211/games/footsies/FootsiesResponder.php',{
							method:'POST',
							headers:{
								'Content-Type':'application/json'
							},
							body:JSON.stringify(outgoingParams)
						})
						.then(async response => {
								const type = response.headers.get('content-type');

								if (type && type.includes('application/json')) {
									return response.json();
								}

								const text = await response.text();
								console.error("Expected JSON but got:");
								console.log(text);
								throw new Error("Server returned HTML instead of JSON");
							})
						.then(data=>{
							// debugger;
							// this.respondToServersResponseBack(data);
							if(callback)callback(data);
						})
						.catch(e=>{
							console.log('Fetch error:', e.message);
							console.error('Fetch error:', e.message);
						});
				}
setTheme(name){

	const theme =
		Minesweeper.themes[name];
	const special=theme?.special;
	if(!theme)
		return;


	Object.values(
		Minesweeper.themes
	).forEach(t=>{

		this.root.classList.remove(
			t.className
		);

	});


	this.root.classList.add(
		theme.className
	);

	document.getElementById('themer-minesweeper')?.remove();
	this.currentTheme=name;
	if(special && special?.callback)special.callback(this);
}
	merge(a,b){

		return structuredClone({

			...a,

			...b,

			theme:{
				...a.theme,
				...(b.theme||{})
			},




		});

	}
		constructor(options={}){

		let temp=null;
		if(Object.hasOwn(options,'onScore')){temp=options.onScore;options.onScore=null;}
		
		this.cfg=this.merge(Minesweeper.defaults,options);
		if(temp!=null)this.cfg.onScore=temp;
		this.root=document.querySelector(this.cfg.selector);

		if(!this.root)
			throw "Minesweeper: selector not found.";

		if(!Minesweeper.cssInjected){

			Minesweeper.injectCSS();
			Minesweeper.cssInjected=true;

		}

		this.pointer={
			x:0,
			y:0,
			lastX:0,
			lastY:0,
			vx:0,
			vy:0,
			down:false
		};

		this.score=0;

		this.combo=0;

		this.lastScoreTime=0;



this.currentTheme = null;







  this.boardState = [];
  this.isGameOver = false;
  this.leftPressed = false;
  this.rightPressed = false;
  this.boardElement = this.root; // document.getElementById('board');
		this.buildDOM(); // Footsies+Minesweeper

		 // this.installInput(); // Footsies

		// this.start(); // Footsies
		
		
		  // Bind single left and right clicks // Minesweeper
  this.boardElement.addEventListener('click', (e) => { // Minesweeper

  // console.log(e.target.classList);
  
	if (this.isGameOver || e.target.classList.contains('cell') === false) return;
	if (e.button === 0) {
	   const r = parseInt(e.target.dataset.row);
	   const c = parseInt(e.target.dataset.col);
	   this.handleClick(r, c);
	}
  // console.log(317);
  });

  this.boardElement.addEventListener('contextmenu', (e) => { // Minesweeper
	if (this.isGameOver || e.target.classList.contains('cell') === false) return;
	const r = parseInt(e.target.dataset.row);
	const c = parseInt(e.target.dataset.col);
	this.handleRightClick(r, c);
  });

  // Start game on load
  this.startGame(); // Minesweeper
  
  // console.log(Minesweeper.ROWS);
	}

buildDOM(){

	// this.root.innerHTML=""; // this is present, but in startGame for restart

	// this.root.classList.add("minesweeper");

	//this.root.style.background=this.cfg.theme.background;
this.setTheme(
	this.cfg.themeName || "bubblegum"
);

this.stage=this.root; // tag.div({to:this.cfg.selector})
}
installInput(){ // Footsies+Minesweeper touch-screen enabler

	const s=this.stage;

	s.style.touchAction="none"; // gesture game like Footsies
s.style.touchAction = "manipulation"; // click game like minesweeper
	s.addEventListener("pointerdown",e=>{

		s.setPointerCapture(e.pointerId);

		this.pointer.down=true;

		this.updatePointer(e);

	});

	s.addEventListener("pointermove",e=>{

		this.updatePointer(e);

	});

	s.addEventListener("pointerup",e=>{

		this.pointer.down=false;

	});

	s.addEventListener("pointercancel",e=>{

		this.pointer.down=false;

	});

}
updatePointer(e){

	const r=this.stage.getBoundingClientRect();

	this.pointer.lastX=this.pointer.x;
	this.pointer.lastY=this.pointer.y;

	this.pointer.x=e.clientX-r.left;
	this.pointer.y=e.clientY-r.top;

	this.pointer.vx=this.pointer.x-this.pointer.lastX;
	this.pointer.vy=this.pointer.y-this.pointer.lastY;

}

start(){ // Footsies
/*
	const tick=()=>{

		this.update();

		requestAnimationFrame(tick);

	};

	tick();
*/
}
startGame() { // Minesweeper
this.root.innerHTML="";
	this.boardState = Array(Minesweeper.ROWS).fill(null).map(() => 
	  Array(Minesweeper.COLS).fill(null).map(() => ({
		isMine: false,
		isRevealed: false,
		isFlagged: false,
		count: 0
	  }))
	);
	this.isGameOver = false;
	this.placeMines();
	this.calculateCounts();
	this.renderBoard();
  }

  placeMines() {
	let minesPlaced = 0;
	while (minesPlaced < Minesweeper.MINES) {
	  const r = Math.floor(Math.random() * Minesweeper.ROWS);
	  const c = Math.floor(Math.random() * Minesweeper.COLS);
	  if (!this.boardState[r][c].isMine) {
		this.boardState[r][c].isMine = true;
		minesPlaced++;
	  }
	}
  }

  calculateCounts() {
	for (let r = 0; r < Minesweeper.ROWS; r++) {
	  for (let c = 0; c < Minesweeper.COLS; c++) {
		if (this.boardState[r][c].isMine) continue;
		
		let count = 0;
		this.getNeighbors(r, c).forEach(([nr, nc]) => {
		  if (this.boardState[nr][nc].isMine) count++;
		});
		this.boardState[r][c].count = count;
	  }
	}
  }

  getNeighbors(r, c) {
	const neighbors = [];
	for (let i = -1; i <= 1; i++) {
	  for (let j = -1; j <= 1; j++) {
		if (i === 0 && j === 0) continue;
		const nr = r + i;
		const nc = c + j;
		if (nr >= 0 && nr < Minesweeper.ROWS && nc >= 0 && nc < Minesweeper.COLS) {
		  neighbors.push([nr, nc]);
		}
	  }
	}
	return neighbors;
  }

  renderBoard() {
	// this.boardElement.innerHTML = ''; // buildDOM from Footsies has this already too
	for (let r = 0; r < Minesweeper.ROWS; r++) {
	  for (let c = 0; c < Minesweeper.COLS; c++) {
		const cell = document.createElement('div');
		cell.classList.add('cell');
		cell.dataset.row = r;
		cell.dataset.col = c;
		
		// Mousedown listeners to track dual-clicks
		cell.addEventListener('mousedown', (e) => this.handleMouseDown(e, r, c));
		cell.addEventListener('mouseup', (e) => this.handleMouseUp(e, r, c));
		cell.addEventListener('contextmenu', (e) => e.preventDefault()); // Prevent right click menu
		
		this.boardElement.appendChild(cell);
	  }
	}
  }

  handleMouseDown(e, r, c) {
  // console.log(485);
	if (this.isGameOver) return;
	if (e.button === 0) this.leftPressed = true;
	if (e.button === 2) this.rightPressed = true;
	
	if (this.leftPressed && this.rightPressed) {
	  this.attemptChord(r, c);
	}
  }

  handleMouseUp(e) {
	if (e.button === 0) this.leftPressed = false;
	if (e.button === 2) this.rightPressed = false;
  }

  handleClick(r, c) {
	// console.log(500);

	if (this.isGameOver || this.boardState[r][c].isRevealed || this.boardState[r][c].isFlagged) return;
	// console.log(503);
	
	this.boardState[r][c].isRevealed = true;
	const cellEl = this.getCellElement(r, c);
	cellEl.classList.add('revealed');
	// console.log(508);
	
	if (this.boardState[r][c].isMine) {
	  this.gameOver(false);
	  return;
	}
	
	if (this.boardState[r][c].count > 0) {
	  cellEl.dataset.count = this.boardState[r][c].count;
	  cellEl.textContent = this.boardState[r][c].count;
	} else {
	  this.getNeighbors(r, c).forEach(([nr, nc]) => {
		this.handleClick(nr, nc);
	  });
	}
	this.checkWin();
  }

  handleRightClick(r, c) {
	if (this.isGameOver || this.boardState[r][c].isRevealed) return;
	
	this.boardState[r][c].isFlagged = !this.boardState[r][c].isFlagged;
	const cellEl = this.getCellElement(r, c);
	cellEl.classList.toggle('flagged');
	cellEl.textContent = this.boardState[r][c].isFlagged ? '' : '';
  }

  attemptChord(r, c) {
	const cell = this.boardState[r][c];
	if (!cell.isRevealed || cell.count === 0) return;
	
	let flagCount = 0;
	const neighbors = this.getNeighbors(r, c);
	
	neighbors.forEach(([nr, nc]) => {
	  if (this.boardState[nr][nc].isFlagged) flagCount++;
	});
	
	if (flagCount === cell.count) {
	  neighbors.forEach(([nr, nc]) => {
		if (!this.boardState[nr][nc].isFlagged && !this.boardState[nr][nc].isRevealed) {
		  this.handleClick(nr, nc);
		}
	  });
	}
  }

  getCellElement(r, c) {
	return this.boardElement.querySelector(`[data-row="${r}"][data-col="${c}"]`);
  }

  gameOver(win) {
	this.isGameOver = true;
	alert(win ? 'You Win!' : 'Game Over! You clicked a mine.');
	// Reveal all mines
	for (let r = 0; r < Minesweeper.ROWS; r++) {
	  for (let c = 0; c < Minesweeper.COLS; c++) {
		if (this.boardState[r][c].isMine) {
		  const el = this.getCellElement(r, c);
		  el.classList.add('mine');
		}
	  }
	}
  }

  checkWin() {
	let unrevealedSafeCells = 0;
	for (let r = 0; r < Minesweeper.ROWS; r++) {
	  for (let c = 0; c < Minesweeper.COLS; c++) {
		if (!this.boardState[r][c].isMine && !this.boardState[r][c].isRevealed) {
		  unrevealedSafeCells++;
		}
	  }
	}
	if (unrevealedSafeCells === 0) this.gameOver(true);
  }


};
