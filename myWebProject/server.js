import express from 'express'

import path from 'path'
import { fileURLToPath } from 'url'
 const dir_name=path.dirname(fileURLToPath(import.meta.url))
 const app=express()
 const PORT=3000;
 app.use(express.static(path.join(__dirname,'src')))

 app.get('/',(req,res)=>{
    res.sendFile(path.join(__dirname,'src','index.html'))
 })
 app.listen(PORT,()=>{
    console.log(`Server is running:${PORT}`)
 })