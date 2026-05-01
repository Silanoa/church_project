import { useState } from 'react';
import Page from '../page/Page';
import PageBanner from '../page/PageBanner';
import './ContactPage.css';

const ContactPage = (_props) => {
  const [wasValidated, setWasValidated] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitted(false);
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      e.stopPropagation();
      setWasValidated(true);
      return;
    }
    setWasValidated(true);
    setSubmitted(true);
    form.reset();
  };

  return (
    <Page>
      <div className="contact-page">
        <PageBanner
          imageUrl="/images/photo_2_2026-05-01_14-05-33.jpg"
          titleColour="white"
          title="CONTACT"
          description="Contactez la Chapelle Notre Dame d’Afrique (NDA) – Liberté 6, Dakar."
        />

        <div className="row">
          <div className="col-lg-6">
            <h2>Nous écrire</h2>
            {submitted && <div className="alert alert-success">Merci. Votre message a bien été envoyé.</div>}
            <form className={`needs-validation ${wasValidated ? 'was-validated' : ''}`} noValidate onSubmit={onSubmit}>
              <div className="mb-3">
                <label className="form-label" htmlFor="name">
                  Nom *
                </label>
                <input className="form-control" id="name" name="name" required />
                <div className="invalid-feedback">Veuillez renseigner votre nom.</div>
              </div>

              <div className="mb-3">
                <label className="form-label" htmlFor="email">
                  Email *
                </label>
                <input className="form-control" id="email" name="email" type="email" required />
                <div className="invalid-feedback">Veuillez renseigner un email valide.</div>
              </div>

              <div className="mb-3">
                <label className="form-label" htmlFor="phone">
                  Téléphone
                </label>
                <input className="form-control" id="phone" name="phone" type="tel" />
              </div>

              <div className="mb-3">
                <label className="form-label" htmlFor="subject">
                  Sujet *
                </label>
                <select className="form-select" id="subject" name="subject" required defaultValue="">
                  <option value="" disabled>
                    Choisir…
                  </option>
                  <option value="Demande d'information">Demande d'information</option>
                  <option value="Donation">Donation</option>
                  <option value="Visite">Visite</option>
                  <option value="Autre">Autre</option>
                </select>
                <div className="invalid-feedback">Veuillez sélectionner un sujet.</div>
              </div>

              <div className="mb-3">
                <label className="form-label" htmlFor="message">
                  Message *
                </label>
                <textarea className="form-control" id="message" name="message" rows={5} required />
                <div className="invalid-feedback">Veuillez saisir votre message.</div>
              </div>

              <button className="btn btn-nda-cta" type="submit">
                Envoyer
              </button>
            </form>
          </div>

          <div className="col-lg-6 mt-4 mt-lg-0">
            <h2>Coordonnées</h2>
            <p>
              <strong>Adresse :</strong> Scolasticat NDA, Liberté 6, Dakar
              <br />
              <strong>Téléphone :</strong> 77 865 11 47
              <br />
              <strong>Email :</strong> contact@afinda.org
              <br />
            </p>

            <div className="contact-map">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d61737.25277638588!2d-17.548034651367182!3d14.7364178!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xec10dc662ba5a59%3A0x37592939c3b394d3!2sChapelle%20Notre%20Dame%20d&#39;Afrique%20(P%C3%A8res%20Piaristes)!5e0!3m2!1sfr!2ssn!4v1777645454319!5m2!1sfr!2ssn"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Chapelle Notre Dame d’Afrique"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </Page>
  );
};

export default ContactPage;
