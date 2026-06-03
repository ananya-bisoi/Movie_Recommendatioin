function Hero() {

  return (

    <div
      className="
        h-screen 
        bg-cover 
        bg-center 
        flex items-center
        px-4 sm:px-6 md:px-10
      "
      style={{
        backgroundImage:
          "url('https://wallpapers.com/images/featured/netflix-background-gs7hjuwvv2g0e9fj.jpg')",
      }}
    >

      <div className="max-w-xl">

        <h1 className="
          text-3xl sm:text-4xl md:text-5xl lg:text-6xl
          font-bold
          mb-4 sm:mb-5
          leading-tight
        ">
          Unlimited movies,
          TV shows and more.
        </h1>

        <p className="
          text-sm sm:text-base md:text-lg
          text-gray-300
          mb-6
        ">
          AI Powered Netflix Movie Recommendation System
        </p>

        <button className="
          bg-red-600
          px-4 sm:px-6
          py-2 sm:py-3
          rounded
          hover:bg-red-700
          transition
          text-sm sm:text-base
        ">
          Explore Now
        </button>

      </div>

    </div>

  )
}

export default Hero