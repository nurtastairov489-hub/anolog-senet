const defaults = {
  computers:[
    {id:1,name:"Bootcamp-01",group:"Bootcamp",row:"BOOTCAMP",seat:1,spec:"RTX 4060 / 144Hz",status:"busy"},
    {id:2,name:"Bootcamp-02",group:"Bootcamp",row:"BOOTCAMP",seat:2,spec:"RTX 4070 / 240Hz",status:"free"},
    {id:3,name:"Bootcamp-03",group:"Bootcamp",row:"BOOTCAMP",seat:3,spec:"RTX 4060 / 144Hz",status:"busy"},
    {id:4,name:"Bootcamp-04",group:"Bootcamp",row:"BOOTCAMP",seat:4,spec:"RTX 4070 / 240Hz",status:"free"},
    {id:5,name:"Bootcamp-05",group:"Bootcamp",row:"BOOTCAMP",seat:5,spec:"RTX 4060 / 144Hz",status:"free"},
    {id:6,name:"Squad-01",group:"Squad",row:"SQUAD",seat:1,spec:"RTX 4070 / 240Hz",status:"free"},
    {id:7,name:"Squad-02",group:"Squad",row:"SQUAD",seat:2,spec:"RTX 4060 / 144Hz",status:"free"},
    {id:8,name:"Squad-03",group:"Squad",row:"SQUAD",seat:3,spec:"RTX 4070 / 240Hz",status:"free"},
    {id:9,name:"Squad-04",group:"Squad",row:"SQUAD",seat:4,spec:"RTX 4060 / 144Hz",status:"free"},
    {id:10,name:"Trio-01",group:"Trio",row:"TRIO",seat:1,spec:"RTX 4070 / 240Hz",status:"free"},
    {id:11,name:"Trio-02",group:"Trio",row:"TRIO",seat:2,spec:"RTX 4060 / 144Hz",status:"free"},
    {id:12,name:"Trio-03",group:"Trio",row:"TRIO",seat:3,spec:"RTX 4070 / 240Hz",status:"free"},
    {id:13,name:"Duo-01",group:"Duo",row:"DUO",seat:1,spec:"RTX 4060 / 144Hz",status:"free"},
    {id:14,name:"Duo-02",group:"Duo",row:"DUO",seat:2,spec:"RTX 4070 / 240Hz",status:"free"},
    {id:15,name:"Solo-01",group:"Solo",row:"SOLO",seat:1,spec:"RTX 4060 / 144Hz",status:"free"}
  ],
  clients:[
    {id:1,name:"Алихан",phone:"+7 777 123 45 67",points:120,visits:5},
    {id:2,name:"Данияр",phone:"+7 701 234 56 78",points:40,visits:2},
    {id:3,name:"Арман",phone:"+7 707 345 67 89",points:350,visits:12}
  ],
  bookings:[
    {id:1,client:"Алихан",pc:"PC-01",time:"14:00",duration:2,status:"Активна",startedAt:Date.now()-35*60000,endAt:Date.now()+85*60000,tariff:"Стандарт"},
    {id:2,client:"Данияр",pc:"PC-03",time:"15:30",duration:1,status:"Активна",startedAt:Date.now()-10*60000,endAt:Date.now()+50*60000,tariff:"Стандарт"}
  ],
  payments:[
    {id:1,client:"Алихан",amount:2000,date:today(),source:"Игровая сессия"},
    {id:2,client:"Данияр",amount:3000,date:today(),source:"Игровая сессия"}
  ],
  tariffs:[
    {id:1,name:"1 час",hours:1,price:500,description:"Стандартный тариф"},
    {id:2,name:"3 часа",hours:3,price:1300,description:"Выгодный пакет"},
    {id:3,name:"5 часов",hours:5,price:2000,description:"Максимум игры"},
    {id:4,name:"Ночной",hours:8,price:2500,description:"Ночная игровая сессия"}
  ],
  products:[
    {id:1,name:"Coca-Cola 0.5л",price:500,stock:25,sold:0,category:"Напитки",emoji:"🥤",image:"assets/coca-cola.jpg"},
    {id:2,name:"Monster 0.5л",price:800,stock:18,sold:0,category:"Энергетики",emoji:"🥤",image:"assets/monster.jpg"},
    {id:3,name:"Red Bull 0.25л",price:600,stock:22,sold:0,category:"Энергетики",emoji:"🥤",image:"assets/red-bull.jpg"},
    {id:4,name:"Вода 0.5л",price:300,stock:30,sold:0,category:"Напитки",emoji:"💧",image:"assets/water.jpg"},
    {id:5,name:"Чипсы Lay's",price:400,stock:20,sold:0,category:"Еда",emoji:"🍟",image:"assets/chips.jpg"},
    {id:6,name:"Бургер",price:1200,stock:12,sold:0,category:"Еда",emoji:"🍔",image:"assets/burger.jpg"},
    {id:7,name:"Хот-дог",price:900,stock:15,sold:0,category:"Еда",emoji:"🌭",image:"assets/hotdog.jpg"},
    {id:8,name:"Игровые наушники",price:5000,stock:8,sold:0,category:"Аксессуары",emoji:"🎧",image:"assets/headphones.jpg"},
    {id:9,name:"Игровая мышь",price:4000,stock:10,sold:0,category:"Аксессуары",emoji:"🖱️",image:"assets/gaming-mouse.jpg"},
    {id:10,name:"Клавиатура",price:6000,stock:7,sold:0,category:"Аксессуары",emoji:"⌨️",image:"assets/keyboard.jpg"},
    {id:11,name:"Батончик Snickers",price:300,stock:15,sold:0,category:"Еда",emoji:"🍫",image:"assets/snickers.jpg"},
    {id:12,name:"Лапша быстрого приготовления",price:500,stock:18,sold:0,category:"Еда",emoji:"🍜",image:"assets/noodles.jpg"}
  ],
  notifications:[],
  settings:{adminName:"Администратор",clubName:"ALT CYBER CLUB",pin:"",hourPrice:500}
};

