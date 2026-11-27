import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { HeroCover } from './components/HeroCover';
import { IntroAndDomain } from './components/IntroAndDomain';
import { GapAnalysisSection } from './components/GapAnalysisSection';
import { IntercontinentalArchive } from './components/IntercontinentalArchive';
import { ClubDossiersSection } from './components/ClubDossiersSection';
import { TalentExodusSection } from './components/TalentExodusSection';
import { LibertadoresArchiveSection } from './components/LibertadoresArchiveSection';
import { EconomicGapSection } from './components/EconomicGapSection';
import {
  ConclusionsAndLegal,
  NotFoundView,
  SourcesIndexModal,
} from './components/ConclusionsAndLegal';
import { Footer } from './components/Footer';
import { buildSectionShareUrl } from './utils/analysis';

const SECTION_IDS = [
  'portada',
  'introduccion',
  'dominio-historico',
  'la-brecha',
  'intercontinental-mundial',
  'protagonistas',
  'fuga-talentos',
  'libertadores-archivo',
  'desigualdad-economica',
  'conclusiones',
  'fuentes-y-legal',
];

const AUTHOR_STORAGE_KEY = 'sfm_project_author';

export default function App() {
  const [authorName, setAuthorName] = useState<string>(() => {
    try {
      const saved = window.localStorage.getItem(AUTHOR_STORAGE_KEY);
      return saved && saved.trim().length > 0 ? saved : 'Equipo Editorial e Investigación Deportiva';
    } catch {
      return 'Equipo Editorial e Investigación Deportiva';
    }
  });

  const [activeSection, setActiveSection] = useState<string>('portada');
  const [isSourcesModalOpen, setIsSourcesModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isNotFound, setIsNotFound] = useState<boolean>(() => {
    const path = window.location.pathname;
    const hash = window.location.hash;
    if (hash === '#/404' || hash === '#404') return true;
    if (path !== '/' && path !== '/index.html') return true;
    return false;
  });

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3000);
  }, []);

  const handleUpdateAuthorName = (name: string) => {
    setAuthorName(name);
    try {
      window.localStorage.setItem(AUTHOR_STORAGE_KEY, name);
    } catch {
      // Ignore storage quota errors gracefully
    }
  };

  const navigateToSection = useCallback((sectionId: string) => {
    setIsNotFound(false);
    if (window.location.hash === '#/404' || window.location.hash === '#404') {
      window.history.replaceState(null, '', `/#${sectionId}`);
    } else {
      window.history.replaceState(null, '', `#${sectionId}`);
    }

    window.requestAnimationFrame(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setActiveSection(sectionId);
      }
    });
  }, []);

  // Handle ?autostart=1 and hash changes
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      navigateToSection('introduccion');
    }

    const onHashChange = () => {
      const h = window.location.hash;
      if (h === '#/404' || h === '#404') {
        setIsNotFound(true);
        window.scrollTo({ top: 0 });
        return;
      }
      if (h && h.startsWith('#')) {
        const clean = h.slice(1);
        if (SECTION_IDS.includes(clean)) {
          setIsNotFound(false);
          const el = document.getElementById(clean);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        } else if (clean.length > 0) {
          setIsNotFound(true);
        }
      }
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [navigateToSection]);

  // Scroll-spy for active section indicator in Navbar
  useEffect(() => {
    if (isNotFound) return;

    const handleScrollSpy = () => {
      const scrollY = window.scrollY + 140;
      let current = 'portada';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScrollSpy();
    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, [isNotFound]);

  const handleCopySectionLink = async (sectionId: string) => {
    const url = buildSectionShareUrl(window.location.origin, window.location.pathname, sectionId);
    try {
      await navigator.clipboard.writeText(url);
      showToast('Enlace de sección copiado al portapapeles');
    } catch {
      showToast(`Sección: #${sectionId}`);
    }
  };

  const handleShareProject = async () => {
    const shareData = {
      title: 'Sudamérica Frente al Mundo (1960–2026)',
      text: 'Investigación interactiva sobre la evolución y competitividad del fútbol sudamericano frente a Europa.',
      url: window.location.href,
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // Fallback to clipboard copy
      }
    }
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast('Enlace del proyecto copiado para compartir');
    } catch {
      showToast('Listo para compartir desde la barra de direcciones');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#121211] text-[#F4EFE6]">
      <Navbar
        activeSection={activeSection}
        onOpenSourcesModal={() => setIsSourcesModalOpen(true)}
        onNavigateSection={navigateToSection}
      />

      {isNotFound ? (
        <NotFoundView
          onReturnHome={() => {
            setIsNotFound(false);
            window.history.replaceState(null, '', '/');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      ) : (
        <main className="flex-1">
          <HeroCover
            authorName={authorName}
            onUpdateAuthorName={handleUpdateAuthorName}
            onStartExploring={() => navigateToSection('introduccion')}
            onShareProject={handleShareProject}
            shareFeedback={toastMessage}
          />

          <IntroAndDomain onCopySectionLink={handleCopySectionLink} />

          <GapAnalysisSection onCopySectionLink={handleCopySectionLink} />

          <IntercontinentalArchive onCopySectionLink={handleCopySectionLink} />

          <ClubDossiersSection onCopySectionLink={handleCopySectionLink} />

          <TalentExodusSection onCopySectionLink={handleCopySectionLink} />

          <LibertadoresArchiveSection onCopySectionLink={handleCopySectionLink} />

          <EconomicGapSection onCopySectionLink={handleCopySectionLink} />

          <ConclusionsAndLegal
            onCopySectionLink={handleCopySectionLink}
            onTriggerPrint={() => window.print()}
          />
        </main>
      )}

      <Footer
        authorName={authorName}
        onNavigateSection={navigateToSection}
        onOpenNotFoundTest={() => {
          setIsNotFound(true);
          window.history.replaceState(null, '', '#/404');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <SourcesIndexModal
        isOpen={isSourcesModalOpen}
        onClose={() => setIsSourcesModalOpen(false)}
        onJumpToSection={navigateToSection}
      />

      {/* Non-intrusive live toast for copy/share confirmation */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 px-4 py-3 bg-[#1A1917] text-[#F4EFE6] border border-[#9E7B3B] text-xs font-medium shadow-lg no-print"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
