import express from 'express'; import Company from '../models/Company.js'; import jwt from 'jsonwebtoken'; import dotenv from 'dotenv'; dotenv.config(); const r=express.Router();
r.get('/', async (req,res)=>{ try{ const auth = req.headers.authorization; if(!auth) return res.status(401).json({message:'No token'}); const token = auth.replace('Bearer ',''); jwt.verify(token, process.env.JWT_SECRET); const items = await Company.find(); res.json(items);}catch(e){res.status(401).json({message:'Unauthorized'})} });
export default r;
