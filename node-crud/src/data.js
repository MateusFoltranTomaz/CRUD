let items=[]; let id=1;
module.exports={
getAll:()=>items,
getById:(i)=>items.find(x=>x.id===i),
create:(n)=>{const it={id:id++,name:n}; items.push(it); return it;},
update:(i,n)=>{const it=items.find(x=>x.id===i); if(!it)return null; it.name=n; return it;},
delete:(i)=>{const ix=items.findIndex(x=>x.id===i); if(ix===-1)return false; items.splice(ix,1); return true;}
};