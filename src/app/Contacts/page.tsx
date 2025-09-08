import React from 'react'

const Contact = () => {
  return (
    <form className='container  w-200 h-150 m-10 p-8 bg-gray-100 shadow-2xs rounded-2xl'>
      <h1 className='font-bold text-3xl text-red-500 '>Add to Comments</h1>
    <div className='p-4'>We're glad you have chosen to leave a comment. Please keep in mind that all comments are moderated according to our privacy policy, and all links are nofollow. Do NOT use keywords in the name field. Let's have a personal and meaningful conversation.</div>
   <div className='box shadow-2xs ' >
    <input type='text' className='bg-white w-150 h-30 p-4 m-3' name='comment' placeholder='Your comment '/>
    <input type="password" className='bg-white w-150 h-10 p-4 m-3 '  placeholder='password' />
     <input type="email" className='bg-white w-150 h-10 p-4 m-3 '  placeholder='Your Email Address' />
  
</div>
<div  className='box m-3'>
     <input type='checkbox' className='bg-amber-600  m-2' />Save my name, email, and website in this browser for the next time I comment.
</div>
<button className='border-1 rounded-2xl p-3 bg-red-500 w-25  '>submit</button>
    </form>
    
  )
}

export  default Contact;
