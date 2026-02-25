import {mkdir,writeFile} from "fs/promises";
import path from "path"
import express from "express";
import { write } from "fs";

const projectname="myWebProject";
const srcFolderName=path.join(projectname,'src')
const serverFile=path.join(projectname,'server.js')


async function setupProject() {
    try{
await mkdir(srcFolderName,{recursive:true})
console.log(`Created project folder:${projectname}`)
    
   
    

    const htmlcontent=`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>MyWEBProject</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <h1>Welcome to my  web project</h1>
    <script src="main.js"></script>
</body>
</html>`


await writeFile(path.join(srcFolderName,'index.html'),htmlcontent)
 console.log(`Created:src/index.html `)

const csscontent=`body{
    font-family: 'Courier New', Courier, monospace;
    text-align: center;
    color: royalblue;
}`

await writeFile(path.join(srcFolderName,'style.css'),csscontent)
console.log(`Created:src/style.css `)


const jsContent=`console.log("WebProject is Ready")`
await writeFile(path.join(srcFolderName,'main.js'),jsContent)
console.log(`Created:src/main.js `)


const serverContent=`import express from 'express'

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
    console.log(\`Server is running:\${PORT}\`)
 })`
await writeFile(serverFile,serverContent)
console.log(`Created:server.js `)

console.log(" web peroject setup completed ")
console.log(`cd ${projectname} && node server.js`)
}catch(err){
console.log("error",err)
    }
}

setupProject()
