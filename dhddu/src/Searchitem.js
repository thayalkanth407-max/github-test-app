import React from 'react'

export const Searchitem = ({search,setsearch}) => {
  return (
    <form className='searchform' onSubmit={(e)=>e.preventDefault()}>
        <label htmlFor='search'></label>
        <input 
        id='search'
        type='text'
        role='serachitem'
        placeholder='searchitem'
        value={search}
        onChange={(e)=>setsearch(e.target.value)}



        />

    </form>
  )
}
