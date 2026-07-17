function VideoSection() {
  return (
    <section id="frame-143" aria-label="video-heading">
      <h2 id="video-heading">How Planetary Data Helps Us Understand Space</h2>
      <p>
        Planetary science goes beyond images. Comparing{' '}
        <span className="highlight">mass, diameter, gravity,</span> and{' '}
        <span className="highlight">density</span>, we gain insight into how
        planets form, behave, and interact within the solar system.
      </p>

      <div className="video-container">
        <video autoPlay muted loop playsInline>
          <source
            src="https://raw.githubusercontent.com/Doxxxxie/IMAGES-FOR-CAPSTONE-PROJECT/main/56fe3bc9-a3e0-4739-a8cc-94d2d5c5ceb6.mp4"
            type="video/mp4"
          />
          Your browser doesn't support this video.{' '}
          <a href="https://www.pexels.com/download/video/31226586/">
            Download it here
          </a>{' '}
          instead.
        </video>
      </div>
    </section>
  );
}

export default VideoSection;