function today(){return new Date().toLocaleDateString("en-CA");}
function clone(value){return JSON.parse(JSON.stringify(value));}
function loadData(){
  try{
    const saved=JSON.parse(localStorage.getItem("altCyberData")||"null");
    if(!saved)return clone(defaults);
    const data={...clone(defaults),...saved};
    Object.keys(defaults).forEach(key=>{if(Array.isArray(defaults[key])&&!Array.isArray(data[key]))data[key]=clone(defaults[key]);});
    data.settings={...defaults.settings,...(data.settings||{})};
    data.clients.forEach(c=>{if(typeof c.points!=="number")c.points=0;if(typeof c.visits!=="number")c.visits=0;});
    data.bookings.forEach(b=>{if(!b.duration)b.duration=1;if(!b.tariff)b.tariff="Стандарт";});
    // Миграция старого демо-зала из 6 ПК на новую схему из 15 мест.
    if(data.computers.length===6 && data.computers.every(pc=>/^PC-0[1-6]$/.test(pc.name))){
      const old=data.computers;
      data.computers=clone(defaults.computers).map((pc,i)=>({...pc,status:i<old.length?old[i].status:"free",spec:i<old.length?old[i].spec:pc.spec}));
    }
    data.computers.forEach((pc,i)=>{if(!pc.row)pc.row=String.fromCharCode(65+Math.floor(i/3));if(!pc.seat)pc.seat=(i%3)+1;if(!pc.group)pc.group=pc.row;});
    const legacyImages={"Энергетик":"assets/monster.jpg","Вода":"assets/water.jpg","Чипсы":"assets/chips.jpg","Шоколад":"assets/snickers.jpg"};
    data.products.forEach(p=>{if(!p.image&&legacyImages[p.name])p.image=legacyImages[p.name];if(!p.category)p.category="Другое";});
    return data;
  }catch{return clone(defaults);}
}
let db=loadData();
const titles={dashboard:"Панель управления",computers:"Игровые компьютеры",clients:"База клиентов",bookings:"Бронирование",payments:"Финансовые операции",tariffs:"Игровые тарифы",shop:"Магазин клуба",analytics:"Статистика и аналитика",settings:"Настройки администратора"};
const statusLabels={free:"Свободен",busy:"Занят",maintenance:"На ремонте"};
let supabaseClient=null;
let currentUser=null;
let cloudSaveQueue=Promise.resolve();
let cloudReady=false;
function save(shouldRender=true){
  try{localStorage.setItem("altCyberData",JSON.stringify(db));}catch{toast("Не удалось сохранить данные: память браузера заполнена","error");}
  if(cloudReady&&currentUser&&supabaseClient){
    const snapshot=clone(db);
    cloudSaveQueue=cloudSaveQueue.then(async()=>{
      const {error}=await supabaseClient.from("club_state").upsert({user_id:currentUser.id,data:snapshot,updated_at:new Date().toISOString()},{onConflict:"user_id"});
      if(error){console.error("Supabase save error:",error);toast("Ошибка облачного сохранения: "+error.message,"error");}
    }).catch(error=>{console.error(error);toast("Не удалось сохранить данные в облако","error");});
  }
  if(shouldRender)render();
}
function escapeHTML(value){return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function nextId(items){return items.length?Math.max(...items.map(x=>Number(x.id)||0))+1:1;}
function money(value){return Number(value||0).toLocaleString("ru-RU")+" ₸";}
function toast(message,type="success"){const el=document.createElement("div");el.className=`toast ${type}`;el.textContent=message;document.getElementById("toast-container").append(el);setTimeout(()=>el.remove(),3200);}
function notify(message){db.notifications.unshift({id:nextId(db.notifications),message,date:new Date().toLocaleTimeString("ru-RU",{hour:"2-digit",minute:"2-digit"}),read:false});db.notifications=db.notifications.slice(0,30);save(false);updateNotificationCount();}
function updateNotificationCount(){const count=db.notifications.filter(n=>!n.read).length;const el=document.getElementById("notification-count");if(el)el.textContent=count;}
function showNotifications(){const unread=db.notifications.filter(n=>!n.read);const list=db.notifications.slice(0,10);alert(list.length?list.map(n=>`${n.read?"":"● "}${n.date} — ${n.message}`).join("\n"):"Уведомлений пока нет");db.notifications.forEach(n=>n.read=true);save(false);updateNotificationCount();}
function navigate(page){document.querySelectorAll(".nav-btn").forEach(b=>b.classList.toggle("active",b.dataset.page===page));document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===page));document.getElementById("page-title").textContent=titles[page]||"ALT CYBER";render();}
document.querySelectorAll(".nav-btn").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.page)));

