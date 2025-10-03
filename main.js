let list = [[1,"tache1","done"],[2,"tache2","done"],[3,"tache3","pending"],[4,"tache4","done"]]
rebuildTable()
function edit(index) {
    const item = list[index];
 
    itemedit=[list[index][0],document.getElementById("tacheUpdate").value,
    document.getElementById("etatUpdate").value]
    list[index]=itemedit
    rebuildTable();
    document.getElementById('updateTask').classList.add('hide');
    document.getElementById('editing').classList.add('hide');

}
function editing(index){
    document.getElementById('updateTask').classList.remove('hide');
    document.getElementById('updateTask').classList.remove('hide');
    document.getElementById("editingBtn").innerHTML=`<button type="submit" class="bg-blue-600 border-2 px-4 py-2 rounded hover:bg-blue-600" id="editingbutton" onclick="edit(${index})">edit</button>`
    document.getElementById("tacheUpdate").value=list[index][1];
    document.getElementById("etatUpdate").value=list[index][2];


}


function deleteItem(index) {
    list.splice(index, 1);    
    rebuildTable();
}

function rebuildTable() {
    let table = document.getElementById("myTable");
    while (table.rows.length > 1) {
        table.deleteRow(1);
    }
    list.forEach((tache, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td class="text-center">${tache[0]}</td>
            <td class="text-center">${tache[1]}</td>
            <td class="text-center"><div class="${tache[2]=='pending'?"bg-yellow-600":"bg-green-600"} px-4 py-2 rounded">${tache[2]}</div></td>
            <td class="text-center"><button type="button" class="bg-green-600 px-4 py-2 rounded hover:bg-blue-600" onclick="editing(${index})">Edit</button></td>
            <td class="text-center"><button type="button" class="bg-red-600 px-4 py-2 rounded hover:bg-blue-600" onclick="deleteItem(${index})">Delete</button></td>
        `;
        table.appendChild(row);
    });
}


function showTaskForm(){
    document.getElementById('AddTask').classList.remove('hide');
}

function addToList() {
    let table = document.getElementById("myTable");
    let a = [list.length+1,
        document.getElementById("tache").value,
        document.getElementById("etat").value];
    list.push(a);
    rebuildTable()
    document.getElementById('AddTask').classList.add('hide');
    document.getElementById("tache").value=""
}