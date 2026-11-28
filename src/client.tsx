import type {} from '@deepseek-ai/dsh-client-modules/client';
import type {Context} from '@deepseek-ai/cordis';
import type {MainPanelId} from '@deepseek-ai/dsh-client-ui-layout/client';
import type {} from '@deepseek-ai/dsh-client-ui-sidebar/client';
import {AdvisorPage} from './AdvisorPage.js';
import styles from './advisor.css';
export const inject=['slots','layout'];
export function apply(ctx:Context){
 const style=document.createElement('style');style.dataset.imageStyleAdvisor='';style.textContent=styles;document.head.append(style);
 ctx.effect(()=>()=>style.remove(),'image-style-advisor styles');
 ctx.effect(()=>ctx.slots.inject('sidebar.panellist',()=>ctx.slots.register({name:'sidebar.panellist',id:'image-style-advisor' as MainPanelId,order:65,label:'形象分析'},()=> <span className="isa-sidebar-icon" aria-hidden="true">✦</span>)),'image-style-advisor sidebar');
 ctx.effect(()=>ctx.slots.inject('main',function*(){yield ctx.slots.register({name:'main',key:'image-style-advisor' as MainPanelId},AdvisorPage);}), 'image-style-advisor panel');
}
