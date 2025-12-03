from app import app
def test_crud():
    c=app.test_client()
    r=c.post("/items",json={"name":"A"})
    assert r.status_code==201
    id=r.get_json()["id"]
    assert c.get("/items").status_code==200
    assert c.put(f"/items/{id}",json={"name":"B"}).status_code==200
    assert c.delete(f"/items/{id}").status_code==200