function pcCard(pc){return `<div class="pc-card"><div class="pc-top"><span class="pc-icon">🖥️</span><span class="status ${pc.status}">${statusLabels[pc.status]||"Неизвестно"}</span></div><h3>${escapeHTML(pc.name)}</h3><p>${escapeHTML(pc.group||"Игровая зона")} · ${escapeHTML(pc.spec)}</p><div class="button-row"><button class="action-btn" onclick="changePcStatus(${pc.id})">Статус</button><button class="action-btn" onclick="deleteComputer(${pc.id})">Удалить</button></div></div>`;}
function changePcStatus(id){const pc=db.computers.find(x=>x.id===id);if(!pc)return;const choice=prompt("Выберите статус:\n1. Свободен\n2. Занят\n3. На ремонте",String(["free","busy","maintenance"].indexOf(pc.status)+1));if(choice===null)return;const status=["free","busy","maintenance"][Number(choice)-1];if(!status)return alert("Неверный номер статуса");if(status!=="free"&&db.bookings.some(b=>b.pc===pc.name&&b.status==="Активна")&&status==="maintenance")return alert("Сначала завершите активную игровую сессию");pc.status=status;notify(`${pc.name}: статус изменён на «${statusLabels[status]}»`);save();}
function addComputer(){const name=prompt("Название компьютера:");if(!name?.trim())return;if(db.computers.some(p=>p.name.toLowerCase()===name.trim().toLowerCase()))return alert("Такой компьютер уже существует");const spec=prompt("Характеристики:","RTX 4060 / 144Hz");if(spec===null)return;const zones=["BOOTCAMP","SQUAD","TRIO","DUO","SOLO"];const row=(prompt("Код зоны: BOOTCAMP, SQUAD, TRIO, DUO или SOLO", "BOOTCAMP")||"").trim().toUpperCase();if(!zones.includes(row))return alert("Неизвестная зона");const seat=db.computers.filter(p=>p.row===row).reduce((m,p)=>Math.max(m,Number(p.seat)||0),0)+1;const group=({BOOTCAMP:"Bootcamp",SQUAD:"Squad",TRIO:"Trio",DUO:"Duo",SOLO:"Solo"})[row];db.computers.push({id:nextId(db.computers),name:name.trim(),group,spec:spec.trim(),status:"free",row,seat});notify(`Добавлен компьютер ${name.trim()} в зону ${group}`);save();}
function deleteComputer(id){const pc=db.computers.find(x=>x.id===id);if(!pc)return;if(db.bookings.some(b=>b.pc===pc.name&&b.status==="Активна"))return alert("Сначала завершите активную сессию этого компьютера");if(!confirm(`Удалить ${pc.name}?`))return;db.computers=db.computers.filter(x=>x.id!==id);save();}

function renderClients(filter=""){const tbody=document.getElementById("clients-table");if(!tbody)return;const q=filter.toLowerCase();const list=db.clients.filter(c=>c.name.toLowerCase().includes(q)||c.phone.toLowerCase().includes(q));tbody.innerHTML=list.length?list.map(c=>`<tr><td>#${c.id}</td><td><b>${escapeHTML(c.name)}</b></td><td>${escapeHTML(c.phone)}</td><td><span class="vip-badge ${c.points>=300?"vip":"member"}">${c.points>=300?"★ VIP":"Обычный"}</span></td><td>${c.points||0} баллов</td><td><button class="action-btn" onclick="addBonus(${c.id})">+ Бонус</button> <button class="action-btn" onclick="deleteClient(${c.id})">Удалить</button></td></tr>`).join(""):`<tr><td colspan="6" class="empty">Клиенты не найдены</td></tr>`;}
function addClient(){const name=prompt("Имя клиента:");if(!name?.trim())return;const phone=prompt("Номер телефона:");if(!phone?.trim())return;db.clients.push({id:nextId(db.clients),name:name.trim(),phone:phone.trim(),points:0,visits:0});notify(`Добавлен клиент ${name.trim()}`);save();}
function deleteClient(id){const c=db.clients.find(x=>x.id===id);if(!c)return;if(db.bookings.some(b=>b.client===c.name&&b.status==="Активна"))return alert("Нельзя удалить клиента с активной сессией");if(!confirm("Удалить клиента?"))return;db.clients=db.clients.filter(x=>x.id!==id);save();}
function addBonus(id){const c=db.clients.find(x=>x.id===id);if(!c)return;const points=Number(prompt("Сколько бонусных баллов начислить?","50"));if(!Number.isInteger(points)||points<=0)return alert("Введите положительное целое число");c.points=(c.points||0)+points;notify(`${c.name}: начислено ${points} бонусов`);save();}
document.getElementById("client-search").addEventListener("input",e=>renderClients(e.target.value));

