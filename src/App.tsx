import Message from './Message.tsx'
import ListGroup from "./components/ListGroup";
import Alert from './components/Alert';
import Button from "./components/Button";
import {useState} from "react";
import Dismiss from "./components/Dismiss";

// Props
// Input passed to a component (func args) - immutable - causes a re-render

// State
// Data managed by a component (local vars) - mutable - causes a re-render

function App(){
    let items = [
        'New York',
        'LA',
        'Tbilisi',
        'Amsterdam'
    ];

    const handleSelectItem = (item:string) =>{
        console.log(item);
    }

    const [alertVisible, setAlertVisible] = useState(false);

    return <div>
        <Message />
        <ListGroup items={items} heading = "Cities" onSelectItem={handleSelectItem}/>
        <Alert>alert!!! <span>!!!!</span></Alert>
        {alertVisible && <Dismiss onClose={() => setAlertVisible(false)}>Dismiss</Dismiss>}
        <Button color="primary" onClick={() => setAlertVisible(true)}>button</Button>

    </div>
}

export default App;
