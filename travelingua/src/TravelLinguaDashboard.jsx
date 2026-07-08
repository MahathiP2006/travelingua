import React from 'react';
import {
  Settings,
  Globe,
  MapPin,
  Calendar,
  Clock,
  TrendingUp,
  Target,
  Flame,
  Star,
  Trophy,
  MessageCircle,
  Volume2,
  Heart,
  Download,
  Drama,
} from 'lucide-react';
import './TravelLinguaDashboard.css';

const mockUser = {
  name: 'Sarah Chen',
  learningLanguage: 'Japanese',
  avatarInitials: 'SC',
};

const mockTrip = {
  countryCode: 'JP',
  destination: 'Tokyo, Japan',
  startDate: 'April 22',
  endDate: 'May 5, 2026',
  daysUntil: 21,
};

const mockMetrics = [
  {
    id: 'study-time',
    label: 'Total Study Time',
    value: '12h 34m',
    icon: TrendingUp,
    iconColor: '#2563eb',
    iconBg: '#eff6ff',
  },
  {
    id: 'phrases',
    label: 'Phrases Learned',
    value: '127',
    icon: Target,
    iconColor: '#15803d',
    iconBg: '#ecfdf5',
  },
  {
    id: 'streak',
    label: 'Current Streak',
    value: '7 days',
    icon: Flame,
    iconColor: '#c2410c',
    iconBg: '#fff7ed',
  },
  {
    id: 'scenarios',
    label: 'Scenarios Completed',
    value: '12',
    icon: Star,
    iconColor: '#7c3aed',
    iconBg: '#f5f3ff',
  },
];

const mockAchievements = [
  {
    id: 'first-steps',
    title: 'First Steps',
    description: 'Complete your first lesson',
    icon: Target,
    highlighted: false,
  },
  {
    id: 'week-warrior',
    title: 'Week Warrior',
    description: '7-day learning streak',
    icon: Flame,
    highlighted: true,
  },
  {
    id: 'conversationalist',
    title: 'Conversationalist',
    description: 'Complete 10 scenarios',
    icon: MessageCircle,
    highlighted: false,
  },
  {
    id: 'culture-expert',
    title: 'Culture Expert',
    description: 'Read all cultural guides',
    icon: Drama,
    highlighted: false,
  },
];

const mockPhrases = [
  {
    id: 'phrase-1',
    category: 'Greetings',
    categoryBg: '#dbeafe',
    categoryText: '#1d4ed8',
    english: 'Hello / Good morning',
    translation: 'おはようございます',
  },
  {
    id: 'phrase-2',
    category: 'Courtesy',
    categoryBg: '#d1fae5',
    categoryText: '#047857',
    english: 'Thank you very much',
    translation: 'ありがとうございます',
  },
  {
    id: 'phrase-3',
    category: 'Emergency',
    categoryBg: '#fee2e2',
    categoryText: '#b91c1c',
    english: 'Where is the bathroom?',
    translation: 'トイレはどこですか？',
  },
];

function speakPhrase(text) {
  try {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ja-JP';
      window.speechSynthesis.speak(utterance);
    }
  } catch (err) {
    // Silence is intentional if audio playback isn't available.
  }
}

function ProfileHeader({ user, onSettingsClick }) {
  return (
    <div className="dashboard-profile-header">
      <div className="dashboard-profile-summary">
        <div className="dashboard-avatar">{user.avatarInitials}</div>
        <div>
          <h1 className="dashboard-name">{user.name}</h1>
          <p className="dashboard-subtitle">Learning {user.learningLanguage}</p>
        </div>
      </div>
      <button
        type="button"
        onClick={onSettingsClick}
        aria-label="Open settings"
        className="dashboard-icon-button"
      >
        <Settings className="dashboard-icon-svg" />
      </button>
    </div>
  );
}

function UpcomingTripCard({ trip }) {
  return (
    <div className="dashboard-trip-card">
      <div className="dashboard-trip-card-header">
        <Globe className="dashboard-trip-icon" />
        <h2 className="dashboard-trip-label">Upcoming Trip</h2>
      </div>

      <div className="dashboard-trip-content">
        <div className="dashboard-trip-row">
          <div className="dashboard-trip-badge">
            <MapPin className="dashboard-trip-badge-icon" />
          </div>
          <p className="dashboard-trip-info">
            <span className="dashboard-trip-country">{trip.countryCode}</span>
            {trip.destination}
          </p>
        </div>

        <div className="dashboard-trip-row">
          <div className="dashboard-trip-badge">
            <Calendar className="dashboard-trip-badge-icon" />
          </div>
          <p className="dashboard-trip-info">{trip.startDate} – {trip.endDate}</p>
        </div>

        <div className="dashboard-trip-meta">
          <div className="dashboard-trip-badge">
            <Clock className="dashboard-trip-badge-icon" />
          </div>
          <p className="dashboard-trip-info">{trip.daysUntil} days until departure</p>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ metric }) {
  const Icon = metric.icon;

  return (
    <div className="dashboard-metric-card">
      <div
        className="dashboard-metric-icon"
        style={{ backgroundColor: metric.iconBg, color: metric.iconColor }}
      >
        <Icon className="dashboard-metric-icon-svg" />
      </div>
      <p className="dashboard-metric-value">{metric.value}</p>
      <p className="dashboard-metric-label">{metric.label}</p>
    </div>
  );
}

