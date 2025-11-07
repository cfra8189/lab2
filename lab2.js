

let shoppingList = [];

function addItem(item){
    
    shoppingList.push(item);
}

function removeLastItem(item){
    shoppingList.pop()
}

function displayList(){
    console.log(shoppingList)
}