import { useState } from "react";

export default function HandleClick(){
    return <DataForm/>
}

export function DataForm(){
const [data, setData] = useState({
    nama : 'nama',
    email : 'email'
});

function getNama(e){
    setData((input)=>({
        ...input,
        nama: e.target.value
    }))
}
function getEmail(e){
    setData((input)=>({
        ...input,
        email: e.target.value
    }))
}
return {data, getNama, getEmail}
}