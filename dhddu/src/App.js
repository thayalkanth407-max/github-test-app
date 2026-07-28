import Header from './Header';
import Content from './Content';
import Footer from './Footer';
import { useState } from 'react'
import { Additem } from './Additem';
import { Searchitem } from './Searchitem';


function App() {
   const [items,setitems]=useState(
       JSON.parse(localStorage.getItem('itemgal'))
        )

          const [newitem,setnewitem]=useState('')
          const [serach,setsearch]=useState('')
            
          const additem=(item)=>{
            const id=items.length?items[items.length-1].id+1:1
            const addnewitem={id,checked:false,item}
            const listitem=[...items,addnewitem]
            setitems(listitem)
            localStorage.setItem('itemgal',JSON.stringify(listitem))
              
          }

          const handlechange =(id)=>{
              const listitem=items.map((item)=>
                  item.id===id ?{...item,checked:!items.checked} : item)
              setitems(listitem)
              localStorage.setItem('itemgal',JSON.stringify(listitem))
              
          }
          const handledelete =(id)=>{  
              const listitem=items.filter((item)=>
              item.id !== id)
              setitems(listitem)
               localStorage.setItem('itemgal',JSON.stringify(listitem))
  
          }
          
          const handlesubmit=(e)=>{
            e.preventDefault()
            if(!newitem)return
              console.log(newitem)
              setnewitem('')
              additem(newitem)
          
        }
         
  return (<div>
    <Header />
    <Additem 
    newitem={newitem}
    setnewitem={setnewitem}
    handlesubmit={handlesubmit}
    />
    <Searchitem
    serach={serach}
    setsearch={setsearch}
    />
    <Content 
    items={items.filter(item =>((item.item).toLowerCase()).includes(serach.toLowerCase()))}
    handlechange={handlechange}
    handledelete={handledelete}
    />
    <Footer
   length={items.length}
     />
    </div>
  )}

export default App;
