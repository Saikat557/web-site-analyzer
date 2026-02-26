function analyze(){
    const title = document.title || "no title found"
    const description = document.querySelector('meta[name="description"]')?.content || "no description found"
    const headings =Array.from(document.querySelectorAll('h1,h2,h3')).map((h)=>{
      return  h.innerText.trim()
    })
    const links = document.querySelectorAll("a").length
    return {title,description,headings,linkCount:links,domain:location.hostname}
}

chrome.runtime.onMessage.addListener((message,sender,sendResponse)=>{
    if(message.action=="analyze"){
  sendResponse(analyze())
    }
  
})