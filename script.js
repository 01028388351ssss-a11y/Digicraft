(function(){
var WA="201515531976",$=function(i){return document.getElementById(i)};
var C={
store:{t:"طلب إنشاء متجر إلكتروني",h:"اكتب تفاصيل متجرك والمنتجات وأسعارها، وأضف صور المنتجات اللي عاوزها.",lt:"اسم المتجر",ld:"وصف المتجر ونوع النشاط",li:"المنتجات والأسعار",ph:["اسم المنتج","السعر"],up:"أضف صور المنتجات",ni:"المنتجات"},
menu:{t:"طلب تصميم منيو مطعم",h:"اكتب الأكلات اللي عاوزها وسعر كل أكلة، وأضف صور الطعام.",lt:"اسم المطعم",ld:"وصف المطعم ونوع الأكل",li:"الأكلات والأسعار",ph:["اسم الأكلة","السعر"],up:"أضف صور الطعام",ni:"الأكلات"},
site:{t:"طلب إنشاء موقع إلكتروني",h:"اكتب تفاصيل الموقع اللي عاوزه، وأضف أي صور تحب تظهر فيه.",lt:"اسم الموقع أو النشاط",ld:"تفاصيل الموقع: الغرض، الصفحات المطلوبة، الألوان المفضلة",up:"أضف صور لأي حاجة عاوزها في الموقع",ni:""}
};
var cur,files=[];
function row(){var d=document.createElement("div");d.className="row";
var a=document.createElement("input");a.placeholder=C[cur].ph[0];
var b=document.createElement("input");b.placeholder=C[cur].ph[1];b.inputMode="decimal";
var x=document.createElement("button");x.type="button";x.textContent="✕";x.setAttribute("aria-label","حذف");
x.onclick=function(){d.remove()};d.append(a,b,x);$("rows").appendChild(d)}
function thumbs(){var t=$("th");t.textContent="";files.forEach(function(f,i){var w=document.createElement("div"),im=document.createElement("img");im.src=URL.createObjectURL(f);
var x=document.createElement("button");x.type="button";x.textContent="×";x.onclick=function(){files.splice(i,1);thumbs()};w.append(im,x);t.appendChild(w)})}
function open(k){cur=k;files=[];var c=C[k];
$("mt").textContent=c.t;$("mh").textContent=c.h;$("l_title").textContent=c.lt;$("l_desc").textContent=c.ld;$("t_up").textContent=c.up;
["f_name","f_title","f_desc","f_note"].forEach(function(i){$(i).value=""});$("f_img").value="";$("th").textContent="";$("msg").textContent="";
$("items").style.display=c.li?"block":"none";$("l_items").textContent=c.li;$("rows").textContent="";
if(c.li){row();row();row()}
$("ov").classList.add("on");document.body.style.overflow="hidden";$("f_name").focus()}
function close(){$("ov").classList.remove("on");document.body.style.overflow=""}
document.querySelectorAll("[data-order]").forEach(function(a){a.addEventListener("click",function(e){e.preventDefault();open(a.getAttribute("data-order"))})});
$("addr").onclick=row;$("cl").onclick=close;
$("ov").addEventListener("mousedown",function(e){if(e.target===$("ov"))close()});
document.addEventListener("keydown",function(e){if(e.key==="Escape")close()});
$("f_img").onchange=function(e){files=files.concat(Array.prototype.slice.call(e.target.files));e.target.value="";thumbs()};
$("send").onclick=async function(){
var c=C[cur],L=[c.t,""];
if($("f_name").value.trim())L.push("الاسم: "+$("f_name").value.trim());
if($("f_title").value.trim())L.push(c.lt+": "+$("f_title").value.trim());
if($("f_desc").value.trim())L.push(c.ld+": "+$("f_desc").value.trim());
if(c.li){var r=[];document.querySelectorAll("#rows .row").forEach(function(d){var i=d.querySelectorAll("input"),n=i[0].value.trim(),p=i[1].value.trim();if(n||p)r.push("- "+n+(p?" : "+p:""))});
if(r.length){L.push("",c.ni+":");L=L.concat(r)}}
if($("f_note").value.trim())L.push("","ملاحظات: "+$("f_note").value.trim());
if(files.length)L.push("","(عدد الصور المرفقة: "+files.length+")");
var text=L.join("\n"),m=$("msg");
var url="https://wa.me/"+WA+"?text="+encodeURIComponent(text);
var w=window.open(url,"_blank");
if(!w){location.href=url}
m.textContent=files.length?"اتفتح واتساب برسالة الطلب. ابعت الصور في نفس المحادثة بعد الرسالة.":"اتفتح واتساب برسالة الطلب، اضغط إرسال.";
};
})();

(function(){
function route(){var v=(location.hash||"#home").slice(1);if(v!=="services"&&v!=="about")v="home";
document.querySelectorAll("[data-v]").forEach(function(e){e.hidden=e.getAttribute("data-v")!==v});
var o=document.getElementById("ov");if(o){o.classList.remove("on");document.body.style.overflow=""}
window.scrollTo(0,0)}
window.addEventListener("hashchange",route);route();
document.querySelector(".logo").addEventListener("click",function(){location.hash="home"});
})();