function renderBookings(){const tbody=document.getElementById("bookings-table");if(!tbody)return;tbody.innerHTML=db.bookings.length?[...db.bookings].sort((a,b)=>(a.time||"").localeCompare(b.time||"")).map(b=>`<tr><td>#${b.id}</td><td>${escapeHTML(b.client)}</td><td>${escapeHTML(b.pc)}</td><td>${escapeHTML(b.time)} · ${b.duration} ч.</td><td><span class="status ${b.status==="Активна"?"busy":"free"}">${escapeHTML(b.status)}</span></td><td>${b.status==="Активна"?`<button class="action-btn" onclick="finishBooking(${b.id})">Завершить</button>`:"—"}</td></tr>`).join(""):`<tr><td colspan="6" class="empty">Бронирований пока нет</td></tr>`;renderSchedule();}
function addBooking(){const clients=db.clients;if(!clients.length)return alert("Сначала добавьте клиента");const free=db.computers.filter(c=>c.status==="free");if(!free.length)return alert("Нет свободных компьютеров");const cChoice=prompt("Выберите клиента:\n"+clients.map((c,i)=>`${i+1}. ${c.name}`).join("\n"));if(cChoice===null)return;const client=clients[Number(cChoice)-1];if(!client)return alert("Неверный клиент");const pcChoice=prompt("Выберите компьютер:\n"+free.map((p,i)=>`${i+1}. ${p.name}`).join("\n"));if(pcChoice===null)return;const pc=free[Number(pcChoice)-1];if(!pc)return alert("Неверный компьютер");const tariffChoice=prompt("Выберите тариф:\n"+db.tariffs.map((t,i)=>`${i+1}. ${t.name} — ${money(t.price)}`).join("\n"),"1");if(tariffChoice===null)return;const tariff=db.tariffs[Number(tariffChoice)-1];if(!tariff)return alert("Неверный тариф");const time=prompt("Время начала (ЧЧ:ММ):",new Date().toLocaleTimeString("ru-RU",{hour:"2-digit",minute:"2-digit"}));if(!time||!/^([01]\d|2[0-3]):[0-5]\d$/.test(time))return alert("Укажите корректное время ЧЧ:ММ");const now=new Date();const [hh,mm]=time.split(":").map(Number);const start=new Date(now.getFullYear(),now.getMonth(),now.getDate(),hh,mm).getTime();const end=start+tariff.hours*3600000;if(db.bookings.some(b=>b.pc===pc.name&&b.status==="Активна"&&b.endAt>start))return alert("Этот компьютер уже занят в выбранное время");const booking={id:nextId(db.bookings),client:client.name,pc:pc.name,time,duration:tariff.hours,status:"Активна",startedAt:start,endAt:end,tariff:tariff.name};db.bookings.push(booking);pc.status="busy";client.visits=(client.visits||0)+1;client.points=(client.points||0)+Math.floor(tariff.price/100);db.payments.push({id:nextId(db.payments),client:client.name,amount:tariff.price,date:today(),source:"Игровая сессия"});notify(`Новая сессия: ${client.name} · ${pc.name}`);save();}
function finishBooking(id){const b=db.bookings.find(x=>x.id===id);if(!b||b.status!=="Активна")return;if(!confirm("Завершить игровую сессию?"))return;b.status="Завершена";b.finishedAt=Date.now();const pc=db.computers.find(p=>p.name===b.pc);if(pc&&pc.status==="busy")pc.status="free";notify(`Сессия ${b.client} на ${b.pc} завершена`);save();}
function renderSchedule(){const grid=document.getElementById("schedule-grid");if(!grid)return;document.getElementById("schedule-date").textContent=new Date().toLocaleDateString("ru-RU");grid.innerHTML=db.computers.map(pc=>{const items=db.bookings.filter(b=>b.pc===pc.name&&b.status==="Активна");return `<div class="schedule-row"><b>${escapeHTML(pc.name)}</b><div>${items.length?items.map(b=>`<span class="schedule-chip">${escapeHTML(b.time)} · ${escapeHTML(b.client)} (${b.duration}ч)</span>`).join(""):`<span class="muted">Нет активных броней</span>`}</div></div>`;}).join("")||'<div class="empty">Добавьте компьютеры, чтобы увидеть расписание</div>';}

function renderPayments(){const tbody=document.getElementById("payments-table");if(!tbody)return;tbody.innerHTML=db.payments.length?[...db.payments].reverse().map(p=>`<tr><td>#${p.id}</td><td>${escapeHTML(p.client)}</td><td><b>${money(p.amount)}</b></td><td>${escapeHTML(p.date)}</td><td>${escapeHTML(p.source||"Платёж")}</td></tr>`).join(""):`<tr><td colspan="5" class="empty">Платежей пока нет</td></tr>`;}
function addPayment(){if(!db.clients.length)return alert("Сначала добавьте клиента");const choice=prompt("Выберите клиента:\n"+db.clients.map((c,i)=>`${i+1}. ${c.name}`).join("\n"));if(choice===null)return;const client=db.clients[Number(choice)-1];if(!client)return alert("Неверный клиент");const amount=Number(prompt("Сумма платежа в тенге:"));if(!Number.isFinite(amount)||amount<=0)return alert("Введите корректную сумму");db.payments.push({id:nextId(db.payments),client:client.name,amount,date:today(),source:"Ручной платёж"});notify(`Платёж ${money(amount)} от ${client.name}`);save();}

