export type Movie = {
    key: string,
    title: string,
    actors: string,
    year: string, // digit only string
}

const MovieCard = ({ title, actors, year }: Movie) => {


    return (
        <div>
            <h2>{title}</h2>
            <div /*considerate container*/>
                {actors.split(",").map((a) => <span key={a.trim()}>{a.trim()}</span>)}
            </div>
            <span>{year}</span>
        </div>
    )
}


export default MovieCard;