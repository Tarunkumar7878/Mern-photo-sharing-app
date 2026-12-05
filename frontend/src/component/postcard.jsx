function Postcard({caption,image}) {
    console.log("IMAGE URL:", image);
  return (
    <div className="rounded-xl  p-4">
        <img className="w-full object-cover  h-full rounded-lg" src={image} alt="Sample" />
      <p className='mt-3  word-break text-gray-700'>{caption}</p>
    </div> 
  )
}

export default Postcard;