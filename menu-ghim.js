/* MENU THANH GHIM ĐIỆN THOẠI — đổi theo giờ (PACOBOOKS)
   LUÔN hiện menu chữ trên thanh ghim (Ông Paco chốt 30/11 22:10), menu chân trang ẩn trên điện thoại.
   Máy tính không đổi. Thử: thêm ?menu=tren hoặc ?menu=duoi vào địa chỉ.
   Áp cho trang nào: chèn 1 dòng <script src="menu-ghim.js"></script> ngay sau thẻ logo (a.paco-brand). */
(function(){
  var d=document,h=d.documentElement,ep=(location.search.match(/[?&]menu=(tren|duoi)/)||[])[1];
  function tren(){return ep?ep==='tren':true} /* 30/11 22:10 Ông Paco: luôn hiện menu trên thanh ghim. Muốn quay lại đổi theo giờ: thay true bằng Math.floor(Date.now()/36e5)%5<2 */
  h.classList.toggle('pc-menu-tren',tren());
  var st=d.createElement('style');st.id='pc-menu-ghim';
  st.textContent=".pc-menu-dt{display:none}@media (max-width:1023px){html.pc-menu-tren .header-fixed-container{display:flex!important;align-items:center!important;padding:0 50px 0 14px!important;box-sizing:border-box!important;background:#fff!important;border-bottom:1px solid #efe6d6!important}html.pc-menu-tren .header-fixed-container a.paco-brand{flex:none!important;width:49.3px!important;height:24.7px!important;margin:0!important;background-size:69.2px 69.2px!important;background-position:-10.2px -22.2px!important}html.pc-menu-tren .pc-menu-dt{display:flex!important;flex:1;justify-content:flex-end;align-items:center;margin-left:10px;margin-right:-1px;min-width:0}html.pc-menu-tren .pc-menu-dt a{flex:none;padding:0 clamp(9px,2.8vw,13px);font-family:'Times New Roman',Times,serif;font-size:clamp(13px,3.75vw,15.5px);color:#14213d;text-decoration:none;white-space:nowrap;line-height:16px}html.pc-menu-tren .pc-menu-dt a+a{border-left:1px solid #dccbab}html.pc-menu-tren .paco-bottom-nav{display:none!important}}";
  d.head.appendChild(st);
  var logo=d.querySelector('.header-fixed-container a.paco-brand');
  if(logo&&!d.querySelector('.pc-menu-dt')){
    var nav=d.createElement('nav');nav.className='pc-menu-dt';nav.setAttribute('aria-label','Menu');
    nav.innerHTML='<a href="https://duongdenbinhyen.com/#datsach">Sách giấy</a><a href="https://duongdenbinhyen.com/#ebook">Ebook</a><a href="https://duongdenbinhyen.com/">Trang chủ</a>';
    logo.insertAdjacentElement('afterend',nav);
  }
  setInterval(function(){h.classList.toggle('pc-menu-tren',tren())},60000);
})();
