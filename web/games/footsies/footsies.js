//
// footsies.js
//
/* == Footsies - Who Could Do It Better ===============================================================================

		A self-contained JavaScript microgame module for Super Bomb Reversi.

		Gameplay
		--------
		The player controls a foot with the mouse (or touch). While the player's
		foot overlaps the opponent's foot, movement scores points, producing large,
		arcade-style animated score explosions.

		Features
		--------
		• Mouse and touch support.
		• GPU-accelerated CSS animations (transform + opacity only).
		• Giant animated score explosions.
		• Smooth foot movement with velocity-based leaning.
		• Animated opponent foot with autonomous movement.
		• Video game HUD score display.
		• Multiple built-in visual themes, including Tron.
		• Runtime theme switching.
		• Runtime SVG asset swapping.
		• Layered table artwork creating an "under the table" illusion.
		• Designed for multiple simultaneous instances on a single page.
		• All CSS injected automatically by the module.
		• No external dependencies except:
			  /lib/html-extrapolator-001.js
			  Google Fonts
			  SVG assets

		Public API
		----------
			new Footsies(config)

			setTheme(name)
			nextTheme()

			setPlayerAsset(url)
			setOpponentAsset(url)

		Configuration
		-------------
			selector		DOM element or selector
			themeName	   Initial theme
			playerSide	  Initial player side
			onScore()	   Optional score callback
			...etc.

		Design Goals
		------------
		• Fast.
		• Lightweight.
		• Self-contained.
		• Declarative where practical.
		• GPU-friendly.
		• Embeddable.
		• Multiple concurrent game instances.
		• Tournament-ready.

		Part of the Super Bomb Reversi game collection.

	===============================================================================
*/
import { tag, toHtmlString } from '/web-application-plug-ins/html-extrapolator-001.js';
export class Footsies /* (See Who Could Do It Better ) */ {
	/*

		Footsies
		Who Could Do It Better

	*/
	/* How to send moves to server not too often - dirty flag?
		For example, the game can happily score 500 times locally:

		+10
		+11
		+12
		+13
		...

		The server doesn't care about the animation history. It only needs to know:
		{
			score: 1847,
			elapsed: 38.2,
			combo: 6
		}

		Option 1: Flush on game over
		If Footsies is a short game, just keep everything local.
		When the game ends:
		game.finish();
		↓
		POST
		{
			score:1847,
			duration:43.2
		}
		One request.

		Option 2: Heartbeat
		Every few seconds:

		if(scoreChanged){
			send(score);
		}

		Maybe every 2-5 seconds, even if someone scores 500 points in those five seconds, that's still one request.

		Option 3: Dirty flag
		Every score:
		this.score += value;
		this.scoreDirty = true;
		Then your existing game loop already runs every frame.
		Every few seconds:
		if(this.scoreDirty){
			sendScore();
			this.scoreDirty = false;
		}
		
		Game over
		It ends when one player stops doing it for a while...
		Implementation idea:
		No scoring for 5 seconds
		↓
		"Footsies Over"
		Expose three public methods:
		game.start();
		game.stop();
		game.destroy();
		Where:
		start() resumes input and animation.
		stop() pauses them.
		destroy() removes listeners, cancels the animation loop, and cleans up injected DOM owned by that instance.
	*/
	static cssInjected = false;
	static injectCSS(){
		const css = `
			@import url('https://fonts.googleapis.com/css2?family=Sniglet:wght@800&family=Luxurious+Script:wght@400&family=Orbitron:wght@400&family=Black+Ops+One:wght@400&family=Cinzel:wght@700;900&display=swap');
			@import url(./footsies.css);
		`;
		const style=document.createElement("style");
		style.textContent=css;
		document.head.appendChild(style);
	}
	static themes = {
		bubblegum:{
			className:"theme-bubblegum"
		},
		red:{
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
		,tron3:{
			className:"theme-tron3"
		}
		,midnight: {
			background:
				"#090014",
			className:
				"theme-midnight"
		}
	};
	static defaults = {
		width: 500,
		height: 700,
		targetSide: "left",
		theme: {
			background: "rgba(255,80,170,.18)"
		},
		assets: {
			player: "./imgs/cyan-square.svg",
			opponent: "./imgs/yellow-square.svg"
		},
		score: {
			base: 10,
			comboWindow: 400,
			comboIncrement: 1
		},
		explosions: {
			poolSize: 48
		}
		,onScore: null
	};
	nextTheme(){
		const names = Object.keys(Footsies.themes);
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
	constructor(options={}){
		let temp=null;
		if(Object.hasOwn(options,'onScore')){temp=options.onScore;options.onScore=null;}
		this.cfg=this.merge(Footsies.defaults,options);
		if(temp!=null)this.cfg.onScore=temp;
		this.root=document.querySelector(this.cfg.selector);
		if(!this.root) throw "Footsies: selector not found.";
		if(!Footsies.cssInjected){
			Footsies.injectCSS();
			Footsies.cssInjected=true;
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
		this.footRotation = 0;
		this.footScale = 1;
		this.targetPos = {
			x: 120,
			y: 300
		};
		this.targetVel = {
			x: 0.6,
			y: 0.45
		};
		this.currentTheme = null;
		this.buildDOM();
		this.installInput();
		this.start();
	}
	setTheme1(name){
		const theme=this.themes[name];
		if(!theme) return;
		this.currentTheme=name;
		this.root.style.background = theme.background;
		this.root.dataset.theme = name;
	}
	setTheme(name){
		const theme = Footsies.themes[name];
		if(!theme) return;
		Object.values( Footsies.themes ).forEach( t=>{ this.root.classList.remove( t.className ); });
		this.root.classList.add( theme.className );
		this.currentTheme=name;
	}
	merge(a,b){
		return structuredClone({
			...a,
			...b,
			theme:{
				...a.theme,
				...(b.theme||{})
			},
			assets:{
				...a.assets,
				...(b.assets||{})
			},
			score:{
				...a.score,
				...(b.score||{})
			},
			explosions:{
				...a.explosions,
				...(b.explosions||{})
			}
		});
	}
	buildDOM(){
		this.root.innerHTML="";
		this.root.classList.add("footsies");
		//this.root.style.background=this.cfg.theme.background;
		this.setTheme(this.cfg.themeName || "bubblegum");
		tag.div({
				to:this.root,
				class:"footsies-stage"
			}
			,this.stage = tag.div({class:"footsies-playfield"})
			,this.title = tag.div({
					class:"footsies-title",
					to:this.stage
				},
				"Footsies"
			)
			,this.message = tag.div({
					to:this.stage,
					class:"footsies-message"
					,style:`	position:absolute;

								left:50%;
								top:50%;

								transform:
								translate(-50%,-50%);
								z-index:13;
					`
				}
			)
			,this.table = tag.img({
				to:this.stage,
				class:"footsies-table",
				src: 't1.svg' // "/imgs/games/footsies/table.svg"
			})
			,this.tableFront = tag.img({
					to:this.stage,
					class:"footsies-table-front",
					src:"t1-front.svg"
			})
			,this.tagline = tag.div(
					{
						class:"footsies-tagline",
						to:this.stage
					},
					"See Who Can Do It Better"
			),
			this.hud= tag.div({class:"footsies-hud"}),
			this.fx= tag.div({class:"footsies-fx"})
		);
		this.scoreDisplay= tag.div({
				to:this.hud
				,class:"footsies-score"
			},"000000");
		this.target= tag.img({
				to:this.stage
				,class:"footsies-target"
				,src:this.cfg.assets.opponent
			});
		this.player= tag.img({
				to:this.stage
				,class:"footsies-player"
				,src:this.cfg.assets.player
				,draggable:false
			});
		this.createExplosionPool();
	}
	createExplosionPool(){
		this.explosionPool=[];
		for(let i=0;i<this.cfg.explosions.poolSize;i++){
			const el=document.createElement("div");
			el.className="footsies-explosion";
			el.active=false;
			this.fx.appendChild(el);
			this.explosionPool.push(el);
		}
	}
	showMessage1(html){
		console.log(html);
		this.message.innerHTML = html;
	}
	showMessage(data){
		this.message.innerHTML='';
		const panel= tag.div({
					to:this.message,
					class:"footsies-message-panel"
				}
				,tag.div(
					{
						class:"footsies-message-title"
					},
					"🧪 🦠 GAME OVER!! ☠️ ⚡"
				),tag.div(
					{
						class:"footsies-message-line"
					},
					`🩷 You: Player ${data.raw.validator.state.score} ⚡⏱ ${Math.round(data.server.clientTime)} 🏄`
				),tag.div(
					{
						class:"footsies-message-vs"
					},
					"VS."
				),tag.div(
					{
						class:"footsies-message-line"
					},
					`🖤 Adversary: ${data.robot.name} ${data.robot.score} ⚡⏱ ${Math.round(data.server.clientTime)} 🧛`
				),tag.div(
					{
						class:"footsies-message-line footsies-message-delta"
					},
					`Δ ${data.robot.score-data.raw.validator.state.score} ⚡⏱ 0`
				)
			);
	}
	installInput(){
		const s=this.stage;
		s.style.touchAction="none";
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
	start(){
		const tick=()=>{
			this.update();
			requestAnimationFrame(tick);
		};
		tick();
	}
	update1(){
		this.player.style.transform= `translate(${this.pointer.x}px,${this.pointer.y}px)`;
	}
	intersects(a,b){
		return !(
			a.right<b.left||
			a.left>b.right||
			a.bottom<b.top||
			a.top>b.bottom
		);
	}
	touching(){
		return this.intersects(
			this.player.getBoundingClientRect(),
			this.target.getBoundingClientRect()
		);
	}
	directionChanged(){

		const p=this.pointer;

		const ax=p.lastVX??0;
		const ay=p.lastVY??0;

		const bx=p.vx;
		const by=p.vy;

		p.lastVX=bx;
		p.lastVY=by;

		const dot=ax*bx+ay*by;

		return dot<-12;

	}
	update(){
		this.player.style.transform = `translate(${this.pointer.x}px,${this.pointer.y}px)`;
		if( this.touching() && this.directionChanged() ){ this.addScore(); }
		/* Footsies Scoring

		Current behavior: Points are awarded primarily when collision/contact occurs.
		This creates an "impact" mechanic:
				edge crosses target
				collision happens
				points explode

		Design question: Should continuous contact also generate points?

		The original idea was: While touching: successful footsie gestures should score.

		Several possible interpretations exist:

			1. Collision model (CURRENT)
			   -------------------------
			   Contact itself is the event.

			   Pros:
				 - simple
				 - reliable
				 - highly responsive
				 - currently feels good

			   Cons:
				 - continued movement while already touching
				   does not create additional scoring opportunities


			2. Direction reversal model
			   -------------------------
			   A "footsie gesture" is defined as reversing movement
			   while contact is maintained.

			   Example:

				   move right
					   |
				   touch opponent
					   |
				   reverse left
					   |
				   score

			   Existing directionChanged() detects a velocity reversal,
			   but currently behaves as a one-frame event rather than
			   a sustained gameplay state.

			   Needs careful consideration before use.


			3. Continuous movement model
			   --------------------------
			   Movement while touching contributes toward scoring.

			   This requires defining what movement means:

				   distance?
				   speed?
				   time?
				   gestures?

			   Potentially rewarding unwanted behavior.

		The current collision mechanic already produces the intended
			feeling of vigorous, competitive under-the-table footsies.

	===============================================================================

			Collision currently defines the scoring event.

			Possible future enhancement: scoring gestures while contact remains active.

		*/
		/*
		===============================================================================

			Footsies Secondary Scoring Experiment
			-------------------------------------

			Experiment:

				Tested:

					if(this.touching()){
						this.addScore();
					}

			Result: This successfully demonstrated the opposite extreme:
					sustained contact
						|
					repeated score generation
						|
					continuous point dumping

			Conclusion: The mechanic is technically possible.
				A secondary, lower-value scoring system could potentially be built around sustained contact.

				For example:
					collision impact:
						large points
					sustained contact:
						smaller periodic points

			Limitation discovered: The current collision area is intentionally generous.
				Because the hit-area is large, continuous-contact scoring would likely
				reward simply remaining overlapped rather than performing a meaningful
				footsie gesture.

			Decision: Leave current collision-based scoring unchanged.
				The sustained-contact mechanic remains an interesting future
				puzzle-project requiring a more precise definition of:
					- meaningful contact
					- gesture
					- timing
					- movement intent
		*/
		/*
		if(this.touching()){
			this.touchDistance += movementDistance;
			if(this.touchDistance > 15){
				this.addScore();
				this.touchDistance = 0;
			}
		} else { this.touchDistance = 0; }
		*/
		
		const targetSpeed = 1 + this.score * 0.0002;
		/* Idea: make the speed multiplicative instead of additive - so it eventually tops out around 2.5× speed instead of becoming ridiculous after a long session:
		const targetSpeed = 1 + Math.min(this.score/5000,1.5);;
		*/

		this.targetPos.x += this.targetVel.x * targetSpeed;
		this.targetPos.y += this.targetVel.y * targetSpeed;
			
		// Bounce
		const w = this.stage.clientWidth
						,h = this.stage.clientHeight
						,r = 90 // or half your rendered foot size
		;

		if ( this.targetPos.x < r || this.targetPos.x > w - r ) {
		  this.targetVel.x *= -1;
		}

		if ( this.targetPos.y < r || this.targetPos.y > h - r ) {
		  this.targetVel.y *= -1;
			/* Idea: randomize the bounce angle slightly each time it hits a wall.
				Normalize, or don't. The tiny perturbation keeps it from getting stuck in perfectly repeating diagonal paths, so it feels a little less mechanical while still being deterministic enough to play against. It has the same "Pong, but not quite" feel you're after without adding any real complexity.
				this.targetVel.y += (Math.random() - 0.5) * 0.15; 
			*/
		}

		// console.log(this.targetPos.x,this.targetPos.y)
		// this.target.style.background = "red";
		// this.target.style.transform = "translate(300px,300px)";
		// if(isNaN(this.targetPos.x)||isNaN(this.targetPos.y))debugger;
		// console.log(this.targetPos.x,this.targetPos.y);

		this.target.style.transform = `
			translate(${this.targetPos.x}px,${this.targetPos.y}px)
		`;
		/*
			const speed = Math.hypot(
			this.pointer.vx,
			this.pointer.vy
		);
		if (speed > 0.5) { const targetRotation = Math.atan2(
					this.pointer.vy,
					this.pointer.vx
				) * 180 / Math.PI;
			this.footRotation += (targetRotation - this.footRotation) * 0.25;
		}
		const targetScale = 1 + Math.min(speed / 80, 0.18);
		this.footScale += (targetScale - this.footScale) * 0.35;
		if (speed < 0.5) {
			this.footScale += (1 - this.footScale) * 0.15;
		}
		this.player.style.transform = `
			translate(${this.pointer.x}px,${this.pointer.y}px)
			translate(-45px,-45px)
			rotate(${this.footRotation}deg)
			scale(${this.footScale})
		`;
		*/
		const speed = Math.hypot(
			this.pointer.vx,
			this.pointer.vy
		);
		let targetLean = 0;
		if (speed > 0.5) {
			// Lean left/right based on horizontal motion.
			if(false)targetLean = Math.max( -12, Math.min( 12, this.pointer.vx * 0.8 ) );
			targetLean = this.pointer.vx * 2.6;
		}
		this.footRotation += (targetLean - this.footRotation) * 0.18;
		const targetScale = 1 + Math.min(speed / 80, 0.12);
		this.footScale += (targetScale - this.footScale) * 0.25;
		if (speed < 0.5) {
			this.footScale += (1 - this.footScale) * 0.12;
		}
		this.player.style.transform = `
			translate(${this.pointer.x}px,${this.pointer.y}px)
			translate(-45px,-45px)
			rotate(${this.footRotation}deg)
			scale(${this.footScale})
		`;
	}
	setPlayerAsset(src){ this.player.src=src; }
	setOpponentAsset(src){ this.target.src=src; }
	addScore(){
		const now=performance.now();
		if( now - this.lastScoreTime > this.cfg.score.comboWindow ){ this.combo=0; }
		this.combo++;
		this.lastScoreTime=now;
		const value= this.cfg.score.base + this.combo * this.cfg.score.comboIncrement;
		this.score+=value;
		this.scoreDisplay.textContent = String(this.score).padStart(6,"0");
		this.spawnExplosion(
			value,
			this.pointer.x,
			this.pointer.y
		);
		this.dispatchEvent(value);
		this.runScoringCallback(value);
	}
	dispatchEvent(value){
		this.root.dispatchEvent(
			new CustomEvent("footsies-score",{
				detail:{
					score:this.score,
					value:value,
					combo:this.combo
				}
			})
		);
	}
	runScoringCallback(value){
		if (this.cfg.onScore) {
			this.cfg.onScore({
				score: this.score,
				value,
				combo: this.combo,
				game: this
			});
		}
	}
	spawnExplosion1(value,x,y){ console.log("+",value,x,y); }
	spawnExplosion(value,x,y){
		const el=this.explosionPool.find( e=>!e.active );
		if(!el) return
		el.active=true;
		el.textContent="+"+value+"!";
		el.style.left=x+"px";
		el.style.top=y+"px";
		const 	 angle = Math.random()*30-15
					,scale = 8+ Math.random()*6
		;
		el.style.transition="none";
		el.style.transform = `
				translate(-50%,-50%)
				rotate(${angle}deg)
				scale(.1)
		`;
		el.style.opacity = "1";
		requestAnimationFrame(()=>{
			el.style.transition= `
				transform .45s cubic-bezier(.2,1.5,.4,1),
				opacity .45s ease-out
			`;
			el.style.transform = `
				translate(-50%,-50%)
				rotate(${angle*2}deg)
				scale(${scale})
			`;
			el.style.opacity="0";
		});
		setTimeout(()=>{ el.active=false; },500);
	}
}
