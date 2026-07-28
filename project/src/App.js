import { useState } from 'react';
import './App.css';
import { Squire } from './Squire';
import { Input } from './Input';

function App() {
    const [colorvalue,setcolorvalue]=useState('')
    const [hexvalue,sethexvalue] =useState('')
    const [isitdark,setisitdark]=useState(true)
    
      return (<div className="App">
      <Squire 
      colorvalue={colorvalue}
      hexvalue={hexvalue}
      isitdark={isitdark}
      />
  <Input 
  colorvalue={colorvalue}
  setcolorvalue={setcolorvalue}
  sethexvalue={sethexvalue}
  isitdark={isitdark}
  setisitdark={setisitdark}
  />
    </div>
  );
}

export default App;
