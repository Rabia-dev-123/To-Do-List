let text = prompt("What do you want to do?");
const newArr=['Rabia','Wajid'];
while(text !=='Quit'){
    if(text==='list'){
        for(let i = 0 ; i < newArr.length ; i ++ ){
        console.log(`${i}: ${newArr[i]}`);}

}else if (text === 'new'){
    const entertodo =prompt("Enter new todo");
    newArr.push(entertodo);
    console.log(`${entertodo} added to do list`);

}else if(text === 'delete'){
    const index = prompt("OK,Enter the Index to delete.");
   const deleted = newArr.splice(index , 1);
    console.log(`OK Deleted ${deleted[0]}`);
}

      text = prompt("What do you want to do?");
}
 console.log("OK! You Quit.");


