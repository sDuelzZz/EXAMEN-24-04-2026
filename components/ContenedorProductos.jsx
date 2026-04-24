import { fetchApi } from "@/lib/fetchApi"
import Productos from "./Productos"
import BotonDescripcion from "./BotonDescripcion"

const datos = await fetchApi()
const listaDatosApi = datos

export default async function ContenedorProductos() {
    console.log(listaDatosApi)

    return (


        <ul className="grid grid-cols-6 gap-8">

            {
                listaDatosApi.map(p => <li key={p.id}> <Productos title={p.title} price={p.price} img={p.image} description={p.description} /> <BotonDescripcion description={p.description}/>  </li>)
            }

        </ul>

    )
}