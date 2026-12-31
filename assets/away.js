/* Заметка «на выезде»: видна с AWAY_FROM до AWAY_TO включительно (YYYY-MM-DD).
   Когда узнаете дату возвращения — впишите её в AWAY_TO; null = показывать, пока не убрать вручную.
   Подключён на главной (index.html) и на странице сертификата (shop-cert.html). Проверить заранее: ?away=1 */
(function(){
  var AWAY_FROM='2026-12-22', AWAY_TO=null;
  var d=new Date(), t=d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);
  var on=/[?&]away=1/.test(location.search)||(t>=AWAY_FROM&&(!AWAY_TO||t<=AWAY_TO));
  if(on)document.querySelectorAll('[data-away]').forEach(function(el){el.hidden=false;});
})();
