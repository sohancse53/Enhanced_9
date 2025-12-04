

export const getFromLocalStorage = () =>{
    const items = localStorage.getItem('installed');
    if(items){
        const ItemsArray = JSON.parse(items);
        return ItemsArray;
    }
    return [];
}


 export const setToLocalStorage = (obj) =>{
    const ItemsArray = getFromLocalStorage();

  
   
      const newItemsArray = [...ItemsArray,obj]
       const newItemsString = JSON.stringify(newItemsArray);
      localStorage.setItem("installed",newItemsString);
 
 

}



export const updateLocalStorage = (id)=>{
     const ItemsArray = getFromLocalStorage();
     const updatedArray = ItemsArray.filter(item=>item.id!==id);
     const UpdatedStr = JSON.stringify(updatedArray);
     localStorage.setItem('installed',UpdatedStr);
}