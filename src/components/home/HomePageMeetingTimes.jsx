import './HomePageMeetingTimes.css';

const HomePageMeetingTimes = (_props) => {
  return (
    <div className="row">
      <div className="offset-md-2 col-md-8">
        <div className="home-page-meeting-times">
          <h2>Repères</h2>
          <div className="row mt-4">
            <div className="col-sm mb-3">
              <div className="key-figure-card">
                <div className="key-figure-number">50</div>
                <div className="key-figure-label">places assises à l’origine</div>
              </div>
            </div>
            <div className="col-sm mb-3">
              <div className="key-figure-card">
                <div className="key-figure-number">2004</div>
                <div className="key-figure-label">début des messes en extérieur</div>
              </div>
            </div>
            <div className="col-sm mb-3">
              <div className="key-figure-card">
                <div className="key-figure-number">500+</div>
                <div className="key-figure-label">fidèles le dimanche</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePageMeetingTimes;
