import React from "react";
import "./VideoSection.css";

const VideoSection = () => {
  return (
    <section className="video-section">
      <div className="video-content">
        <div className="video-wrapper">
          <video
            src="/videos/AnpurnaAataShort.mp4"
            autoPlay
            loop
            muted
            playsInline
            controls={true} // hide controls for ad feel, set to true if you want controls
          />
        </div>

        <div className="video-desc-wrapper">
          <h2 className="video-title">
            Experience the Freshness of <span>Anpurna Atta</span>
          </h2>
          <p className="video-subtitle">
            Watch how our <b>chakki-fresh atta</b> is crafted with love and care
            to bring <i>soft, flavorful rotis</i> to your family.
          </p>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
