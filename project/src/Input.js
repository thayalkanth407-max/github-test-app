import React from 'react'

export const Input = ({colorvalue,setcolorvalue,
    sethexvalue,isitdark,setisitdark}) => {
  return (
    <form onSubmit={(e)=>e.preventDefault()}>
        <label>add color name</label>
        <input 
        autoFocus
        type='text'
        required
        placeholder='add color name'
        value={colorvalue}
        onChange={(e)=>{setcolorvalue(e.target.value);
            sethexvalue((e.target.value))
         }}
        />
        <button
        type='button'
        onClick={()=>setisitdark
            (!isitdark)}
        >
            Text color
        </button>

    </form>
  )
}
