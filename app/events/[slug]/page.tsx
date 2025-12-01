import BookEvent from "@/components/BookEvent";
import EventCard from "@/components/EventCard";
import { IEvent } from "@/database";
import { getSimilarEventsBySlug } from "@/lib/actions/event.actions";
import Image from "next/image";
import { notFound } from "next/navigation";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
const EventDetailsItem =({icon, alt, label}: {icon: string; alt: string; label: string})=>(
    <div className="flex gap-2 items-center"  >
<Image src={icon} alt={alt} width={17} height={17}/>
<p>{label}</p>
    </div>
)
const EventAgenda = ({agendaItems}: {agendaItems: string[]})=>( 
    <div className="agenda">
       <h2> Agenda</h2>
       <ul>
        { agendaItems.map((item) => (
                <li key={item}> {item}</li>
            ))
        }
        </ul> 
    </div> 
)

const EventTags =({tags}: {tags: string[]}) =>(
    
    <div className="flex flex-row gap-1.5 flex-wrap">
{tags.map((tag) => (
<div className="pill" key={tag}>{tag}</div>
))}
    </div>
);


const EventDetailsPage =  async  ({params}: {params: Promise<{slug: string}>} ) => {
    const {slug} = await params;
    const request = await fetch(`${BASE_URL}/api/events/${slug}`);

    const { data: { description, organizer, image, overview, date, time, location, mode, agenda, audience, tags}} = await request.json();

    if(!description) return notFound();
         
    const  bookings = 10;
    const similarEvents: IEvent[] =await getSimilarEventsBySlug(slug);
    
    return (
 <section id="event">
    <div className="header">
        <h1>Event description</h1>
            <p>{description}</p>
    </div>
    <div className="details">
        <div className="content">
            <Image src={image} width={800} height={800} alt="event-image" className="banner"/>

            <section className="flex flex-col gap-2">
                <h2>Overview</h2>
                <p>{overview}</p>
            </section>

            <section className="flex-col flex gap-2">
                <h2>Event Dettails</h2>
                <EventDetailsItem icon="/icons/calendar.svg" alt="date" label={date}/>
                <EventDetailsItem icon="/icons/clock.svg" alt="date" label={time}/>
                <EventDetailsItem icon="/icons/pin.svg" alt="date" label={location}/>
                <EventDetailsItem icon="/icons/mode.svg" alt="date" label={mode}/>
                <EventDetailsItem icon="/icons/audience.svg" alt="date" label={audience}/>
            </section>

<EventAgenda agendaItems={agenda}/>

<section className="flex-col gap-2">
    <h2>About the organizer</h2>
<p>{organizer}</p>
</section>



<EventTags tags={tags} />

        </div>

        <aside className="booking">
            <div className="signup-card">
                <h2>Book Your Spot</h2>
                { bookings > 0? (
                    <p className="text-sm">
                        Join {bookings} people who have already booked their spot!
                    </p>
                ):
                (
                <p className="text-sm">
                    Be the first to book your!
                </p> 
                )
            }
            <BookEvent/>
            </div>
            </aside>    </div>

            <div className="flex w-ful flex-col gap--4 pt-20">
                <h2>Similar Event</h2>
                <div className="event grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {
                        similarEvents.length > 0 && similarEvents.map((similarEvent: IEvent)=>(
                            <EventCard key={similarEvent.title} {...similarEvent}/>
                        ))
                    }
                </div>
            </div>
 </section>
    )
}

export default EventDetailsPage