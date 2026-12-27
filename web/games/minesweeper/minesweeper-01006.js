/**
To Do: hold mouse button right show affected clears
drag-clicks don't work I noticed, like if you move the mouse at all while clicking it doesn't register as a click
chord-click on a flag bombs you - that's wrong it should do show neighbors I'm pretty sure
*/
'use strict';
import { tag, toHtmlString } from '/web-application-plug-ins/html-extrapolator-001.js';
export class Minesweeper{
	static 	 COLS = 30;
	static 	 ROWS = 16;
	static 	 MINES = 99;
	static cssInjected = false;
	static injectCSS(){
		const 	 css = `
						@import url(./minesweeper-01006.css);
					`/* backtick */
					,style=document.createElement("style")
		;
		style.textContent=css;
		document.head.appendChild(style);
		Minesweeper.cssInjected=true;
	}
	static themes = {
		bubblegum:{
			className:"theme-bubblegum"
		}
		,tron3:{
			className:"theme-tron3"
			,special:{callback:function(theThis){
				// console.log(357);
				// console.log(theThis.root);
				const matrixRain = tag.div({
					class:"minesweeper-matrix-rain"
					,style:`
								position: relative;
								width:100%;
								height: 100%;
						`/* backtick */
				})
				,matrixRainContainer = tag.div({id:'themer-minesweeper'
					,to:theThis.stage
					,class:"minesweeper-matrix-rain"
					,style:`
								position: absolute;
								width:100%;
								height: 100%;
					`/* backtick */
				},matrixRain);
				// console.log(395);
				let matrixTimer;
				function startMatrixRain(){
					// console.log(398);
					stopMatrixRain();
					matrixTimer=setInterval(()=>{
						// console.log(402);
						const d=tag.div({
							to:matrixRain
							,class:"matrix-drop"
						}
						,String.fromCharCode(0x30A0+Math.random()*96|0));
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
			
				// console.log(415);
				const matrixRain = tag.div({id:'themer-minesweeper'
					,to:theThis.stage,
					class:"minesweeper-matrix-rain",style:`
								position: absolute;
								width:100%;
								height: 100%;

								`/* backtick */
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
						const 	 canvas = document.getElementById(canvasId)
									,ctx = canvas.getContext('2d')
						;
						canvas.width = window.innerWidth;
						canvas.height = window.innerHeight;
						const 	 katakana = 'アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズブヅプエェケセテネヘメレヱゲゼデベペオォコソトノホモヨョロヲゴゾドボポヴッン'
									,latin = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
									,nums = '0123456789'
									,alphabet = katakana + latin + nums
									,fontSize = 16
									,columns = canvas.width / fontSize
									,rainDrops = Array.from({ length: columns }).map(() => 1)
									,draw = () => {
										ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
										ctx.fillRect(0, 0, canvas.width, canvas.height);
										ctx.fillStyle = '#0F0';
										ctx.font = fontSize + 'px monospace';
										for (let i = 0; i < rainDrops.length; i++){
											const text = alphabet.charAt(Math.floor(Math.random() * alphabet.length));
											ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);
											if (rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975){
												rainDrops[i] = 0;
											}
											rainDrops[i]++;
										}
									}
						;
						MatrixRainInterval = setInterval(draw, 30);
					};
					MatrixRain('matrix-canvas'); 
				}
			}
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
		console.log(names[i]); //	//	//	//	//	//	//	//	//	//	//	//	//	//	//	//	//	//	//	//	//	//	//	//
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
					if (type && type.includes('application/json')){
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
		const 	 theme = Minesweeper.themes[name]
					,special=theme?.special
		;
		if(!theme)return;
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
		if(!this.root)throw "Minesweeper: selector not found.";
		if(!Minesweeper.cssInjected)Minesweeper.injectCSS();
		this.pointer={
			x:0
			,y:0
			,lastX:0
			,lastY:0
			,vx:0
			,vy:0
			,down:false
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
		
		// Bind single left and right clicks // Minesweeper
		this.boardElement.addEventListener('click', (e) => {
			// console.log(e.target.classList);
			if (this.isGameOver || e.target.classList.contains('cell') === false) return;
			if (e.button === 0){
				 const 	 r = parseInt(e.target.dataset.row)
							,c = parseInt(e.target.dataset.col)
				;
				 this.handleClick(r, c);
			}
			// console.log(317);
		});
		this.boardElement.addEventListener('contextmenu', (e) => {
			if (this.isGameOver || e.target.classList.contains('cell') === false) return;
			const 	 r = parseInt(e.target.dataset.row)
						,c = parseInt(e.target.dataset.col)
			;
			this.handleRightClick(r, c);
		});
		// Start game on load
		this.startGame(); // Minesweeper
		// console.log(Minesweeper.ROWS);
		
	}
	buildDOM(){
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
	startGame(){
		this.root.innerHTML="";
		this.boardState = Array(Minesweeper.ROWS).fill(null).map(() => Array(Minesweeper.COLS).fill(null).map(() => ({
				isMine: false
				,isRevealed: false
				,isFlagged: false
				,count: 0
			}))
		);
		this.isGameOver = false;
		this.placeMines();
		this.calculateCounts();
		this.renderBoard();
		clearInterval(this.timerInterval);
		this.timerInterval = null;
		this.elapsedSeconds = 0;
		this.hasStarted = false;
		this.updateStats();
	}
	placeMines(){
		let minesPlaced = 0;
		while (minesPlaced < Minesweeper.MINES){
			const 	 r = Math.floor(Math.random() * Minesweeper.ROWS)
						,c = Math.floor(Math.random() * Minesweeper.COLS);
			if (!this.boardState[r][c].isMine){
				this.boardState[r][c].isMine = true;
				minesPlaced++;
			}
		}
	}
	calculateCounts(){
		for (let r = 0; r < Minesweeper.ROWS; r++){
			for (let c = 0; c < Minesweeper.COLS; c++){
				if (this.boardState[r][c].isMine) continue;
				let count = 0;
				this.getNeighbors(r, c).forEach(([nr, nc]) => {
					if (this.boardState[nr][nc].isMine) count++;
				});
				this.boardState[r][c].count = count;
			}
		}
	}
	getNeighbors(r, c){
		const neighbors = [];
		for (let i = -1; i <= 1; i++){
			for (let j = -1; j <= 1; j++){
				if (i === 0 && j === 0) continue;
				const 	 nr = r + i
							,nc = c + j
				;
				if (nr >= 0 && nr < Minesweeper.ROWS && nc >= 0 && nc < Minesweeper.COLS){
					neighbors.push([nr, nc]);
				}
			}
		}
		return neighbors;
	}
	renderBoard(){
		// this.boardElement.innerHTML = ''; // buildDOM from Footsies has this already too
		for (let r = 0; r < Minesweeper.ROWS; r++){
			for (let c = 0; c < Minesweeper.COLS; c++){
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
		this.boardElement.addEventListener('mouseup', (e) => {this.clearHighlights();/*console.log(394+'.003 board mouse-up clear');*/} );
		this.boardElement.addEventListener('mouseleave', (e) => {this.clearHighlights();/*console.log(395+'.003 board mouse-leave clear');*/} );
		// window.addEventListener('mouseup', () => {this.clearHighlights();console.log(396+'.002 window mouse-up clear');} );
		// window.addEventListener('mouseleave', () => {this.clearHighlights();console.log(397+'.002 window mouse-leave clear');} );
		this.boardElement.addEventListener('contextmenu', (e) => e.preventDefault());
	}
	handleMouseDown(e, r, c){
		// console.log(485);
		if (this.isGameOver) return;
		if (e.button === 0) this.leftPressed = true;
		if (e.button === 2) this.rightPressed = true;
		if (this.leftPressed && this.rightPressed){
			this.attemptChord(r, c);
		}
	}
	handleMouseUp(e){
		if (e.button === 0) this.leftPressed = false;
		if (e.button === 2) this.rightPressed = false;
		// this.clearHighlights(); // not sufficient here
	}
	handleClick(r, c){
		// console.log(500);
		if (this.isGameOver || this.boardState[r][c].isRevealed || this.boardState[r][c].isFlagged) return;
		this.startTimer();
		// console.log(503);
		this.boardState[r][c].isRevealed = true;
		const cellEl = this.getCellElement(r, c);
		cellEl.classList.add('revealed');
		// console.log(508);
		if (this.boardState[r][c].isMine){
			this.gameOver(false, r, c);
			return;
		}
		if (this.boardState[r][c].count > 0){
			cellEl.dataset.count = this.boardState[r][c].count;
			cellEl.textContent = this.boardState[r][c].count;
		} else {
			this.getNeighbors(r, c).forEach(([nr, nc]) => {
				this.handleClick(nr, nc);
			});
		}
		this.checkWin(r, c);
	}
	handleRightClick(r, c){
		if (this.isGameOver || this.boardState[r][c].isRevealed) return;
		this.boardState[r][c].isFlagged = !this.boardState[r][c].isFlagged;
		const cellEl = this.getCellElement(r, c);
		cellEl.classList.toggle('flagged');
		cellEl.textContent = this.boardState[r][c].isFlagged ? '' : '';
		this.updateStats();
	}
	attemptChord(r, c){
		const cell = this.boardState[r][c];
		if (!cell.isRevealed || cell.count === 0) return;
		let flagCount = 0;
		const neighbors = this.getNeighbors(r, c);
		neighbors.forEach(([nr, nc]) => {
			if (this.boardState[nr][nc].isFlagged) flagCount++;
		});
		if (flagCount === cell.count){
			neighbors.forEach(([nr, nc]) => {
				if (!this.boardState[nr][nc].isFlagged && !this.boardState[nr][nc].isRevealed){
					this.handleClick(nr, nc);
				}
			});
		}
		else this.highlightNeighbors(r, c, true);
	}
	getCellElement(r, c){
		return this.boardElement.querySelector(`[data-row="${r}"][data-col="${c}"]`);
	}
	gameOver(win, r, c){
		this.isGameOver = true;
		this.stopTimer();
		this.updateStats();
		alert(win ? 'You Win!' : 'Game Over! You clicked a mine.');
		// Reveal all mines
		for (let r = 0; r < Minesweeper.ROWS; r++){
			for (let c = 0; c < Minesweeper.COLS; c++){
				if (this.boardState[r][c].isMine){
					const el = this.getCellElement(r, c);
					el.classList.add('mine');
				}
			}
		}
		this.revealAllMines(win ?[-1,-1]:[r,c]); // Marks (r, c) with 💥 and all other unflagged mines with 💣
	}
	revealAllMines([explodedRow = -1, explodedCol = -1]){
		for (let r = 0; r < Minesweeper.ROWS; r++){
			for (let c = 0; c < Minesweeper.COLS; c++){
				const cell = this.boardState[r][c];
				if (cell.isMine && !cell.isFlagged){
					const el = this.boardElement.children[r * Minesweeper.COLS + c];
					el.classList.add('revealed');
					el.textContent = (r === explodedRow && c === explodedCol) ? '💥' : '💣';
				}
			}
		}
	}
	checkWin(r, c){
		let unrevealedSafeCells = 0;
		for (let r = 0; r < Minesweeper.ROWS; r++){
			for (let c = 0; c < Minesweeper.COLS; c++){
				if (!this.boardState[r][c].isMine && !this.boardState[r][c].isRevealed){
					unrevealedSafeCells++;
				}
			}
		}
		if (unrevealedSafeCells === 0) this.gameOver(true, r, c);
	}
	highlightNeighbors(r, c, active){
		const cell = this.boardState[r][c];
		if (!cell || !cell.isRevealed || cell.count === 0) return;

		this.getNeighbors(r, c).forEach(([nr, nc]) => {
			const neighbor = this.boardState[nr][nc];
			if (!neighbor.isRevealed && !neighbor.isFlagged){
				const el = this.boardElement.children[nr * Minesweeper.COLS + nc];
				if (el) el.classList.toggle('chord-highlight', active);
			}
		});
	}
	clearHighlights(){
		this.boardElement.querySelectorAll('.chord-highlight').forEach(el => {
			el.classList.remove('chord-highlight');
		});
	}
	startTimer(){
		if (this.hasStarted) return;
		this.hasStarted = true;
		this.timerInterval = setInterval(() => {
			if (this.isGameOver){
				this.stopTimer();
				return;
			}
			this.elapsedSeconds++;
			this.updateStats();
		}, 1000);
	}
	stopTimer(){
		clearInterval(this.timerInterval);
		this.timerInterval = null;
	}
	updateStats(){
		const statsEl = document.getElementById('minesweeper-game-play-stats');
		if (!statsEl) return;

		let flagged = 0;
		for (let r = 0; r < Minesweeper.ROWS; r++){
			for (let c = 0; c < Minesweeper.COLS; c++){
				if (this.boardState[r][c].isFlagged) flagged++;
			}
		}

		const remaining = Minesweeper.MINES - flagged;
		statsEl.textContent = `💣 ${flagged}/${Minesweeper.MINES} (${remaining} left)  |  ⏱ ${this.elapsedSeconds}s`;
	}
};
