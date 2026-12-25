"""Checks used by layout.py and entry.py."""
# Nothing on the start screen or in the questions is behind the buttons below.
HIDDEN='''()=>{const foot=document.querySelector('.askfoot').getBoundingClientRect(),out=[]
 for(const e of document.querySelectorAll('.askbody :is(button,select,label,summary),.welcome :is(h1,.lead,.notice,select)'))if(e.checkVisibility()&&e.getBoundingClientRect().bottom>foot.top+.5)out.push(e.innerText.slice(0,20)+' '+Math.round(e.getBoundingClientRect().bottom-foot.top))
 const filled=[...document.querySelectorAll('main button')].filter(e=>e.checkVisibility()&&!e.dataset.pick&&getComputedStyle(e).backgroundColor==='rgb(19, 91, 180)').length
 if(foot.bottom>innerHeight+1)out.push('buttons below the screen');if(scrollY)out.push('scrolled');if(filled>1)out.push('filled '+filled)
 if(document.querySelector('.welcome')&&document.documentElement.scrollHeight>innerHeight+1)out.push('start screen scrolls')
 return out}'''
