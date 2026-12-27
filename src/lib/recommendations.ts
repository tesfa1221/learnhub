import type { Course, Interaction, User } from './learnhub-data';
/* BEHAVIOURAL PARITY CONTRACT: this file and server/src/recommendations.ts must stay
   behaviourally identical (same formulas, thresholds, ordering, reason strings).
   Server tests assert identical outputs between the two implementations; change both
   together or the parity suite fails. */
export type Vector = Record<string, number>;
export function cosine(a: Vector,b: Vector) { const dot=Object.keys(a).reduce((v,k)=>v+(a[k]??0)*(b[k]??0),0); const norm=(x:Vector)=>Math.sqrt(Object.values(x).reduce((s,v)=>s+v*v,0)); return dot/(norm(a)*norm(b)||1); }
export function validateWeights(cf:number,cbf:number) {return Number.isFinite(cf)&&Number.isFinite(cbf)&&cf>=0&&cbf>=0&&Math.abs(cf+cbf-1)<0.000001;}
function normalize(scores:Vector) {const max=Math.max(0,...Object.values(scores));return Object.fromEntries(Object.entries(scores).map(([k,v])=>[k,max?v/max:0]));}
export function recommend(user:User,courses:Course[],interactions:Interaction[],enrolled:string[],cf=.6,cbf=.4,k=6) {
 if(!user.active||user.role!=='student') return [];
 if(!validateWeights(cf,cbf)) throw new Error('Recommendation weights must total 100%.');
 const matrix:Record<string,Vector>={}; interactions.forEach(x=>{const row=matrix[x.userId]??{};row[x.courseId]=(row[x.courseId]??0)+x.weight;matrix[x.userId]=row;});
 const mine=matrix[user.id]??{}; const profile:Vector=Object.fromEntries(user.interests.map(x=>[x,1]));
 courses.forEach(c=>{if(mine[c.id]) [c.category,...c.tags].forEach(t=>profile[t]=(profile[t]??0)+(mine[c.id]??0)/10);});
 const neighbors=Object.entries(matrix).filter(([id])=>id!==user.id).map(([id,row])=>({id,row,similarity:cosine(mine,row)})).filter(n=>n.similarity>.05).sort((a,b)=>b.similarity-a.similarity).slice(0,20);
 const eligible=courses.filter(c=>c.status==='approved'&&!enrolled.includes(c.id));const content:Vector={};const collab:Vector={}; const counts:Vector={};
 eligible.forEach(c=>{content[c.id]=cosine(profile,Object.fromEntries([c.category,...c.tags].map(t=>[t,1])));const relevant=neighbors.filter(n=>(n.row[c.id]??0)>0);counts[c.id]=relevant.length;collab[c.id]=relevant.reduce((s,n)=>s+n.similarity*(n.row[c.id]??0),0)/(relevant.reduce((s,n)=>s+n.similarity,0)||1);});
 const ns=normalize(collab),nc=normalize(content);const cold=interactions.filter(x=>x.userId===user.id).length<3;
 const scored=eligible.map(course=>{const a=ns[course.id]??0,b=nc[course.id]??0;const matches=user.interests.includes(course.category);return {course,score:cold?b:cf*a+cbf*b,method:cold?'content':'hybrid',reason:cold||matches||a===0?`Matches your interest in ${course.category}.`:`${counts[course.id]??0} similar learners enjoyed this course.`,cf:a,cbf:b};}).filter(x=>x.score>0).sort((a,b)=>b.score-a.score);
 const chosen=scored.slice(0,k);if(cold&&chosen.length<k){const ids=chosen.map(x=>x.course.id);eligible.filter(c=>!ids.includes(c.id)).sort((a,b)=>(b.students*b.rating)-(a.students*a.rating)).slice(0,k-chosen.length).forEach(course=>chosen.push({course,score:0,method:'popular',reason:'Popular among students on LearnHub.',cf:0,cbf:0}));}return chosen;
}
export function metrics(predicted:string[],actual:string[],k:number) {const hits=predicted.slice(0,k).filter(id=>actual.includes(id)).length;const precision=hits/k,recall=actual.length?hits/actual.length:0;return {precision,recall,f1:precision+recall?2*precision*recall/(precision+recall):0};}
export function evaluate(users:User[],courses:Course[],interactions:Interaction[]) {
 const variants=[['Content-based',0,1],['Collaborative',1,0],['Hybrid 60 / 40',.6,.4],['Hybrid 50 / 50',.5,.5],['Hybrid 40 / 60',.4,.6],['Hybrid 70 / 30',.7,.3]] as const;
 const students=users.filter(u=>u.role==='student'&&u.active);
 return variants.map(([name,cf,cbf])=>{const results=students.flatMap(u=>{const own=interactions.filter(x=>x.userId===u.id);const held=own.at(-1);if(!held||own.length<4)return [];const train=interactions.filter(x=>x!==held);const known=own.filter(x=>x!==held).map(x=>x.courseId);return [metrics(recommend(u,courses,train,known,cf,cbf,3).map(x=>x.course.id),[held.courseId],3)];});const avg=(key:'precision'|'recall'|'f1')=>results.reduce((s,r)=>s+r[key],0)/(results.length||1);return {name,precision:avg('precision'),recall:avg('recall'),f1:avg('f1'),samples:results.length};});
}
export function canCertify(lessonIds:string[],completed:string[],quizScore:number,passing:number) {return lessonIds.length>0&&lessonIds.every(id=>completed.includes(id))&&quizScore>=passing;}
export function gradeQuiz(correct: number[], answers: number[]) {
  if (correct.length === 0 || correct.length !== answers.length) return 0;
  const hits = correct.filter((v, i) => v === answers[i]).length;
  return Math.round((hits / correct.length) * 100);
}
