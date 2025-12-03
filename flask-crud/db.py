items=[]; current_id=1
def get_all(): return items
def get_by_id(i): return next((x for x in items if x["id"]==i),None)
def create(n):
    global current_id
    it={"id":current_id,"name":n}
    items.append(it); current_id+=1
    return it
def update(i,n):
    it=get_by_id(i)
    if it: it["name"]=n; return it
    return None
def delete(i):
    global items
    ex=any(x["id"]==i for x in items)
    items=[x for x in items if x["id"]!=i]
    return ex