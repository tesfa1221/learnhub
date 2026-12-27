import {createFileRoute} from '@tanstack/react-router';
import {useHub} from '@/components/learnhub/store';
import {Shell,PageHeading,CourseCard,Empty,Access} from '@/components/learnhub/shared';
import {metadata} from '@/lib/learnhub-data';
export const Route=createFileRoute('/saved')({head:()=>metadata('Saved courses'),component:Saved});
function Saved(){const hub=useHub();const courses=hub.courses.filter(c=>hub.favorites.includes(c.id)&&c.status==='approved');return <Access role="student"><Shell title="Saved courses"><PageHeading title="For your next chapter." description="Good things are worth coming back to. Your saved courses, all in one place."/>{courses.length?<div className="course-grid">{courses.map(c=><CourseCard key={c.id} course={c}/>)}</div>:<Empty title="A space for future possibilities" text="Tap the heart on any course to keep it here for later."/>}</Shell></Access>;}
