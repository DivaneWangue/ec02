interface WelcomeBannerProps {
  userName: string;
}

export function WelcomeBanner({ userName }: WelcomeBannerProps) {
  return (
    <div className="skillhub-welcome">
      <h1 className="skillhub-welcome-title">Bienvenue, {userName}!</h1>
      <p className="skillhub-welcome-slogan">
        Découvrez des ateliers passionnants et développez vos compétences
      </p>
    </div>
  );
}
