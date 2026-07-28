import React from 'react';
import { Itemlist } from './Itemlist';


function Content({items,handlechange,handledelete}) {
//     function namee(){
// return console.log('that feel')
//     }

//     const [count,setcount]=useState(99)
//     const [name,setname]=useState({age:21,name:'prem'})

//     function increrment(){
//         setcount(prevcount=>prevcount+1)
//         setcount(prevcount=>prevcount+1)
//     }

//     function dicrement(){
//         setcount(prevcount=>prevcount-1)
//     }


    // function handlechange(){
    //     const int=['earn','grow','know']
    //     const out=Math.floor(Math.random()*3)
    //     setname( int[out])
    // }
    // const handleclick =(e)=>{
    //     console.log(e)
    // }
    // const handleclick2 =(name)=>{
    //     console.log(`iam in feel with ${name}`)
    // }
  return <main>
    {items.length ?(
   <Itemlist
    items={items}
    handlechange={handlechange}
    handledelete={handledelete}
     />
    ):<p style={{marginTop:'5rem'}}>your program is empty</p>}
   </main>
}

export default Content