import TabButton from "./TabButton.jsx";
import {EXAMPLES} from "../data.js";
import {useState} from 'react';
import Section from "./Section.jsx";
import Tabs from "./Tabs.jsx";

export default function Examples(){

    const[selectedvalue,setselectedvalue] = useState();
    
    function handleSelect(selectedbutton){
      setselectedvalue(selectedbutton);
      
    }
  return (
    <>
    <Section id="examples" title={Examples}>
          
         
            <Tabs 
            button={<><TabButton
            isselected = {selectedvalue==='components'} 
            onClick={()=>handleSelect('components')}>Components</TabButton>
            <TabButton 
            isselected = {selectedvalue==='jsx'}
            onClick={()=>handleSelect('jsx')}>JSX</TabButton>
            <TabButton 
            isselected = {selectedvalue==='props'}
            onClick={()=>handleSelect('props')}>Props</TabButton>
            <TabButton 
             isselected = {selectedvalue==='state'}
             onClick={()=>handleSelect('state')}>State</TabButton></>}>{!selectedvalue?<p>please select a value</p>:
          <div id="tab-content">
            <h3>{EXAMPLES[selectedvalue].title}</h3>
            <p>{EXAMPLES[selectedvalue].description}</p>
            <pre>
              <code>
                {EXAMPLES[selectedvalue].code}

              </code>
            </pre>

          </div>}</Tabs>
            
            
      

          
          

        </Section>
    </>
  )
};