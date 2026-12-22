import React from 'react'
import Video from './Video'

const HomeHeroText = () => {
    return (
        <div className='font-[Font1] text-white pt-1 text-center'>
            <div className='text-[10vw] uppercase leading-[9vw] justify-center flex items-center'>
                L'étincelle
            </div>
            <div className='text-[10vw] uppercase leading-[9vw] justify-center flex items-center'>
                qui
                <div className='h-[8vw] w-[17vw] rounded-[999px] overflow-hidden'>
                    <Video className='rounded-[999px]'/>
                </div>
                génère
            </div>
            <div className='text-[10vw] uppercase leading-[9vw]  justify-center flex items-center'>
                la créativité</div>
        </div>
    )
}

export default HomeHeroText