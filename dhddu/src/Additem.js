import React from 'react'
import { FaPlus } from 'react-icons/fa'

export const Additem = ({newitem,setnewitem,handlesubmit}) => {
  return (
    <form className='addform' onSubmit={handlesubmit}>
        <label htmlFor='Addform'> Add item</label>
        <input
        autoFocus
        id='additem'
        type='text'
        placeholder='Add Item'
        required
        value={newitem}
        onChange={(e)=>setnewitem(e.target.value)}
        ></input>
        <button
        type='submit'
        aria-label='Add item'
        >
       <FaPlus className='plus-icon'/>
        </button>
    </form>
  )
}
