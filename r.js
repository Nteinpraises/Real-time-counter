const textareaEl=document.getElementById("textarea");
const tcEl=document.getElementById("tac");
const rcEl=document.getElementById("rac");
const maxlength=100;b

textareaEl.addEventListener("input", ()=>{

    const currentL = textareaEl.value.length;
    tcEl.innerText= currentL;
    rcEl.innerText= maxlength - currentL;

})

