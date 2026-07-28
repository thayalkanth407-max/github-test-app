import React from 'react'
import { FaTrashAlt } from "react-icons/fa";

export const Linelist = ({item,handlechange,handledelete}) => {
  return (
     <li className='item'>
                        <input 
                        type='checkbox'
                        onChange={()=>handlechange(item.id)}
                        checked={item.checked}
                        />
                        <label style = {(item.checked)?{textDecoration:'line-through'}:null}
                        onDoubleClick= {() =>handlechange(item.id)}>
                            {item.item}</label>
                        <FaTrashAlt
                        className='trash-icon'
                        onClick={()=>handledelete(item.id)}
                        role='button'
                        tabIndex='0'
                        aria-label={`delete ${item.item}`}
                        />
                    </li>
  )
}
