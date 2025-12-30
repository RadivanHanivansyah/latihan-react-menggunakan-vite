import { useEffect, useRef } from "react";

export default function ButtonApi(){

    const reload = useRef(false);

    useEffect = ()=>{
        if(reload.current){
            console.log('oke');
        }else if(reload.current === true)
            console.log('keluar');
        {

        }
    }
}