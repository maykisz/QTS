//let resp = await fetch('http://192.168.0.164:3000/usuarios')
//let dados = await resp.json()

import {usuarios} from "../bd/bd.js"

// 1
test("testar numero de usuarios", async ()=>{

    console.log (usuarios)
    expect(10).toBe(usuarios.length)
})

// 2
test("testar contas adm", async ()=>{

    console.log (usuarios.filter(usuarios => usuarios.papel === "adm"))
    expect(10).toBe(usuarios.length)
})

// 3
test("testar contas dos usuários", async ()=>{

    console.log (usuarios.filter(usuarios => usuarios.papel === "usuário"))
    expect(10).toBe(usuarios.length)
})