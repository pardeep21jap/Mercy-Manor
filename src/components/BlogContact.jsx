import React from 'react'

function BlogContact({ topic = "our home care services" }) {
  return (
    <>
      <strong className='bold-title'>Contact Mercy Manor Health Care</strong>
      <p className='allp'>If you would like to learn more about {topic}, get in touch with our team today.<br></br>
        Phone: <a href="tel:+16046131246">604-613-1246</a><br></br>
        Email: <a href="mailto:info@mercymanor.ca">info@mercymanor.ca</a><br></br>
        Website: <a href="https://www.mercymanor.ca">www.mercymanor.ca</a>
      </p>
    </>
  )
}

export default BlogContact
