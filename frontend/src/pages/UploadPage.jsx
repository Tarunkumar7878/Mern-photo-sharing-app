
import axios from 'axios'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API_URL from '../api'

 function UploadPage() {
    const navigate = useNavigate(); 
    const [selectedImage, setSelectedImage] = useState(null);
     const [successMessage, setSuccessMessage] = useState('');

    const  handleSubmit = async (e)=>{
    e.preventDefault();
    const formData = new FormData(e.target);
    axios.post(`${API_URL}/create-post`, formData)


     .then(res=>{
        console.log(res.data);
        

        // Clear the form after successful submission
        e.target.reset();
        setSelectedImage(null);

        // nevigate to the home page after a delay of 2 seconds
       setSuccessMessage('Post created successfully!');

        setTimeout(()=>{
            navigate('/');
        },2000)

    }).catch((err) => {
    console.log(err.response.data);
     });
    
 }    
            
    return(
        <div className='px-4 sm:px-6 lg:px-8'>
        <section className="mx-auto mt-6 w-full max-w-md rounded-xl border p-4 sm:mt-10 sm:p-6">

           <h1 className="font-bold text-3xl text-center mb-1"> Create post </h1>
        <form onSubmit={handleSubmit} action="" className="flex flex-col gap-4">

            <div className='flex flex-col gap-2'>
                <span className="font-medium ">Photo</span> 

             <label className="flex w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gray-300 p-8 text-center hover:border-green-500">             
            <input   type="file" className=' p-8  ' id="image" name="image" accept="image/*" onChange={(e) => setSelectedImage(e.target.files[0])} /> 
           
            <span className="text-sm text-gray-500 p-2">jpg or Png</span>
            
             </label>

        </div>

        <label htmlFor="caption" className="font-medium"> Caption</label>

        <input className="p-2 rounded-md  border-gray-300 " type="text" id="caption" name="caption"  placeholder="Enter caption" />
          
          {selectedImage && (
        <p className="text-sm text-gray-600">
       Selected: {selectedImage.name}
       </p>
    )}

         {successMessage && (
            <p className='text-green-500 text-center'>{successMessage}</p>
         )}
        <button className='bg-green-300 p-2 rounded-3xl hover:bg-green-700 cursor-pointer' type="submit">Submit</button>

        </form>
        
        </section>
        </div>
    )
}
export default UploadPage;