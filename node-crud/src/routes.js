const express=require("express");
const router=express.Router();
const db=require("./data");
router.get("/items",(req,res)=>res.json(db.getAll()));
router.get("/items/:id",(req,res)=>{const it=db.getById(Number(req.params.id)); if(!it)return res.status(404).json({error:"Item não encontrado"}); res.json(it);});
router.post("/items",(req,res)=>res.status(201).json(db.create(req.body.name)));
router.put("/items/:id",(req,res)=>{const it=db.update(Number(req.params.id),req.body.name); if(!it)return res.status(404).json({error:"Item não encontrado"}); res.json(it);});
router.delete("/items/:id",(req,res)=>{const ok=db.delete(Number(req.params.id)); if(!ok)return res.status(404).json({error:"Item não encontrado"}); res.json({message:"Item removido com sucesso"});});
module.exports=router;