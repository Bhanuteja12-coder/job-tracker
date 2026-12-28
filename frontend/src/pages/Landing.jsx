import { Link } from 'react-router-dom'

const STAGES = [
    ['wishlist', 'Wishlist', 'roles you want to go for'],
    ['applied', 'Applied', ' sent, waiting to hear back'],
    ['interview', 'Interview', 'time to prepare'],
    ['offer', 'Offer', 'you did it'],
]

export default function Landing() {
    return (
        <main>
            <section className='hero' >
                <div>
                    <h1>
                        know where every application stands
                    </h1>
                    <p>
                        save each job, move it along as you hear back
                         and see your whole search on one screen.
                    </p>
                    <div className='actions' >
                        <Link className='button accent' to='/new'>
                            Add a job
                        </Link>
                        <Link className='button ghost' to='/dashboard'>
                            open dashboard
                        </Link>
                    </div>
                </div>
                <ol className='trail'>
                    {STAGES.map(([key, title, text]) => (
                        <li key={key} className={key}>
                            <strong> {title} </strong>
                            <span> {text} </span>
                        </li>
                    ))}
                </ol>
            </section>
            <section className='container features'>
                <div>
                    <h2>find it fast</h2>
                    <p>search by company, role, place, then filter and sort</p>
                </div>
                <div>
                    <h2>update in one tap</h2>
                    <p>change a status straight from the job card</p>
                </div>
                <div>
                    <h2>see your progress</h2>
                    <p>the dashboard counts what is in each stage</p>
                </div>
            </section>
        </main>
    )
}