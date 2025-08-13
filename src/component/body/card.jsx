export function Card(props){
    return <>
            <div className="h-max  mx-5 shrink-0 rounded-tl-lg cursor-pointer  ">
                        <div className= {`${props.image} h-60 bg-cover bg-center rounded-tl-lg rounded-tr-lg  border-gray flex-1`}>
                        </div>
                        <div className="my-4">
                            
                            <div className="text-lg font-bold my-2 mx-2 text-white flex-1">
                                {props.nom}
                            </div>
                        </div>
                </div>

    </>
}