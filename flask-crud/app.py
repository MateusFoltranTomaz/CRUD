from flask import Flask, request, jsonify
import db
app=Flask(__name__)
@app.get("/items")
def get_items(): return jsonify(db.get_all())
@app.get("/items/<int:item_id>")
def get_item(item_id):
    it=db.get_by_id(item_id)
    if not it: return jsonify({"error":"Item não encontrado"}),404
    return jsonify(it)
@app.post("/items")
def create_item():
    d=request.get_json()
    return jsonify(db.create(d["name"])),201
@app.put("/items/<int:item_id>")
def update_item(item_id):
    d=request.get_json()
    it=db.update(item_id,d["name"])
    if not it: return jsonify({"error":"Item não encontrado"}),404
    return jsonify(it)
@app.delete("/items/<int:item_id>")
def delete_item(item_id):
    ok=db.delete(item_id)
    if not ok: return jsonify({"error":"Item não encontrado"}),404
    return jsonify({"message":"Removido com sucesso"})
if __name__=="__main__":
    app.run(debug=True)