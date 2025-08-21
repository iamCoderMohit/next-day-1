"use client"

export function SigninComponent(){
    function handler(){
        console.log("clicked")
    }
    return <div>
        <input type="text"  placeholder="your name"/>
        <input type="text"  placeholder="your email"/>
        <button
        onClick={handler}
        >signin</button>
    </div>
}