function renderTariffs(){const el=document.getElementById("tariff-list");if(!el)return;el.innerHTML=db.tariffs.map(t=>`<div class="tariff-card"><span class="tag">ALT CYBER</span><h3>${escapeHTML(t.name)}</h3><div class="tariff-price">${money(t.price)}</div><p>${t.hours} ${t.hours===1?"час":"часов"} · ${escapeHTML(t.description||"Игровой тариф")}</p><div class="button-row"><button class="action-btn" onclick="editTariff(${t.id})">Изменить</button><button class="action-btn" onclick="deleteTariff(${t.id})">Удалить</button></div></div>`).join("")||'<div class="empty">Тарифов пока нет</div>';}
function addTariff(){const name=prompt("Название тарифа:");if(!name?.trim())return;const hours=Number(prompt("Длительность в часах:","1"));const price=Number(prompt("Цена в тенге:","500"));if(!Number.isFinite(hours)||hours<=0||!Number.isFinite(price)||price<0)return alert("Проверьте длительность и цену");const description=prompt("Описание:","Игровой тариф")||"";db.tariffs.push({id:nextId(db.tariffs),name:name.trim(),hours,price,description});save();}
function editTariff(id){const t=db.tariffs.find(x=>x.id===id);if(!t)return;const price=prompt("Новая цена:",String(t.price));if(price===null)return;if(!Number.isFinite(Number(price))||Number(price)<0)return alert("Некорректная цена");t.price=Number(price);save();}
function deleteTariff(id){if(!confirm("Удалить тариф?"))return;db.tariffs=db.tariffs.filter(t=>t.id!==id);save();}

