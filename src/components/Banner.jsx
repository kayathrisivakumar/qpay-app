import React from 'react';

const Banner = ({ 
  title, 
  subtitle, 
  buttonText, 
  image, 
  imageAlt = "Banner Image",
  titleSpan 
}) => {
  return (
    <section className="qp_banner">
      <div className="qp_banner_content">
        <h1 className="qp_banner_title qp_text_white">
          {title}
          {titleSpan && <span>{titleSpan}</span>}
        </h1>
        <p className="qp_banner_subtitle qp_text_md">{subtitle}</p>
        <button className="qp_download_button qp_bg_white qp_text_sm qp_text_green">
          {buttonText}
        </button>
      </div>
      <div className='qp_banner_image'>
        <img src={image} alt={imageAlt} className="qp_banner_img" />
      </div>
    </section>
  );
};

export default Banner;