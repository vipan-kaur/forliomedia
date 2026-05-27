// import React from 'react'
// import homevideo from '../../assets/homevideo.mp4'

// export default function HomeVideo() {
//   return (
//     <div className="fixed inset-0 -z-10 overflow-hidden">
//       <video
//         className="absolute inset-0 h-full w-full object-cover"
//         src={homevideo}
//         autoPlay
//         muted
//         loop
//         playsInline
//       />
//       <div className="absolute inset-0 bg-black/10" />
//     </div>
//   )
// }
import React from 'react'
import homevideo from '../../assets/homevideo.mp4'

export default function HomeVideo() {
  return (
    <div className="">
      <video
        className="w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src={homevideo} type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-black/20" />
    </div>
  )
}