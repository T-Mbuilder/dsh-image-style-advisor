import assert from 'node:assert/strict';
import {validateReport} from '../src/analyze.ts';
const report={total:80,summary:'协调清爽',scores:[['发型',16,20],['穿搭',20,25],['妆容',16,20],['色彩协调',16,20],['照片呈现',12,15]].map(([name,score,max])=>({name,score,max,evidence:'照片清晰可见',analysis:'层次协调。'})),plan:{hair:{style:'自然层次',steps:['修整发尾']},outfit:{style:'简洁层搭'},makeup:{look:'轻透底妆'}}};
assert.equal(validateReport(report),report);
assert.throws(()=>validateReport({...report,total:79}),/总分/);
assert.throws(()=>validateReport({...report,scores:report.scores.map((x,i)=>i?x:{...x,score:21})}),/发型/);
assert.throws(()=>validateReport({...report,plan:{...report.plan,makeup:undefined}}),/makeup/);
console.log('评分报告验证：4/4 项通过');
