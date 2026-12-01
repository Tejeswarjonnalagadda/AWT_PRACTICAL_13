import express from 'express';
import cors from 'cors';
const app=express();
app.use(cors());
app.get('/',(_req,res)=>res.json({message:'BundleLab API',health:'/api/health'}));
app.get('/api/health',(_req,res)=>res.json({message:'Backend connected successfully',environment:process.env.NODE_ENV||'development'}));
const port=Number(process.env.PORT||5000);
app.listen(port,'0.0.0.0',()=>console.log(`BundleLab API running on port ${port}`));
