interface CardProps{

    title:string;

    value:string|number;

    detail?: string;

}

const Card=({title,value,detail}:CardProps)=>{

    return(

        <div className="dashboard-card rounded-[1.75rem] border border-slate-200 bg-white/95 p-6 shadow-[0_20px_50px_rgba(15,23,42,0.08)] transition-transform duration-300 hover:-translate-y-0.5">

            <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">

                {title}

            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">

                {value}

            </h2>

            {detail && <p className="mt-2 text-xs text-slate-500">{detail}</p>}

        </div>

    );

};

export default Card;