// Click any text marked data-edit to change it. Press Escape when done.
document.querySelectorAll('[data-edit]').forEach(n=>{n.addEventListener('click',e=>{e.preventDefault();n.contentEditable='true';n.focus()});n.addEventListener('blur',()=>n.removeAttribute('contenteditable'))});addEventListener('keydown',e=>{if(e.key==='Escape')document.activeElement.blur()});