function renderShop(){const list=document.getElementById("shop-list");if(!list)return;document.getElementById("shop-products-count").textContent=db.products.length;document.getElementById("shop-sales-total").textContent=money(db.payments.filter(p=>p.source==="Магазин").reduce((s,p)=>s+p.amount,0));document.getElementById("shop-low-stock").textContent=db.products.filter(p=>p.stock<=5).length;list.innerHTML=db.products.map(p=>`<div class="product-card"><div class="product-photo">${p.image?`<img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.name)}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='grid'">`:''}<div class="product-photo-fallback" style="display:${p.image?'none':'grid'}">${escapeHTML(p.emoji||"📦")}</div><span class="product-category">${escapeHTML(p.category||"Другое")}</span></div><div class="product-info"><h3>${escapeHTML(p.name)}</h3><b class="product-price">${money(p.price)}</b><p class="product-stock ${p.stock<=5?'low-stock':''}">${p.stock>0?`В наличии: ${p.stock}`:"Нет в наличии"} · Продано: ${p.sold||0}</p><div class="button-row product-actions"><button class="primary-btn" ${p.stock<=0?"disabled":""} onclick="sellProduct(${p.id})">Продать</button><button class="action-btn" onclick="editProduct(${p.id})">Изменить</button><label class="photo-upload-btn" title="Загрузить фото">📷<input type="file" accept="image/*" onchange="handleProductImage(event,${p.id})"></label></div></div></div>`).join("")||'<div class="empty">Товаров пока нет</div>';}
function addProduct(){const name=prompt("Название товара:");if(!name?.trim())return;const price=Number(prompt("Цена в тенге:","500"));const stock=Number(prompt("Количество на складе:","10"));if(!Number.isFinite(price)||price<0||!Number.isInteger(stock)||stock<0)return alert("Проверьте цену и количество");const category=prompt("Категория товара (Напитки / Еда / Аксессуары / Другое):","Другое")||"Другое";db.products.push({id:nextId(db.products),name:name.trim(),price,stock,sold:0,category:category.trim(),emoji:"📦",image:""});save();toast("Товар добавлен. Можно загрузить его фото кнопкой 📷");}
function handleProductImage(event,id){const file=event.target.files&&event.target.files[0];if(!file)return;if(!file.type.startsWith("image/")){alert("Выберите файл изображения");event.target.value="";return;}const reader=new FileReader();reader.onload=()=>{const img=new Image();img.onload=()=>{const canvas=document.createElement("canvas");const scale=Math.min(1,900/Math.max(img.width,img.height));canvas.width=Math.round(img.width*scale);canvas.height=Math.round(img.height*scale);canvas.getContext("2d").drawImage(img,0,0,canvas.width,canvas.height);const product=db.products.find(p=>p.id===id);if(!product)return;product.image=canvas.toDataURL("image/jpeg",0.8);try{save();toast("Фото товара обновлено");}catch{toast("Не удалось сохранить фото. Выберите изображение меньшего размера.","error");}};img.onerror=()=>alert("Не удалось открыть изображение");img.src=reader.result;};reader.readAsDataURL(file);event.target.value="";}
function sellProduct(id){const p=db.products.find(x=>x.id===id);if(!p||p.stock<=0)return alert("Товар закончился");const count=Number(prompt(`Количество товара «${p.name}»:`,"1"));if(!Number.isInteger(count)||count<=0||count>p.stock)return alert("Недостаточно товара на складе");p.stock-=count;p.sold=(p.sold||0)+count;db.payments.push({id:nextId(db.payments),client:"Розничная продажа",amount:p.price*count,date:today(),source:"Магазин"});notify(`Продажа: ${p.name} × ${count}`);save();}
function editProduct(id){const p=db.products.find(x=>x.id===id);if(!p)return;const price=prompt("Новая цена:",String(p.price));if(price===null)return;const stock=prompt("Новое количество на складе:",String(p.stock));if(stock===null)return;if(!Number.isFinite(Number(price))||Number(price)<0||!Number.isInteger(Number(stock))||Number(stock)<0)return alert("Некорректные значения");p.price=Number(price);p.stock=Number(stock);save();}

function renderAnalytics(){const payments=db.payments;const income=payments.reduce((s,p)=>s+Number(p.amount),0);const month=new Date().toLocaleDateString("en-CA").slice(0,7);document.getElementById("today-income").textContent=money(payments.filter(p=>p.date===today()).reduce((s,p)=>s+p.amount,0));document.getElementById("month-income").textContent=money(payments.filter(p=>String(p.date).startsWith(month)).reduce((s,p)=>s+p.amount,0));document.getElementById("finished-sessions").textContent=db.bookings.filter(b=>b.status==="Завершена").length;document.getElementById("vip-clients").textContent=db.clients.filter(c=>(c.points||0)>=300).length;
 const days=Array.from({length:7},(_,i)=>{const d=new Date();d.setDate(d.getDate()-(6-i));const key=d.toLocaleDateString("en-CA");return{key,label:d.toLocaleDateString("ru-RU",{weekday:"short"}),value:payments.filter(p=>p.date===key).reduce((s,p)=>s+p.amount,0)};});const max=Math.max(1,...days.map(d=>d.value));document.getElementById("income-chart").innerHTML=days.map(d=>`<div class="chart-col"><span class="chart-value">${d.value?money(d.value):"—"}</span><div class="chart-track"><div class="chart-bar" style="height:${Math.max(4,d.value/max*100)}%"></div></div><small>${d.label}</small></div>`).join("");document.getElementById("pc-analytics").innerHTML=db.computers.map(pc=>`<div class="metric-row"><span>${escapeHTML(pc.name)}</span><span class="status ${pc.status}">${statusLabels[pc.status]}</span></div>`).join("")||'<p class="empty">Нет компьютеров</p>';const top=[...db.products].sort((a,b)=>(b.sold||0)-(a.sold||0)).slice(0,5);document.getElementById("top-products").innerHTML=top.map(p=>`<div class="metric-row"><span>${escapeHTML(p.name)}</span><b>${p.sold||0} шт.</b></div>`).join("")||'<p class="empty">Нет продаж</p>';}

function renderDashboard(){document.getElementById("total-pcs").textContent=db.computers.length;document.getElementById("free-pcs").textContent=db.computers.filter(p=>p.status==="free").length;document.getElementById("total-clients").textContent=db.clients.length;document.getElementById("total-income").textContent=money(db.payments.reduce((s,p)=>s+Number(p.amount),0));document.getElementById("dashboard-pcs").innerHTML=db.computers.slice(0,6).map(pcCard).join("")||'<div class="empty">Компьютеров пока нет</div>';const recent=[...db.bookings].reverse().slice(0,5);document.getElementById("recent-bookings").innerHTML=recent.length?recent.map(b=>`<div class="booking-row"><div><b>${escapeHTML(b.client)}</b><small>${escapeHTML(b.pc)}</small></div><div>${escapeHTML(b.time)}<small>${escapeHTML(b.status)}</small></div></div>`).join(""):'<div class="empty">Бронирований пока нет</div>';renderSessions();}
function formatRemaining(ms){if(ms<=0)return"00:00:00";const sec=Math.floor(ms/1000);return[String(Math.floor(sec/3600)).padStart(2,"0"),String(Math.floor(sec%3600/60)).padStart(2,"0"),String(sec%60).padStart(2,"0")].join(":");}
function renderSessions(){const el=document.getElementById("active-sessions");if(!el)return;const active=db.bookings.filter(b=>b.status==="Активна");el.innerHTML=active.length?active.map(b=>`<div class="session-card"><div><b>${escapeHTML(b.client)}</b><small>${escapeHTML(b.pc)} · ${escapeHTML(b.tariff||"Тариф")}</small></div><strong class="timer" data-end="${b.endAt||0}">${b.endAt?formatRemaining(b.endAt-Date.now()):"Без таймера"}</strong><button class="action-btn" onclick="finishBooking(${b.id})">Завершить</button></div>`).join(""):'<div class="empty">Активных сессий нет</div>';}
function resetMapView(){const search=document.getElementById("map-search"),filter=document.getElementById("map-filter");if(search)search.value="";if(filter)filter.value="all";renderPcMap();}
function moveComputer(id){const pc=db.computers.find(x=>x.id===id);if(!pc)return;const row=prompt("Код зоны (BOOTCAMP, SQUAD, TRIO, DUO, SOLO):",pc.row||"BOOTCAMP");if(row===null)return;const clean=row.trim().toUpperCase().slice(0,3);if(!clean)return alert("Укажите название ряда");const seat=prompt("Номер места в ряду:",String(pc.seat||1));if(seat===null)return;const n=Number(seat);if(!Number.isInteger(n)||n<1||n>30)return alert("Номер места должен быть от 1 до 30");if(db.computers.some(x=>x.id!==id&&(x.row||"A")===clean&&Number(x.seat||1)===n))return alert("Это место уже занято другим компьютером");pc.row=clean;pc.group=({BOOTCAMP:"Bootcamp",SQUAD:"Squad",TRIO:"Trio",DUO:"Duo",SOLO:"Solo"})[clean]||clean;pc.seat=n;notify(`${pc.name}: новое место ${pc.group}-${n}`);save();}
function renderPcMap(){
 const el=document.getElementById("pc-floor-map");if(!el)return;
 const query=(document.getElementById("map-search")?.value||"").trim().toLowerCase();
 const filter=document.getElementById("map-filter")?.value||"all";
 const all=db.computers;
 const visible=all.filter(pc=>(filter==="all"||pc.status===filter)&&(!query||pc.name.toLowerCase().includes(query)||String(pc.row||"A").toLowerCase().includes(query)||String(pc.group||"").toLowerCase().includes(query)));
 const count={free:all.filter(p=>p.status==="free").length,busy:all.filter(p=>p.status==="busy").length,maintenance:all.filter(p=>p.status==="maintenance").length};
 const stats=document.getElementById("live-map-stats");if(stats)stats.innerHTML=`<div class="map-stat"><span>ВСЕГО МЕСТ</span><b>${all.length}</b></div><div class="map-stat free-stat"><span>СВОБОДНО</span><b>${count.free}</b></div><div class="map-stat busy-stat"><span>ЗАНЯТО</span><b>${count.busy}</b></div><div class="map-stat repair-stat"><span>ОБСЛУЖИВАНИЕ</span><b>${count.maintenance}</b></div>`;
 const cap=document.getElementById("room-capacity");if(cap)cap.textContent=`${all.length} ${all.length===1?"МЕСТО":"МЕСТ"}`;
 const rows=[...new Set(visible.map(pc=>pc.row||"A"))].sort();
 el.innerHTML=rows.length?rows.map(row=>{const pcs=visible.filter(pc=>(pc.row||"A")===row).sort((a,b)=>(a.seat||0)-(b.seat||0));return `<div class="floor-row"><div class="floor-row-label">ЗОНА <b>${escapeHTML(pcs[0]?.group||row)}</b><small>${pcs.length} ПК</small></div><div class="floor-seats" style="grid-template-columns:repeat(${Math.min(5,pcs.length)},minmax(0,1fr))">${pcs.map(pc=>{const active=db.bookings.find(b=>b.pc===pc.name&&b.status==="Активна");return `<article class="floor-seat-wrap"><button class="floor-seat ${pc.status}" onclick="changePcStatus(${pc.id})" title="Изменить статус ${escapeHTML(pc.name)}"><span class="seat-screen">▣</span><b>${escapeHTML(pc.name)}</b><small>${statusLabels[pc.status]||"Неизвестно"}</small>${active?`<em class="seat-client">${escapeHTML(active.client)}</em><em class="seat-timer" data-end="${active.endAt||0}">${active.endAt?formatRemaining(active.endAt-Date.now()):"АКТИВНАЯ СЕССИЯ"}</em>`:`<em>МЕСТО ${pc.seat||1}</em>`}</button><button class="seat-config" onclick="moveComputer(${pc.id})" title="Изменить расположение" aria-label="Изменить расположение ${escapeHTML(pc.name)}">⚙</button></article>`;}).join("")}</div></div>`;}).join(""):`<div class="map-empty">${all.length?"По выбранным параметрам компьютеры не найдены":"Добавьте компьютеры, чтобы увидеть схему зала"}</div>`;
}
function render(){renderDashboard();document.getElementById("all-pcs").innerHTML=db.computers.map(pcCard).join("")||'<div class="empty">Компьютеров пока нет</div>';renderPcMap();renderClients(document.getElementById("client-search").value);renderBookings();renderPayments();renderTariffs();renderShop();renderAnalytics();document.getElementById("admin-name").textContent=db.settings.adminName||"Администратор";document.getElementById("admin-avatar").textContent=(db.settings.adminName||"A").trim().charAt(0).toUpperCase();document.getElementById("setting-admin-name").value=db.settings.adminName||"";document.getElementById("setting-club-name").value=db.settings.clubName||"";updateNotificationCount();}

function saveSettings(){db.settings.adminName=document.getElementById("setting-admin-name").value.trim()||"Администратор";db.settings.clubName=document.getElementById("setting-club-name").value.trim()||"ALT CYBER CLUB";document.title=db.settings.clubName+" | Dashboard";notify("Настройки профиля сохранены");save();toast("Настройки сохранены");}
function changePin(){const pin=document.getElementById("setting-pin").value;if(pin.length<4)return alert("PIN-код должен содержать минимум 4 символа");db.settings.pin=pin;document.getElementById("setting-pin").value="";save();toast("PIN-код обновлён");}
function exportData(){const blob=new Blob([JSON.stringify(db,null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="alt-cyber-backup-"+today()+".json";a.click();URL.revokeObjectURL(url);toast("Резервная копия скачана");}
function importData(event){const file=event.target.files[0];if(!file)return;const reader=new FileReader();reader.onload=()=>{try{const data=JSON.parse(reader.result);["computers","clients","bookings","payments","tariffs","products","notifications"].forEach(k=>{if(!Array.isArray(data[k]))throw new Error("Некорректный файл");});if(!confirm("Заменить текущие данные содержимым файла?"))return;db={...clone(defaults),...data,settings:{...defaults.settings,...(data.settings||{})}};save();toast("Данные восстановлены");}catch{alert("Не удалось импортировать файл. Проверьте JSON.");}};reader.readAsText(file);event.target.value="";}
function resetData(){if(!confirm("Все данные проекта будут удалены. Продолжить?"))return;db=clone(defaults);save();toast("Данные сброшены");}

// Обновляем таймеры каждую секунду. По окончании автоматически закрываем сессию.
setInterval(()=>{let changed=false;db.bookings.filter(b=>b.status==="Активна"&&b.endAt).forEach(b=>{if(Date.now()>=b.endAt){b.status="Завершена";b.finishedAt=Date.now();const pc=db.computers.find(p=>p.name===b.pc);if(pc&&pc.status==="busy")pc.status="free";notify(`Время сессии ${b.client} на ${b.pc} закончилось`);changed=true;}});if(changed)save();else {document.querySelectorAll(".timer[data-end],.seat-timer[data-end]").forEach(el=>el.textContent=formatRemaining(Number(el.dataset.end)-Date.now()));}},1000);

async function initializeCloud(){
  const screen=document.getElementById("auth-screen");
  const form=document.getElementById("auth-form");
  const message=document.getElementById("auth-message");
  const submit=document.getElementById("auth-submit");
  const signup=document.getElementById("auth-signup");
  const setMessage=(text,isError=false)=>{message.textContent=text;message.classList.toggle("error",isError);};
  if(!window.supabase||!window.ALT_SUPABASE_CONFIG||!ALT_SUPABASE_CONFIG.url||!ALT_SUPABASE_CONFIG.anonKey){
    screen.classList.add("visible");setMessage("Не заполнен supabase-config.js. Открой инструкцию SUPABASE-SETUP.txt.",true);submit.disabled=true;signup.disabled=true;return;
  }
  supabaseClient=window.supabase.createClient(ALT_SUPABASE_CONFIG.url,ALT_SUPABASE_CONFIG.anonKey);
  const showAuth=()=>screen.classList.add("visible");
  const hideAuth=()=>screen.classList.remove("visible");
  async function enter(user){
    currentUser=user;setMessage("Загружаем данные клуба…");
    const {data,error}=await supabaseClient.from("club_state").select("data").eq("user_id",user.id).maybeSingle();
    if(error){setMessage("Ошибка чтения базы: "+error.message,true);return;}
    if(data&&data.data){
      const cloud=data.data;
      db={...clone(defaults),...cloud,settings:{...defaults.settings,...(cloud.settings||{})}};
      Object.keys(defaults).forEach(k=>{if(Array.isArray(defaults[k])&&!Array.isArray(db[k]))db[k]=clone(defaults[k]);});
      try{localStorage.setItem("altCyberData",JSON.stringify(db));}catch{}
    }else{
      const {error:insertError}=await supabaseClient.from("club_state").upsert({user_id:user.id,data:db,updated_at:new Date().toISOString()},{onConflict:"user_id"});
      if(insertError){setMessage("Не удалось создать запись клуба: "+insertError.message,true);return;}
    }
    cloudReady=true;hideAuth();render();
    const admin=document.getElementById("admin-name");if(admin)admin.textContent=user.email||db.settings.adminName;
    toast("Подключено к Supabase. Данные синхронизируются с облаком.");
  }
  const {data:{session},error:sessionError}=await supabaseClient.auth.getSession();
  if(sessionError){showAuth();setMessage(sessionError.message,true);}
  else if(session?.user){await enter(session.user);}
  else showAuth();
  form.addEventListener("submit",async event=>{
    event.preventDefault();submit.disabled=true;setMessage("Проверяем данные…");
    const email=document.getElementById("auth-email").value.trim();
    const password=document.getElementById("auth-password").value;
    const {data,error}=await supabaseClient.auth.signInWithPassword({email,password});
    submit.disabled=false;
    if(error){setMessage(error.message,true);return;}
    await enter(data.user);
  });
  signup.addEventListener("click",async()=>{
    submit.disabled=true;signup.disabled=true;setMessage("Создаём аккаунт…");
    const email=document.getElementById("auth-email").value.trim();
    const password=document.getElementById("auth-password").value;
    if(!email||password.length<6){setMessage("Укажи email и пароль не короче 6 символов.",true);submit.disabled=false;signup.disabled=false;return;}
    const {data,error}=await supabaseClient.auth.signUp({email,password});
    submit.disabled=false;signup.disabled=false;
    if(error){setMessage(error.message,true);return;}
    if(data.session&&data.user){await enter(data.user);}
    else setMessage("Аккаунт создан. Подтверди email по ссылке из письма, затем войди.");
  });
  supabaseClient.auth.onAuthStateChange(async(event,session)=>{
    if(event==="SIGNED_OUT"){currentUser=null;cloudReady=false;showAuth();}
  });
}

async function logoutAdmin(){
  if(!supabaseClient){alert("Supabase ещё не подключён.");return;}
  if(!confirm("Выйти из аккаунта администратора?"))return;
  try{
    await cloudSaveQueue;
    const {error}=await supabaseClient.auth.signOut();
    if(error)throw error;
    toast("Вы вышли из аккаунта");
  }catch(error){
    alert("Не удалось выйти: "+(error.message||error));
  }
}

initializeCloud();
