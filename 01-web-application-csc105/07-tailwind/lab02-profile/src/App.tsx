import { useState } from 'react'
import './App.css'
import pfp from "./assets/pfp-pic.jpg";
import pfp2 from "./assets/pfp-pic2.jpg";
import pfp3 from "./assets/pfp-pic3.jpg";

interface ProfileProps {
  image: string;
  name: string;
  nickname: string;
  bio: string;
}

function ProfileCard({ image, name, nickname, bio }: ProfileProps) {
  const [isFollowed, setIsFollowed] = useState(false)

  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 m-4 p-8 rounded-2xl shadow-lg w-90">

      <div className='mb-5 flex items-center gap-3'>
        <img
          src={image}
          alt="profile picture"
          className="shadow-lg shadow-purple-500/50 w-20 h-20 rounded-full object-cover border-2 border-gray-300"
        />

        <div className='mb-2 flex flex-col'>
          <h2 className="text-xl text-gray-100 font-bold">
            {name}
          </h2>

          <p className='text-s text-gray-400'>
            {nickname}
          </p>
        </div>
      </div>

      <p className="mb-4 text-gray-300">
        {bio}
      </p>

      <button
        onClick={() => setIsFollowed(!isFollowed)}
        className={`text-white px-3 py-2 rounded-lg hover:scale-105 hover:shadow-2xl transition-all duration-150 ${
          isFollowed
            ? 'bg-gradient-to-r from-gray-600 to-gray-700'
            : 'bg-gradient-to-r from-blue-600 to-purple-600'
        }`}
      >
        {isFollowed ? 'Following' : 'Follow'}
      </button>

      <button
        className="border text-white px-3 py-2 rounded-lg m-3 hover:scale-105 hover:shadow-2xl transition-all duration-150"
      >
        Message
      </button>

    </div>
  )
}

function App() {
  return (
    <div className="relative min-h-screen flex justify-center items-center bg-gradient-to-br from-slate-100 via-blue-50 to-purple-100 overflow-hidden px-4 py-10">

      {/* background glow 1 */}
      <div className="absolute w-[500px] h-[500px] bg-purple-400 opacity-20 blur-[150px] rounded-full top-20 left-20"></div>

      {/* background glow 2 */}
      <div className="absolute w-[500px] h-[500px] bg-blue-400 opacity-20 blur-[150px] rounded-full bottom-20 right-20"></div>

      {/* cards */}
      <div className="relative flex flex-col items-center gap-6 sm:flex-row sm:flex-wrap sm:justify-center lg:gap-20">
        <ProfileCard
          image={pfp2}
          name="La Yaung Phyo"
          nickname="@layaung"
          bio="I am tall and handsome."
        />

        <ProfileCard
          image={pfp}
          name="Eaint Myat Noe"
          nickname="@eaintmyat"
          bio="I am a first year CS student."
        />

        <ProfileCard
          image={pfp3}
          name="Kim Taehyung"
          nickname="@v_v"
          bio="I sing better than Freddie."
        />
      </div>

    </div>
  )
}

export default App;