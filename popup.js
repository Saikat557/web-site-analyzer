document.getElementById("analyze").addEventListener("click",async ()=>{
    const [tab] = await chrome.tabs.query({active:true,currentWindow:true})

    chrome.tabs.sendMessage(tab.id,{action:"analyze"},(res)=>{
        const resultContainer = document.getElementById("result")
        if(!res){
           resultContainer.innerText = "this page cannot be analyze"
           return 
        }
        const {title,description,headings,linkCount,domain} = res
        resultContainer.innerHTML = `
        <strong>title: </strong> ${title} <br/>
        <strong>description: </strong> ${description} <br/>
         <strong>headings: </strong> ${headings} <br/>
         <strong>linkCount: </strong> ${linkCount} <br/>
          <strong>domain: </strong> ${domain} <br/>
        `
    })
})