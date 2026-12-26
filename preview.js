// Local copies of the public catalogue endpoints.
const originalOpen=XMLHttpRequest.prototype.open;
XMLHttpRequest.prototype.open=function(method,url,...rest){
 const path=new URL(url,document.baseURI).pathname;
 if(path.endsWith('/api/getproductslist/'))url='./products.json';
 if(path.endsWith('/api/getfilters/'))url='./filters.json';
 return originalOpen.call(this,method,url,...rest)
};
for(const name of ['click','submit'])window.addEventListener(name,event=>{
 const form=name==='submit'?event.target:event.target.closest('.t-submit,button[type=submit]')?.closest('form');
 if(!form)return;
 event.preventDefault();event.stopImmediatePropagation();
 let notice=form.querySelector('.preview-note');
 if(!notice){
 notice=document.createElement('p');notice.className='preview-note';notice.setAttribute('role','status');
 notice.style.cssText='font:15px/1.35 Arial;color:#51262d;background:#fff9f3;padding:14px;text-align:center';
 notice.textContent='Демонстрационная форма. Данные не отправлены.';
 form.append(notice)
 }
 notice.scrollIntoView({block:'nearest'})
},true)
