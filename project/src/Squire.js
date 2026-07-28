import React from 'react'

export const Squire = ({colorvalue,hexvalue, isitdark}) => {
  return (
    <section className='squire'
    style={{
        backgroundColor:colorvalue,
        color :isitdark ?'#000':'#fff'
    }}
    >

        <p>{colorvalue ?colorvalue:'Emty'}</p>
        <p>{hexvalue ?hexvalue :null}</p>
    </section>
  )
}
Squire.defaultProps={
    colorvalue:'emty of color'
}
