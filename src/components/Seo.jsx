import React from 'react';
import { Helmet } from 'react-helmet';

const SITE_URL = 'https://www.msmstj.in';
const OG_IMAGE = 'https://ik.imagekit.io/7lstlpwp3/msms-logo.jpg?updatedAt=1759480497721';

// Per-page SEO metadata (title, description, keywords, canonical, Open Graph, Twitter).
const Seo = ({ title, description, keywords, path = '/', children }) => {
  const url = `${SITE_URL}${path}`;
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={url} />

      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={OG_IMAGE} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={OG_IMAGE} />
      {children}
    </Helmet>
  );
};

export default Seo;
