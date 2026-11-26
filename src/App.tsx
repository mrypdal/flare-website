import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectDescription from './components/ProjectDescription';
import Team from './components/Team';
import Meeting from './components/Meeting';
import Sponsors from './components/Sponsors';
import AvailabilityPoll from './components/AvailabilityPoll';
import RegistrationForm from './components/RegistrationForm';
import './App.css';

function App() {
  const [activeView, setActiveView] = useState<'home' | 'poll' | 'register'>('home');
  const [initialApril, setInitialApril] = useState<number | null>(null);
  const [initialMay, setInitialMay] = useState<number | null>(null);
  const [initialName, setInitialName] = useState<string>('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const aprilParam = params.get('april');
    const mayParam = params.get('may');
    const pollParam = params.get('poll');
    const registerParam = params.get('register');
    const nameParam = params.get('name');

    if (aprilParam && [1, 2, 3].includes(Number(aprilParam))) {
      setInitialApril(Number(aprilParam));
    }
    if (mayParam && [1, 2, 3].includes(Number(mayParam))) {
      setInitialMay(Number(mayParam));
    }
    if (nameParam) {
      setInitialName(nameParam);
    }

    if (
      registerParam === '1' ||
      window.location.hash === '#register' ||
      window.location.pathname.includes('register') ||
      window.location.pathname.includes('registration')
    ) {
      setActiveView('register');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (
      pollParam === '1' ||
      aprilParam ||
      mayParam ||
      window.location.hash === '#poll' ||
      window.location.pathname.includes('availability')
    ) {
      setActiveView('poll');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <>
      <Navbar />
      <main>
        {activeView === 'register' ? (
          <RegistrationForm
            onClose={() => {
              setActiveView('home');
              window.history.replaceState({}, '', window.location.pathname);
            }}
          />
        ) : activeView === 'poll' ? (
          <AvailabilityPoll
            initialApril={initialApril}
            initialMay={initialMay}
            initialName={initialName}
            onClose={() => {
              setActiveView('home');
              window.history.replaceState({}, '', window.location.pathname);
            }}
          />
        ) : (
          <>
            <Hero />
            <ProjectDescription />
            <Team />
            <Meeting
              onOpenRegister={() => {
                setActiveView('register');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
            <Sponsors />
          </>
        )}
      </main>
    </>
  );
}

export default App;
