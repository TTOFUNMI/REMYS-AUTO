
import { useState } from "react"
import "./styles/FAQ.css"

const FAQ = () => {
  const [activeQuestion, setActiveQuestion] = useState(null)

  const questions = [
    {
      question: "How does Remy Autos work?",
      answer:
        "We help buyers find vehicles by connecting them with dealerships, independent sellers and trusted contacts. We also assist with communication and the buying process."
    },
    {
      question: "Can I come with my mechanic?",
      answer:
        "Absolutely. We encourage buyers to bring a trusted mechanic to inspect a vehicle before making a purchase."
    },
    {
      question: "Can I arrange a vehicle inspection?",
      answer:
        "Yes. Contact us to discuss inspection arrangements with the vehicle's seller before proceeding."
    },
    {
      question: "Do your vehicles come with a warranty?",
      answer:
        "Warranty availability depends on the seller and the specific vehicle. Please confirm the warranty terms before making a purchase."
    },
    {
      question: "Are all the vehicles owned by Remy Autos?",
      answer:
        "No. We source listings from dealerships, independent sellers and other vehicle contacts. We help connect buyers with the actual sellers."
    },
    {
      question: "How do I enquire about a vehicle?",
      answer:
        "You can contact us through WhatsApp, phone or email. Let us know which vehicle interests you and we'll guide you through the next steps."
    }
  ]

  const toggleQuestion = (index) => {
    setActiveQuestion(activeQuestion === index ? null : index)
  }

  return (
    <section className="faqSection">
      <div className="faqHeading">
        <p className="faqEyebrow">GOT QUESTIONS?</p>
        <h2>Frequently Asked Questions</h2>
        <p>Some things you might want to know before getting started.</p>
      </div>

      <div className="faqList">
        {questions.map((item, index) => (
          <div className="faqItem" key={index}>
            <button
              className="faqQuestion"
              onClick={() => toggleQuestion(index)}
              aria-expanded={activeQuestion === index}
            >
              <span>{item.question}</span>
              <span className="faqIcon">
                {activeQuestion === index ? "−" : "+"}
              </span>
            </button>

            {activeQuestion === index && (
              <p className="faqAnswer">{item.answer}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

export default FAQ
