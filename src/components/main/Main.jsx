import React from 'react'
import './Main.css'
import { assets } from '../../assets/assets'


const Main = () => {
  return (
    <div className='main'>

        <div className="nav">
<p>Gemini</p>
<img src={assets.user_icon} alt="" />
        </div>


<div className="main-container">
<div className="greet">
    <p><span>Hello,Dev</span></p>
<p>How can I Help you today</p>
</div>

<div className="cards">

<div className="card">
    <p>Suggest beutiful places</p>
    <img src={assets.compass_icon} alt="" />
</div>
<div className="card">
    <p>Briefly summarize this concept</p>
    <img src={assets.bulb_icon} alt="" />
</div>

<div className="card">
    <p>Brainstorm teambond activities for work</p>
    <img src={assets.message_icon} alt="" />
</div>

<div className="card">
    <p>Improve readerbility of following code</p>
    <img src={assets.code_icon} alt="" />
</div>
</div>
 
 <div className="main-bottom">
<div className="search-box">
<input type="text" placeholder='Enter a Prompt here' />

<div>
<img src={assets.gallery_icon} alt="" />
<img src={assets.mic_icon} alt="" />
<img src={assets.send_icon} alt="" />

</div>
</div>

<p className='bottom-info'>
    Gemini is an AI and can make mistakes
</p>
 </div>


</div>

    </div>
  )
}

export default Main
