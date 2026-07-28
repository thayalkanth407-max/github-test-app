import React from 'react'
import { Linelist } from './Linelist';


export const Itemlist = ({items,handlechange,handledelete}) => {
  return (
        <ul>
            {items.map((item)=>(
            <Linelist
            item={item}
            key={item.id}
            handlechange={handlechange}
            handledelete={handledelete}
           />
            ))}
        </ul>
  )
}