function ProgressMetricsGrid({ metrics }) {
  return (
    <div className="dashboard-metrics-grid">
      {metrics.map((metric) => (
        <MetricCard key={metric.id} metric={metric} />
      ))}
    </div>
  );
}

function AchievementCard({ achievement }) {
  const Icon = achievement.icon;

  return (
    <div className={`dashboard-achievement-card ${achievement.highlighted ? 'highlighted' : ''}`}>
      <div className="dashboard-achievement-icon">
        <Icon className="dashboard-achievement-icon-svg" />
      </div>
      <div>
        <p className="dashboard-achievement-title">{achievement.title}</p>
        <p className="dashboard-achievement-description">{achievement.description}</p>
      </div>
    </div>
  );
}

function AchievementsSection({ achievements }) {
  return (
    <section className="dashboard-section">
      <div className="dashboard-section-heading">
        <Trophy className="dashboard-section-heading-icon" />
        <h2>Achievements</h2>
      </div>
      <div className="dashboard-achievements-grid">
        {achievements.map((achievement) => (
          <AchievementCard key={achievement.id} achievement={achievement} />
        ))}
      </div>
    </section>
  );
}

function PhraseCard({ phrase, onPlay }) {
  return (
    <div className="dashboard-phrase-card">
      <div className="dashboard-phrase-card-top">
        <span
          className="dashboard-phrase-category"
          style={{ backgroundColor: phrase.categoryBg, color: phrase.categoryText }}
        >
          {phrase.category}
        </span>
        <button
          type="button"
          onClick={() => onPlay(phrase.translation)}
          aria-label={`Play pronunciation for ${phrase.english}`}
          className="dashboard-sound-button"
        >
          <Volume2 className="dashboard-sound-icon" />
        </button>
      </div>
      <p className="dashboard-phrase-english">{phrase.english}</p>
      <p className="dashboard-phrase-translation">{phrase.translation}</p>
    </div>
  );
}

function SavedPhrasesSection({ phrases, onPlay }) {
  return (
    <section className="dashboard-section">
      <div className="dashboard-section-heading">
        <Heart className="dashboard-section-heading-icon heart-icon" />
        <h2>Saved Phrases</h2>
      </div>
      <div className="dashboard-phrases-grid">
        {phrases.map((phrase) => (
          <PhraseCard key={phrase.id} phrase={phrase} onPlay={onPlay} />
        ))}
      </div>
    </section>
  );
}

function OptionButton({ icon: Icon, title, description, onClick }) {
  return (
    <button type="button" className="dashboard-option-button" onClick={onClick}>
      <div className="dashboard-option-icon">
        <Icon className="dashboard-option-icon-svg" />
      </div>
      <div>
        <p className="dashboard-option-title">{title}</p>
        <p className="dashboard-option-description">{description}</p>
      </div>
    </button>
  );
}

function BottomOptions({ onDownload, onPreferences }) {
  return (
    <div className="dashboard-options-grid">
      <OptionButton
        icon={Download}
        title="Offline Content"
        description="Download lessons for offline use"
        onClick={onDownload}
      />
      <OptionButton
        icon={Settings}
        title="Language Preferences"
        description="Adjust learning settings"
        onClick={onPreferences}
      />
    </div>
  );
}

export default function TravelLinguaDashboard() {
  const handleSettingsClick = () => console.log('Open settings');
  const handleDownload = () => console.log('Download offline content');
  const handlePreferences = () => console.log('Open language preferences');

  return (
    <div className="dashboard-shell">
      <div className="dashboard-container">
        <ProfileHeader user={mockUser} onSettingsClick={handleSettingsClick} />
        <UpcomingTripCard trip={mockTrip} />
        <ProgressMetricsGrid metrics={mockMetrics} />
        <AchievementsSection achievements={mockAchievements} />
        <SavedPhrasesSection phrases={mockPhrases} onPlay={speakPhrase} />
        <BottomOptions onDownload={handleDownload} onPreferences={handlePreferences} />
      </div>
    </div>
  );
}
