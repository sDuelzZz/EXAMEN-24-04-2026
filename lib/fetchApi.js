export async function fetchApi() {
    try{
        const response = await fetch('https://fakestoreapi.com/products')
        const data = await response.json()
        return data
    }
    catch(error){
        console.error("Este ha sido el error: "+error)
    }
}