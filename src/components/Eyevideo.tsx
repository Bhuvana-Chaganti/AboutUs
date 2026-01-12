const EyeVideo = () => {
  return (
    <div className="eye-wrapper">
      {/* Full Eye Image */}
      <img
        src="/eye.png"
        alt="Eye"
        className="eye-image"
      />

      {/* Iris Video */}
      <div className="iris-mask">
        <video
          src="/theme-reveal.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="iris-video"
        />
      </div>
    </div>
  );
};

export default EyeVideo;
