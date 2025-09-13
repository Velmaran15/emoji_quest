import React from "react"
import Gifgrid from "@/components/ui/Gifgrid"
import Search from "@/components/ui/Search"

const Home = () => {

    const [query, setquery] = React.useState('')


  return (

    <div className="gap-8 p-4 w-full max-w-4xl mx-auto text-center space-y-4 ">
        <h1 className="text-3xl font-bold">Gif Quest</h1>
        <Search query={query} setquery={setquery}/>
        <Gifgrid query={query} />
    </div>
  )
}

export default Home