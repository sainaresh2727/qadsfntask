import React from 'react'

function Faqs() {
  return (
    <>
    <div className='TeamBraedCum' id='TeamBraedCum'>
    <h6 className='my-auto'>TEAM</h6>
    
    <div className='breadcrumb Breadcmcontent' id='Breadcmcontent'>
    <p className='my-auto breadcrumb-item ' style={{color:"black"}}>Pages</p>
    <p className='my-auto breadcrumb-item' style={{color:"blue"}}>Faqs</p>
    </div>
    </div>
    
    <div id='FaqsGrandParent' className='text-center mt-4'>
    <div className='' id='QuestionsPara'>
    <h2>FREQUANTLY ASKED QUESTIONS</h2>
    <p style={{color:"black"}}>If You Can Find Answer to Your Questions in our FAQ, You Can Always Contact Us or Email Us. We Will Answer You Shortly.</p>
    </div>

    <div id='FaqsContactParent'>
    <div className='FaqsContact1'>
    <i class="fa-solid fa-envelope"></i>
    <p>Email Us</p>
    </div>
    <div className='FaqsContact2'>
    <i class="fa-brands fa-twitter"></i>
    <p>Send Us Tweet</p>
    </div>
    </div>

    </div>

    <div className='row mt-3 p-2'>
    
    <div className="col-lg-4" id='ColFasanw1'>
    <div className='text-center'>
    <h6><span><i class="fa-solid fa-question"></i></span> General Questions</h6>
    </div>
    <div className="accordion mt-3">
    {/* FIRST QUESTIONS */}
    <div className="accordion-item mb-3">
    <h2 className='accordion-header'>
    <button className='accordion-button' type='button' data-bs-toggle='collapse' data-bs-target='#Question1'>What is Your Return Policy</button>
    </h2>
    <div id="Question1" className="accordion-collapse collapse show" data-bs-parent="#faqAccordion">
    <div className="accordion-body">
    You can return any item within 7 days of purchase.
    </div>
    </div>
    </div>
    {/* SECOND QUESTIONS */}
    <div className="accordion-item mb-3">
    <h2 className='accordion-header'>
    <button className='accordion-button' type='button' data-bs-toggle='collapse' data-bs-target='#Question12'>Why do we use it?</button>
    </h2>
    <div id="Question12" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
    <div className="accordion-body">
   The new common language will be more simple and regular than the existing European languages. It will be as simple as Occidental; in fact, it will be Occidental. To an English person, it will seem like simplified English, as a skeptical Cambridge friend of mine told me what Occidental is.
    </div>
    </div>
    </div>
    {/* THIRD QUESTION */}
    <div className="accordion-item mb-3">
    <h2 className='accordion-header'>
    <button className='accordion-button' type='button' data-bs-toggle='collapse' data-bs-target='#Question13'>Where does it come from?</button>
    </h2>
    <div id="Question13" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
    <div className="accordion-body">
   he wise man therefore always holds in these matters to this principle of selection: he rejects pleasures to secure other greater pleasures, or else he endures pains to avoid worse pains.But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete.
    </div>
    </div>
    </div>
    {/* FOURT QUESTION */}
    <div className="accordion-item mb-3">
    <h2 className='accordion-header'>
    <button className='accordion-button' type='button' data-bs-toggle='collapse' data-bs-target='#Question14'>Where can i get Some?</button>
    </h2>
    <div id="Question14" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
    <div className="accordion-body">
    Lorem ipsum dolor, sit amet consectetur adipisicing elit. Provident quidem qui fuga laboriosam praesentium deserunt odio perferendis, dignissimos quos repellendus consequuntur cupiditate minima officiis fugit, laborum accusamus alias nihil! Porro?
    </div>
    </div>
    </div>

    </div>
    </div>

    <div className="col-lg-4">
    <div className='text-center'>
    <h6><i class="fa-solid fa-user"></i> Manage Account</h6>
    </div>
    <div className='accordion mt-3'>
    {/* QUESTION 1 */}
    <div className="accordion-item mb-3">
    <h2 className='accordion-header'>
    <button className='accordion-button' type='button' data-bs-toggle='collapse' data-bs-target='#Question21'>How can I update my profile?</button>
    </h2>
    <div id="Question21" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
    <div className="accordion-body">
   You can update your profile details by navigating to the Account Settings page. Click on Edit Profile, make the necessary changes, and save to update your information.
    </div>
    </div>
    </div>

    {/* QUESTION 2 */}
    <div className="accordion-item mb-3">
    <h2 className='accordion-header'>
    <button className='accordion-button' type='button' data-bs-toggle='collapse' data-bs-target='#Question22'>How do I change my password?</button>
    </h2>
    <div id="Question22" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
    <div className="accordion-body">
    How do I change my account password?
    </div>
    </div>
    </div>

    {/* QUESTION 3 */}
    <div className="accordion-item mb-3">
    <h2 className='accordion-header'>
    <button className='accordion-button' type='button' data-bs-toggle='collapse' data-bs-target='#Question23'>How can I deactivate or my account?</button>
    </h2>
    <div id="Question23" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
    <div className="accordion-body">
   In the Account Preferences section, you will find the option to Deactivate or Delete Account. Follow the instructions to complete the process permanently.
    </div>
    </div>
    </div>
    
    {/* QUESTION 4 */}
    <div className="accordion-item mb-3">
    <h2 className='accordion-header'>
    <button className='accordion-button' type='button' data-bs-toggle='collapse' data-bs-target='#Question24'>What should I do if I forget my login?</button>
    </h2>
    <div id="Question24" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
    <div className="accordion-body">
    What should I do if I forget my login credentials?
    </div>
    </div>
    </div>
    </div>
    </div>

    <div className='col-lg-4'>
    <div className='text-center'>
    <h6><i class="fa-solid fa-shield"></i> Privacy & Security</h6>
    </div>
    <div className="accordion mt-3">
    
    {/* QUESTION 1 */}
    <div className="accordion-item mb-3">
    <h2 className='accordion-header'>
    <button className='accordion-button' type='button' data-bs-toggle='collapse' data-bs-target='#Question31'>How is my personal data protected?</button>
    </h2>
    <div id="Question31" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
    <div className="accordion-body">
   We use advanced encryption and security protocols to protect your personal information from unauthorized access, misuse, or disclosure.
    </div>
    </div>
    </div>

    {/* QUESTION 2 */}
    <div className="accordion-item mb-3">
    <h2 className='accordion-header'>
    <button className='accordion-button' type='button' data-bs-toggle='collapse' data-bs-target='#Question32'>Who can see my profile information?</button>
    </h2>
    <div id="Question32" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
    <div className="accordion-body">
    Only authorized users and systems can access your profile data. You can also control visibility through your privacy settings.
    </div>
    </div>
    </div>

    {/* QUESTION 3 */}
     <div className="accordion-item mb-3">
    <h2 className='accordion-header'>
    <button className='accordion-button' type='button' data-bs-toggle='collapse' data-bs-target='#Question33'>How can I enable 2FCA?</button>
    </h2>
    <div id="Question33" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
    <div className="accordion-body">
    Go to Security Settings in your account and enable Two-Factor Authentication. This adds an extra layer of protection during login.
    </div>
    </div>
    </div>

    {/* QUESTION 4 */}
     <div className="accordion-item mb-3">
    <h2 className='accordion-header'>
    <button className='accordion-button' type='button' data-bs-toggle='collapse' data-bs-target='#Question34'>Who can view my profile?</button>
    </h2>
    <div id="Question34" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
    <div className="accordion-body">
    Only authorized access based on your privacy settings.
    </div>
    </div>
    </div>
    </div>
    </div>
   
    </div>

    </>
  )
}

export default Faqs