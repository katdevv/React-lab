// import {MouseEvent} from 'react'
import {useState} from 'react'

//{ items: [], heading: string }
interface Props{
    items: string[];
    heading: string;
    onSelectItem: (item: string) => void;
}


function ListGroup({items, heading, onSelectItem}: Props) {
    

    // Hook
    const [selectedItem, setSelectedItem] = useState(-1);
    // arr[0] // selectedindex
    // arr[1] // updater function

    // const getError = () => {
    //     return items.length == 0 ? <p>No items found</p> : null;
    // }

    // const handleClick = (event: MouseEvent) => {console.log(event)};
    return (
        // Additional div, Fragment or <>
        <>
            <h1>{heading}</h1>

            {/*{getError()}*/}
            {items.length == 0 && <p>No items found</p>}

            <ul className="list-group">
              {items.map((item, index) => (
                // For key typically item.id is used
                <li
                  key={index}
                  className={selectedItem === index ? "list-group-item active" : "list-group-item"}
                  onClick={() => {
                      setSelectedItem(index);
                      onSelectItem(item);
                  }}

                >
                  {item}
                </li>
              ))}
            </ul>
        </>
    )
}

export default ListGroup;