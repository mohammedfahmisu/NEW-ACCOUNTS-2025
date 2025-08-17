// script.js - Enhanced accounting app skeleton
(function(){
  const STORAGE_KEY='enhanced_accounting_v1';
  let store=JSON.parse(localStorage.getItem(STORAGE_KEY)||JSON.stringify({users:[{username:'admin',password:'admin123'}],items:[],suppliers:[],customers:[],purchases:[],sales:[],payments:[]}));

  const loginScreen=document.getElementById('login-screen');
  const mainEl=document.getElementById('main');
  const loginBtn=document.getElementById('loginBtn');
  const logoutBtn=document.getElementById('logout');
  const usernameInput=document.getElementById('username');
  const passwordInput=document.getElementById('password');

  loginBtn.addEventListener('click',()=>{const u=usernameInput.value.trim(),p=passwordInput.value.trim();const found=store.users.find(x=>x.username===u&&x.password===p);if(found){loginScreen.classList.add('hidden');mainEl.classList.remove('hidden');document.getElementById('currentUser').innerText=u;}else alert('بيانات الدخول خاطئة');});
  logoutBtn.addEventListener('click',()=>{mainEl.classList.add('hidden');loginScreen.classList.remove('hidden');usernameInput.value='';passwordInput.value='';});

  document.querySelectorAll('.sidebar button').forEach(b=>b.addEventListener('click',()=>{switchView(b.dataset.view);document.querySelectorAll('.sidebar button').forEach(x=>x.classList.remove('active'));b.classList.add('active');}));
  function switchView(name){document.querySelectorAll('.view').forEach(v=>v.classList.add('hidden'));document.getElementById(name).classList.remove('hidden');}

  // Placeholder: add actual inventory, sales, purchases, payments, reports, statements, users management code
  document.getElementById('resetBtn').addEventListener('click',()=>{if(confirm('هل تريد تصفير الحساب؟ سيتم مسح جميع البيانات')){store={users:[{username:'admin',password:'admin123'}],items:[],suppliers:[],customers:[],purchases:[],sales:[],payments:[]};localStorage.setItem(STORAGE_KEY,JSON.stringify(store));alert('تم تصفير الحساب');}});

  window.store=store;
})();
