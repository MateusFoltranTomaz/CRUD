const request=require("supertest");
const app=require("../src/app");
describe("CRUD",()=>{let id;
test("Create",async()=>{const r=await request(app).post("/api/items").send({name:"A"}); id=r.body.id; expect(r.status).toBe(201);});
test("List",async()=>{expect((await request(app).get("/api/items")).status).toBe(200);});
test("Update",async()=>{expect((await request(app).put("/api/items/"+id).send({name:"B"})).status).toBe(200);});
test("Delete",async()=>{expect((await request(app).delete("/api/items/"+id)).status).toBe(200);});});