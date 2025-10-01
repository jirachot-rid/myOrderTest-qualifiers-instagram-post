import './App.css'
import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEllipsisVertical, faHeart } from '@fortawesome/free-solid-svg-icons'
import posts from './posts.jsx'

function App() {
  const [likeAction, setLikeAction] = useState(posts[0].likeAction);
  const [bookmarkAction, setBookmarkAction] = useState(posts[0].bookmarkAction);
  const [indexImg, setIndexImg] = useState(0);

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gray-200">
        <div className="min-h-screen bg-white w-[360px]">
          <div className='flex w-full p-4 items-center'>
            <div className="flex items-center">
              <div className="w-10 h-10 mr-4 rounded-full p-[2px] bg-gradient-to-b from-[#CC52DC] via-[#DA5572] via-[#DE7F3F] via-[#DCB148] to-[#FFFFFF]">
                <img className="w-full h-full rounded-full hover:cursor-pointer" src="https://i.showdown.space/e01/sky.jpeg" alt="avatar" />
              </div>

              <div className='font-display text-sm hover:cursor-pointer'>
                travel_desh
              </div>
            </div>
            <div className='flex justify-end w-full hover:cursor-pointer'>
              <FontAwesomeIcon icon={faEllipsisVertical} />
            </div>
          </div>
          <div className='w-[360px] h-[360px]'>
            <img className="w-full h-full object-cover" src="https://i.showdown.space/e01/beach.jpeg" alt="post" />
          </div>
          <div className="flex justify-between items-center">
            <div className='flex p-3 justify-item-start w-full hover:cursor-pointer place-content-start' onClick={() => setLikeAction(!likeAction)}>
              <img src="https://i.showdown.space/e01/heart.svg" className="w-6 h-6" alt="like"></img>
            </div>
            <div className='flex p-3 justify-item-center place-content-center w-full items-center'>
              {posts[0].postImage.map((_, index) => {
                return index === indexImg ?
                  <div key={index} className="w-1.5 h-1.5 mx-0.5 rounded-full bg-blue-500"></div>
                  : index === posts[0].postImage.length - 1 ?
                  <div key={index} className="w-0.5 h-0.5 mx-0.5 rounded-full bg-gray-300"></div>
                  :
                  <div key={index} className="w-1 h-1 mx-0.5 rounded-full bg-gray-300 items-end"></div>
              })}

            </div>
            <div className='flex px-3 justify-items-end w-full hover:cursor-pointer place-content-end'>
              <img src="https://i.showdown.space/e01/bookmark.svg" className="w-6 h-6" alt="bookmark"></img>
            </div>
          </div>
          <div>
            <div className='font-display text-xs px-3 font-bold hover:cursor-pointer'>
              {posts[0].likes.toLocaleString()} likes
            </div>
          </div>
          <div className="flex font-display text-xs p-3">
            <div className="font-bold mr-2 text-xs hover:cursor-pointer">{posts[0].username}</div>
            <div className="w-3/5 line-clamp-1">{posts[0].caption}</div>
            <div className="mr-2 text-xs text-gray-400 hover:cursor-pointer">...more</div>
          </div>
          <div className="flex font-display text-sm px-3 text-gray-400 hover:cursor-pointer">
            View all {posts[0].comments.toLocaleString()} comments
          </div>
        </div>
      </div>
    </>
  )
}

export default App