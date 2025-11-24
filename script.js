const helpBtn=document.getElementById('helpStudents');
const myIDBtn=document.getElementById('myID');
const emergencyBtn=document.getElementById('emergency');
const modal=document.getElementById('modal');
const modalBody=document.getElementById('modalBody');
const modalClose=document.getElementById('modalClose');
const callCenterBtn=document.getElementById('callCenterBtn');
const phoneReveal=document.getElementById('phoneReveal');


function showModal(html){modalBody.innerHTML=html;modal.setAttribute('aria-hidden','false');}
function closeModal(){modal.setAttribute('aria-hidden','true');}


helpBtn.addEventListener('click',()=>{
showModal(`
<h2>Masofaviy studentlarga yordam</h2>
<p>O'quv materiallari va maslahatlar bu yerda.</p>
<p><button class="fancy-btn" onclick="closeModal()">Yopish</button></p>
`);
});


myIDBtn.addEventListener('click',()=>{
showModal(`
<h2>myID</h2>
<p>Profil ma'lumotlari bo'limi.</p>
<p><button class="fancy-btn" onclick="closeModal()">Yopish</button></p>
`);
});


emergencyBtn.addEventListener('click',()=>{
showModal(`
<h2 style="color:#ffb4b4">Favqulodda yordam</h2>