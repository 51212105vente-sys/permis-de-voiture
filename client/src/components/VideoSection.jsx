import { useI18n } from '../context/I18nContext';

export default function VideoSection() {
  const { t } = useI18n();

  return (
    <section className="section">
      <div className="container">
        <h2>{t.videoTitle}</h2>
        <p>{t.videoText}</p>
        <div className="video-grid">
          <div className="video-item">
            <video src="/RoadSkillsTraining_pindown.io_1785280246.mp4" controls preload="metadata" className="video-player"></video>
          </div>
          <div className="video-item">
            <video src="/amigosdrivingschoolltd_pindown.io_1785280272.mp4" controls preload="metadata" className="video-player"></video>
          </div>
          <div className="video-item">
            <video src="/amigosdrivingschoolltd_pindown.io_1785280303.mp4" controls preload="metadata" className="video-player"></video>
          </div>
        </div>
      </div>
    </section>
  );
}
