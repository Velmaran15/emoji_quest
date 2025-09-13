import React from 'react'
import { fetchGifs } from '@/lib/giphy'

interface Props {
    query: string
}

const Gifgrid:React.FC<Props> = ({query}) => {

    const [gifs, setgifs] = React.useState([])
    const [loading, setloading] = React.useState(true)

    React.useEffect(() => {
        const getGifs = async () => {
            setloading(true);

            try{
                const res = await fetchGifs(query) 
                setgifs(res);
            }catch(error){
                console.log(error);
            }finally{
                setloading(false);
            }
        }
        getGifs();
    },[query])

    if (loading) return <div>Loading...</div>

  return (
    <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4'>
        {
            gifs.map((gif:any) => (
                <div key={gif.id} className='px-1'>
                    <img src={gif.images.fixed_height.url} alt={gif.title} className='rounded-md overflow-hidden'/>
                </div>
            ))
        }
       
    </div>
  )
}

export default Gifgrid