// import { fetchApi } from "@/lib/fetchApi"

// const datos = await fetchApi()
// const listaDatosApi = datos

export default function Productos({title, price, img, description}) {


    // console.log(listaDatosApi)

    return (
        <div className="w-60 h-94 bg-black text-white rounded-xl flex flex-col gap-4 justify-center items-center text-center">
            <h1 className="font-bold">{title}</h1>
            <img src={img} alt="" className="w-30 border border-white shadow-lg shadow-white"/>
            <h1 className="text-2xl">{price} €</h1>
            <p className="hidden" id="descri">{description}</p>
        </div>
    )
}