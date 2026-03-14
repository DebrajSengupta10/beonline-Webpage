import React from "react";
import "./Partners.css";

import microsoft from "../component/image/microsoft.png";
import apple from "../component/image/apple.png";
import google from "../component/image/google.png";
import meta from "../component/image/meta.png";
import aws from "../component/image/aws.png";

import semrush from "../component/image/semrush.png";
import ahrefs from "../component/image/ahrefs.png";
import looker from "../component/image/looker.png";
import webflow from "../component/image/webflow.png";
import figma from "../component/image/figma.png";
import shopify from "../component/image/shopify.png";
import zapier from "../component/image/zapier.png";

const techPartners = [
  { name: "Microsoft", logo: microsoft },
  { name: "Apple", logo: apple },
  { name: "Google", logo: google },
  { name: "Meta", logo: meta },
  { name: "AWS", logo: aws }
];

const tools = [
  { name: "Semrush", logo: semrush },
  { name: "Ahrefs", logo: ahrefs },
  { name: "Looker", logo: looker },
  { name: "Meta", logo: meta },
  { name: "Webflow", logo: webflow },
  { name: "Figma", logo: figma },
  { name: "Shopify", logo: shopify },
  { name: "Zapier", logo: zapier }
];

const Partners = () => {
  return (
    <section className="bo-partners">

      <h2 className="bo-title">
        Our Technology Partners
      </h2>

      <div className="bo-tech">
        {techPartners.map((item, index) => (
          <div key={index} className="bo-tech-card">
            <img src={item.logo} alt={item.name} />
          </div>
        ))}
      </div>

      <h3 className="bo-title">
        Licensed + Partnered Tools
      </h3>

      <div className="bo-tools">
        {tools.map((tool, index) => (
          <div key={index} className="bo-tool-card">
            <img src={tool.logo} alt={tool.name} />
          </div>
        ))}
      </div>

    </section>
  );
};

export default Partners;