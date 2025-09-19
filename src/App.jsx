import {useState} from 'react';
import { CORE_CONCEPTS } from "./data.js";
import Header from "./components/Header/Header.jsx"
import CoreConcept from "./components/CoreConcept.jsx";
import TabButton from "./components/TabButton.jsx";
import {EXAMPLES} from "./data.js";







function App() {
  const[selectedvalue,setselectedvalue] = useState();
  
  function handleSelect(selectedbutton){
    setselectedvalue(selectedbutton);
    
  }
  return (
    <div>
      <Header/>
      <main>
        <section id="core-concepts">
          <h2>core concepts</h2>
          <ul>
            {CORE_CONCEPTS.map((item)=><CoreConcept key={item.title} {...item}></CoreConcept>)}
            
            
          </ul>
        </section>
        <section id="examples">
          <h2>Examples</h2>
          <menu>
            <TabButton
            isselected = {selectedvalue==='components'} 
             onselect={()=>handleSelect('components')}>Components</TabButton>
            <TabButton 
            isselected = {selectedvalue==='jsx'}
            onselect={()=>handleSelect('jsx')}>JSX</TabButton>
            <TabButton 
            isselected = {selectedvalue==='props'}
            onselect={()=>handleSelect('props')}>Props</TabButton>
            <TabButton 
             isselected = {selectedvalue==='state'}
             onselect={()=>handleSelect('state')}>State</TabButton>
            
          </menu> 

          {!selectedvalue?<p>please select a value</p>:
          <div id="tab-content">
            <h3>{EXAMPLES[selectedvalue].title}</h3>
            <p>{EXAMPLES[selectedvalue].description}</p>
            <pre>
              <code>
                {EXAMPLES[selectedvalue].code}

              </code>
            </pre>

          </div>}
          

        </section>
        
        
      </main>
    </div>
  );
}

export default App;
