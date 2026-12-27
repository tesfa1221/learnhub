import {createFileRoute,Link} from '@tanstack/react-router';
import {useHub} from '@/components/learnhub/store';
import {Shell,PageHeading,LearningCard,Empty,Access} from '@/components/learnhub/shared';
import {metadata} from '@/lib/learnhub-data';
export const Route=createFileRoute('/learning')({head:()=>metadata('My learning'),component:Learning});
function Learning(){const hub=useHub();const courses=hub.courses.filter(c=>hub.myEnrolled.includes(c.id));return <Access role="student"><Shell title="My learning"><PageHeading title="Your learning, your pace." description="Every lesson is a step toward the person you want to become." action={<Link to="/courses" className="btn primary">Explore courses</Link>}/>{courses.length?<div className="learning-grid">{courses.map(c=><LearningCard key={c.id} course={c}/>)}</div>:<Empty title="Your journey is just beginning" text="Enroll in a course that sparks your curiosity."/>}</Shell></Access>;}
