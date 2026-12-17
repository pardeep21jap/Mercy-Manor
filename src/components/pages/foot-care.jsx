import React from 'react'
import { Helmet } from "react-helmet";
import Banner from '../Banner'
import bannerImg from "../../assets/footcare.webp";
import Footcareimportance from '../Footcareimportance';
import Footcareincluded from '../Footcareincluded';
import Whyfootcare from '../Whyfootcare';
import Footcarebenefit from '../Footcarebenefit';
import Footcareadvantages from '../Footcareadvantages';
import Footcaresteps from '../Footcaresteps';
import Footcareareas from '../Footcareareas';
import FaqAbbotsford from '../FaqAbbotsford';
import { Link } from 'react-router-dom';
import Explore from '../Explore';
import Cta from '../Cta';

const footCareFaqItems = [
  {
    question: "What happens during a mobile foot care visit?",
    answer: "The nurse checks your feet, skin and circulation, trims and files nails, treats corns, calluses and thick or fungal nails, and gives advice on footwear and daily care.",
  },
  {
    question: "How long does a visit take?",
    answer: "Most visits take about 1 hour.",
  },
  {
    question: "How often should seniors have foot care?",
    answer: "Most clients book every 6–8 weeks. People with diabetes or thick nails may need visits more often.",
  },
  {
    question: "Do you provide diabetic foot care?",
    answer: "Yes. Our nurses check for changes in skin, circulation and sensation, and care for nails safely to lower the risk of wounds and infection.",
  },
  {
    question: "How do I book?",
    answer: <>Call <a href="tel:+16046131246">604 613 1246</a>, email <a href="mailto:info@mercymanor.ca">info@mercymanor.ca</a>, or <Link to="/booking">book online</Link>.</>,
  },
];

function FootCare() {
  return (
    <>
      <Helmet>
        <title>Mobile Foot Care Nurses | Surrey, Abbotsford &amp; Chilliwack | Mercy Manor</title>
        <meta
          name="description"
          content="Mobile foot care by licensed nurses at your home or care home in Surrey, Abbotsford, Chilliwack and Agassiz, BC. Nail, corn and diabetic foot care. Book today."
        />
        <link rel="canonical" href="https://www.mercymanor.ca/senior-foot-care" />
      </Helmet>

      <Banner
        title="Mobile Foot Care for Seniors in Surrey, Abbotsford, Chilliwack & Agassiz"
        heading={<>Mobile Foot Care for Seniors in <em>Surrey, Abbotsford, Chilliwack &amp; Agassiz</em></>}
        subtitleba="A Registered Nurse brings professional foot care to your home or care home: nail trimming, corn and callus care, diabetic foot checks and more."
        bannerImage={bannerImg}
        imageAlt="Mercy Manor nurse providing foot care for a senior at home"
        footCarePage
      />
      <Footcareimportance />
      <Footcareincluded />
      <Whyfootcare />
      <Footcaresteps />
      <Footcarebenefit />
      <Footcareadvantages />
      <Footcareareas />
      <FaqAbbotsford
        title="Frequently asked questions"
        className="abb-faq--blue"
        faqItems={footCareFaqItems} />
      <Explore />
      <Cta />
    </>
  )
}

export default FootCare
