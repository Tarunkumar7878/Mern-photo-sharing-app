 import axios from 'axios'
 import Postcard from '../component/postcard'
 import  {useState ,useEffect} from 'react'
 import API_URL from '../api'



    



function FeedPage() {

    const [posts, setposts]=useState([
      {
        _id :1,
        image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLoFmFAeP1KdNYyp6i0A4EAo_dy9m0opwhjO5iH08uog&s=10',
        caption: 'Sample caption 1'
      }

    ])

useEffect(()=>{

    axios.get(`${API_URL}/getposts`).then(res=>{
        setposts(res.data.posts)
    }).catch(err=>{
        console.log(err)
    })

},[])

    


  return (
    <section className="mx-auto w-full max-w-5xl border ">
      <h1 className="text-2xl text-center font-bold m-10 ">Photo feed</h1>
     {posts.map((post)=>{
        return (
        <Postcard 
        key={post._id}
        image={post.image}
        caption={post.caption}
        />
        )

     })}
    </section>
  )
}

export default FeedPage