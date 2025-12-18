function addtask()
{
  let input=document.getElementById("taskname");
  let task=input.value.trim();
  // let list=document.getElementById("tasklist")
  if (task==="")
  {
    alert("Please enter task");
    return;
  }
  


  let li=document.createElement("li");
  li.innerHTML=`
  ${task}
  <span class="delete" onclick="removetask(this)">🗑️</span>`;
  document.getElementById("tasklist").appendChild(li);
  input.value="";
}

  function removetask(element)
  {
   element.parentElement.remove();
   }

  