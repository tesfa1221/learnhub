/* Leave-one-out evaluation over the 6 algorithm variants.
   Kept behaviourally identical to src/lib/recommendations.ts evaluate(). */

import { recommend, metrics, type RecUser, type RecCourse, type RecInteraction } from './recommendations';

export type VariantResult = { name: string; precision: number; recall: number; f1: number; samples: number };

export function evaluate(users: RecUser[], courses: RecCourse[], interactions: RecInteraction[]): VariantResult[] {
 const variants=[['Content-based',0,1],['Collaborative',1,0],['Hybrid 60 / 40',.6,.4],['Hybrid 50 / 50',.5,.5],['Hybrid 40 / 60',.4,.6],['Hybrid 70 / 30',.7,.3]] as const;
 const students=users.filter(u=>u.role==='student'&&u.active);
 return variants.map(([name,cf,cbf])=>{const results=students.flatMap(u=>{const own=interactions.filter(x=>x.userId===u.id);const held=own.at(-1);if(!held||own.length<4)return [];const train=interactions.filter(x=>x!==held);const known=own.filter(x=>x!==held).map(x=>x.courseId);return [metrics(recommend(u,courses,train,known,cf,cbf,3).map(x=>x.course.id),[held.courseId],3)];});const avg=(key:'precision'|'recall'|'f1')=>results.reduce((s,r)=>s+r[key],0)/(results.length||1);return {name,precision:avg('precision'),recall:avg('recall'),f1:avg('f1'),samples:results.length};});
}
