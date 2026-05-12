// Bottom-sheet behavior for Discord/email actions
const ACTIONS = document.querySelectorAll('.action-btn');
const bottomSheet = document.getElementById('bottomSheet');
const sheetOverlay = document.getElementById('sheetOverlay');
const sheetContent = document.getElementById('sheetContent');

function openSheet(html){
	sheetContent.innerHTML = html;
	sheetOverlay.classList.add('open');
	bottomSheet.classList.add('open');
	bottomSheet.style.transform = 'translateY(0)';
	bottomSheet.setAttribute('aria-hidden','false');
	sheetOverlay.setAttribute('aria-hidden','false');
}
function closeSheet(){
	// animate sheet quickly down, then hide overlay and reset
	bottomSheet.style.transition = 'transform .18s ease';
	bottomSheet.style.transform = 'translateY(110%)';
	sheetOverlay.classList.remove('open');
	bottomSheet.setAttribute('aria-hidden','true');
	sheetOverlay.setAttribute('aria-hidden','true');
	setTimeout(()=>{
		bottomSheet.classList.remove('open');
		bottomSheet.style.transform = '';
	}, 200);
}

sheetOverlay.addEventListener('click', closeSheet);

// Click handlers
ACTIONS.forEach(btn => btn.addEventListener('click', (e)=>{
	const type = btn.dataset.type;
	if(type === 'discord'){
		openSheet(`<div class="sheet-title">Discord</div><div class="sheet-line">Benutzer: <strong>rapharari_75841</strong></div><button class="copy-btn" data-copy="rapharari_75841">Kopieren</button>`);
	} else if(type === 'email'){
		openSheet(`<div class="sheet-title">E‑Mail</div><div class="sheet-line">E‑Mail: <strong>raphasup7@gmail.com</strong></div><a class="copy-btn" href="mailto:raphasup7@gmail.com">E‑Mail schreiben</a>`);
	}
}));

// Copy handler
document.addEventListener('click', (e)=>{
	const copyBtn = e.target.closest('[data-copy]');
	if(!copyBtn) return;
	const value = copyBtn.getAttribute('data-copy');
	navigator.clipboard && navigator.clipboard.writeText(value).then(()=>{
		copyBtn.textContent = 'Kopiert ✓';
		setTimeout(()=> copyBtn.textContent = 'Kopieren', 1500);
	}).catch(()=>{ alert('Kopieren nicht möglich'); });
});

// Swipe / drag to close (pointer events) — attach to handle for better scroll behavior
const sheetHandle = document.querySelector('.sheet-handle');
const sheetClose = document.getElementById('sheetClose');
let startY = 0, currentY = 0, dragging = false;
function onPointerDown(e){
	dragging = true;
	startY = (e.clientY || (e.touches && e.touches[0].clientY) || 0);
	bottomSheet.style.transition = 'none';
}
function onPointerMove(e){
	if(!dragging) return;
	currentY = (e.clientY || (e.touches && e.touches[0].clientY) || startY);
	const delta = Math.max(0, currentY - startY);
	bottomSheet.style.transform = `translateY(${delta}px)`;
}
function onPointerUp(e){
	if(!dragging) return; dragging = false;
	bottomSheet.style.transition = '';
	const delta = (currentY - startY);
	if(delta > 120){ closeSheet(); bottomSheet.style.transform=''; }
	else { bottomSheet.style.transform='translateY(0)'; }
}

if(sheetHandle){
	sheetHandle.addEventListener('pointerdown', onPointerDown);
	window.addEventListener('pointermove', onPointerMove);
	window.addEventListener('pointerup', onPointerUp);
	// touch fallback
	sheetHandle.addEventListener('touchstart', onPointerDown, {passive:true});
	window.addEventListener('touchmove', onPointerMove, {passive:true});
	window.addEventListener('touchend', onPointerUp);
}

if(sheetClose){
	// prevent the close button from starting a drag
	sheetClose.addEventListener('pointerdown', (e)=> e.stopPropagation());
	sheetClose.addEventListener('touchstart', (e)=> e.stopPropagation(), {passive:true});
	sheetClose.addEventListener('click', closeSheet);
}

console.log('Discord-style actions initialized');

// Fiverr bar close handler
const fiverrClose = document.getElementById('fiverrClose');
const fiverrBar = document.getElementById('fiverrBar');
if(fiverrClose && fiverrBar){
	fiverrClose.addEventListener('click', ()=>{
		fiverrBar.style.display = 'none';
	});
}
